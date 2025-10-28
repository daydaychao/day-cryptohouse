import { createRouter, createWebHistory } from 'vue-router'
import VaultView from '../views/VaultView.vue'
import TradingView from '../views/TradingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/vault'
    },
    {
      path: '/vault',
      name: 'vault',
      component: VaultView
    },
    {
      path: '/trading',
      name: 'trading',
      component: TradingView
    }
  ]
})

export default router
