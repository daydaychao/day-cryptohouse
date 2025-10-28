<template>
  <div ref="canvasContainer" class="babylon-container">
    <canvas ref="renderCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as BABYLON from '@babylonjs/core'

const canvasContainer = ref(null)
const renderCanvas = ref(null)
let engine = null
let scene = null

onMounted(() => {
  initScene()
})

onUnmounted(() => {
  if (engine) {
    engine.dispose()
  }
})

function initScene() {
  if (!renderCanvas.value) return

  // Create engine
  engine = new BABYLON.Engine(renderCanvas.value, true, {
    preserveDrawingBuffer: true,
    stencil: true
  })

  // Create scene
  scene = new BABYLON.Scene(engine)
  scene.clearColor = new BABYLON.Color4(0.1, 0.1, 0.15, 1)

  // Create camera
  const camera = new BABYLON.ArcRotateCamera(
    'camera',
    -Math.PI / 2,
    Math.PI / 3,
    15,
    BABYLON.Vector3.Zero(),
    scene
  )
  camera.attachControl(renderCanvas.value, true)
  camera.lowerRadiusLimit = 10
  camera.upperRadiusLimit = 25

  // Create light
  const light = new BABYLON.HemisphericLight(
    'light',
    new BABYLON.Vector3(0, 1, 0),
    scene
  )
  light.intensity = 0.8

  // Create room floor
  const floor = BABYLON.MeshBuilder.CreateGround(
    'floor',
    { width: 20, height: 20 },
    scene
  )
  const floorMaterial = new BABYLON.StandardMaterial('floorMat', scene)
  floorMaterial.diffuseColor = new BABYLON.Color3(0.2, 0.2, 0.3)
  floorMaterial.specularColor = new BABYLON.Color3(0.1, 0.1, 0.1)
  floor.material = floorMaterial

  // Create display pedestals
  createPedestal(-5, 0, -3, scene, '⚔️')
  createPedestal(0, 0, -3, scene, '🛡️')
  createPedestal(5, 0, -3, scene, '💎')

  // Create back wall with golden trim
  const wall = BABYLON.MeshBuilder.CreateBox(
    'wall',
    { width: 20, height: 8, depth: 0.5 },
    scene
  )
  wall.position.z = -10
  wall.position.y = 4
  const wallMaterial = new BABYLON.StandardMaterial('wallMat', scene)
  wallMaterial.diffuseColor = new BABYLON.Color3(0.15, 0.15, 0.2)
  wallMaterial.emissiveColor = new BABYLON.Color3(0.05, 0.05, 0.08)
  wall.material = wallMaterial

  // Add some atmospheric particles
  createParticles(scene)

  // Render loop
  engine.runRenderLoop(() => {
    scene.render()
  })

  // Handle resize
  window.addEventListener('resize', () => {
    engine.resize()
  })
}

function createPedestal(x, y, z, scene, emoji) {
  // Create pedestal base
  const pedestal = BABYLON.MeshBuilder.CreateCylinder(
    'pedestal',
    { height: 2, diameter: 1.5 },
    scene
  )
  pedestal.position = new BABYLON.Vector3(x, y + 1, z)

  const pedestalMaterial = new BABYLON.StandardMaterial('pedestalMat', scene)
  pedestalMaterial.diffuseColor = new BABYLON.Color3(0.3, 0.25, 0.2)
  pedestalMaterial.specularColor = new BABYLON.Color3(0.5, 0.4, 0.3)
  pedestal.material = pedestalMaterial

  // Create top platform with golden color
  const top = BABYLON.MeshBuilder.CreateCylinder(
    'top',
    { height: 0.2, diameter: 1.8 },
    scene
  )
  top.position = new BABYLON.Vector3(x, y + 2.1, z)

  const topMaterial = new BABYLON.StandardMaterial('topMat', scene)
  topMaterial.diffuseColor = new BABYLON.Color3(0.8, 0.7, 0.2)
  topMaterial.emissiveColor = new BABYLON.Color3(0.2, 0.15, 0.05)
  topMaterial.specularColor = new BABYLON.Color3(1, 0.9, 0.4)
  top.material = topMaterial

  // Create floating item (simple sphere for now - can be replaced with 3D models)
  const item = BABYLON.MeshBuilder.CreateSphere(
    'item',
    { diameter: 1 },
    scene
  )
  item.position = new BABYLON.Vector3(x, y + 3.5, z)

  const itemMaterial = new BABYLON.StandardMaterial('itemMat', scene)
  itemMaterial.diffuseColor = new BABYLON.Color3(0.5, 0.3, 0.8)
  itemMaterial.emissiveColor = new BABYLON.Color3(0.2, 0.1, 0.3)
  itemMaterial.alpha = 0.9
  item.material = itemMaterial

  // Animate floating
  let angle = 0
  scene.registerBeforeRender(() => {
    angle += 0.01
    item.position.y = y + 3.5 + Math.sin(angle) * 0.3
    item.rotation.y += 0.01
  })

  return { pedestal, top, item }
}

function createParticles(scene) {
  // Create particle system for magical atmosphere
  const particleSystem = new BABYLON.ParticleSystem('particles', 200, scene)

  particleSystem.particleTexture = new BABYLON.Texture(
    'https://www.babylonjs.com/assets/Flare.png',
    scene
  )

  particleSystem.emitter = new BABYLON.Vector3(0, 5, 0)
  particleSystem.minEmitBox = new BABYLON.Vector3(-10, 0, -10)
  particleSystem.maxEmitBox = new BABYLON.Vector3(10, 0, 10)

  particleSystem.color1 = new BABYLON.Color4(1, 0.8, 0.2, 0.5)
  particleSystem.color2 = new BABYLON.Color4(0.8, 0.6, 0.1, 0.3)
  particleSystem.colorDead = new BABYLON.Color4(0, 0, 0, 0)

  particleSystem.minSize = 0.1
  particleSystem.maxSize = 0.3

  particleSystem.minLifeTime = 3
  particleSystem.maxLifeTime = 5

  particleSystem.emitRate = 20

  particleSystem.direction1 = new BABYLON.Vector3(0, 1, 0)
  particleSystem.direction2 = new BABYLON.Vector3(0, 1, 0)

  particleSystem.minEmitPower = 0.5
  particleSystem.maxEmitPower = 1
  particleSystem.updateSpeed = 0.01

  particleSystem.start()
}
</script>

<style scoped>
.babylon-container {
  width: 100%;
  height: 100%;
  position: relative;
}

canvas {
  width: 100%;
  height: 100%;
  display: block;
  outline: none;
}
</style>
