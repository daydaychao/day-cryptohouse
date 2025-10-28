<template>
  <div :class="['nft-card', rarityClass, viewMode]">
    <div class="card-image">
      <div class="image-placeholder">
        {{ getIcon(nft.type) }}
      </div>
      <div class="rarity-badge">{{ nft.rarity }}</div>
    </div>

    <div class="card-content">
      <h4 class="nft-name">{{ nft.name }}</h4>
      <div class="nft-level">Lv. {{ nft.level }}</div>

      <div class="nft-stats">
        <div class="stat">
          <span class="stat-icon">⚔️</span>
          <span class="stat-value">{{ nft.stats.power }}</span>
        </div>
        <div class="stat">
          <span class="stat-icon">🛡️</span>
          <span class="stat-value">{{ nft.stats.defense }}</span>
        </div>
        <div class="stat">
          <span class="stat-icon">⚡</span>
          <span class="stat-value">{{ nft.stats.speed }}</span>
        </div>
      </div>

      <div class="card-footer">
        <div class="price">
          <span class="price-icon">💎</span>
          <span class="price-value">{{ nft.price }} ETH</span>
        </div>

        <button
          v-if="showBuy"
          @click="$emit('buy', nft)"
          class="action-btn buy-btn"
        >
          購買
        </button>

        <button
          v-if="showSell"
          @click="$emit('sell', nft)"
          class="action-btn sell-btn"
        >
          上架
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  nft: {
    type: Object,
    required: true
  },
  showBuy: {
    type: Boolean,
    default: false
  },
  showSell: {
    type: Boolean,
    default: false
  },
  viewMode: {
    type: String,
    default: 'grid'
  }
})

defineEmits(['buy', 'sell'])

const rarityClass = computed(() => {
  return `rarity-${props.nft.rarity.toLowerCase()}`
})

function getIcon(type) {
  const icons = {
    Sword: '⚔️',
    Shield: '🛡️',
    Helmet: '⛑️',
    Armor: '🦺',
    Potion: '🧪',
    Crystal: '💎'
  }
  return icons[type] || '📦'
}
</script>

<style scoped>
.nft-card {
  background: rgba(0, 0, 0, 0.4);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  border: 2px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
}

.nft-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
}

.nft-card.grid {
  display: flex;
  flex-direction: column;
}

.nft-card.list {
  display: flex;
  flex-direction: row;
}

.nft-card.list .card-image {
  width: 100px;
  height: 100px;
}

.nft-card.list .card-content {
  flex: 1;
  padding: 0.75rem;
}

/* Rarity colors */
.rarity-common {
  border-color: rgba(158, 158, 158, 0.5);
}

.rarity-rare {
  border-color: rgba(0, 112, 221, 0.5);
}

.rarity-epic {
  border-color: rgba(163, 53, 238, 0.5);
}

.rarity-legendary {
  border-color: rgba(255, 128, 0, 0.8);
  box-shadow: 0 0 20px rgba(255, 128, 0, 0.3);
}

.card-image {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(50, 50, 70, 0.5), rgba(30, 30, 50, 0.8));
}

.image-placeholder {
  font-size: 4rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
}

.rarity-badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem 0.6rem;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: bold;
  text-transform: uppercase;
}

.rarity-common .rarity-badge {
  color: #9e9e9e;
}

.rarity-rare .rarity-badge {
  color: #0070dd;
}

.rarity-epic .rarity-badge {
  color: #a335ee;
}

.rarity-legendary .rarity-badge {
  color: #ff8000;
}

.card-content {
  padding: 0.75rem;
}

.nft-name {
  font-size: 0.95rem;
  margin: 0 0 0.25rem 0;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nft-level {
  font-size: 0.75rem;
  color: #aaa;
  margin-bottom: 0.5rem;
}

.nft-stats {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.stat {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  font-size: 0.75rem;
}

.stat-icon {
  font-size: 0.9rem;
}

.stat-value {
  color: #ffd700;
  font-weight: bold;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.price {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.85rem;
}

.price-icon {
  font-size: 1rem;
}

.price-value {
  color: #ffd700;
  font-weight: bold;
}

.action-btn {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.buy-btn {
  background: linear-gradient(135deg, #4caf50, #45a049);
  color: white;
}

.buy-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.sell-btn {
  background: linear-gradient(135deg, #ff9800, #f57c00);
  color: white;
}

.sell-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.4);
}

@media (max-width: 768px) {
  .image-placeholder {
    font-size: 3rem;
  }

  .nft-name {
    font-size: 0.85rem;
  }

  .stat {
    font-size: 0.7rem;
  }

  .action-btn {
    padding: 0.35rem 0.7rem;
    font-size: 0.75rem;
  }
}
</style>
