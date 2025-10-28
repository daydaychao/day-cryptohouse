<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>🛒 購買物品</h3>
        <button @click="$emit('cancel')" class="close-btn">✕</button>
      </div>

      <div class="modal-body">
        <div class="nft-preview">
          <div class="nft-icon">{{ getIcon(nft.type) }}</div>
          <div class="nft-info">
            <h4>{{ nft.name }}</h4>
            <p>Lv. {{ nft.level }} | {{ nft.rarity }}</p>
          </div>
        </div>

        <div class="stats-section">
          <h4>物品屬性</h4>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-icon">⚔️</span>
              <span class="stat-label">攻擊</span>
              <span class="stat-value">{{ nft.stats.power }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-icon">🛡️</span>
              <span class="stat-label">防禦</span>
              <span class="stat-value">{{ nft.stats.defense }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-icon">⚡</span>
              <span class="stat-label">速度</span>
              <span class="stat-value">{{ nft.stats.speed }}</span>
            </div>
          </div>
        </div>

        <div class="price-section">
          <div class="price-row">
            <span>售價</span>
            <span class="price-value">{{ nft.price }} ETH</span>
          </div>
          <div class="price-row">
            <span>Gas Fee (預估)</span>
            <span class="gas-fee">~0.005 ETH</span>
          </div>
          <div class="price-row total">
            <span>總計</span>
            <span class="total-value">{{ totalPrice }} ETH</span>
          </div>
        </div>

        <div class="warning">
          ⚠️ 請確認交易詳情，交易完成後無法退款
        </div>
      </div>

      <div class="modal-footer">
        <button @click="$emit('cancel')" class="cancel-btn">
          取消
        </button>
        <button @click="handleConfirm" class="confirm-btn">
          確認購買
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
  }
})

const emit = defineEmits(['confirm', 'cancel'])

const totalPrice = computed(() => {
  return (parseFloat(props.nft.price) + 0.005).toFixed(3)
})

function handleConfirm() {
  emit('confirm')
}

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
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border-radius: 16px;
  border: 2px solid #ffd700;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 10px 40px rgba(255, 215, 0, 0.3);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(255, 215, 0, 0.2);
}

.modal-header h3 {
  margin: 0;
  color: #ffd700;
  font-size: 1.3rem;
}

.close-btn {
  background: none;
  border: none;
  color: #aaa;
  font-size: 1.5rem;
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.close-btn:hover {
  background: rgba(255, 0, 0, 0.2);
  color: #ff6b6b;
}

.modal-body {
  padding: 1.5rem;
}

.nft-preview {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  margin-bottom: 1.5rem;
}

.nft-icon {
  font-size: 3rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 10px;
}

.nft-info h4 {
  margin: 0 0 0.25rem 0;
  color: #fff;
  font-size: 1.1rem;
}

.nft-info p {
  margin: 0;
  color: #aaa;
  font-size: 0.9rem;
}

.stats-section {
  margin-bottom: 1.5rem;
}

.stats-section h4 {
  color: #ffd700;
  margin: 0 0 0.75rem 0;
  font-size: 1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  border: 1px solid rgba(255, 215, 0, 0.2);
}

.stat-icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.stat-label {
  color: #aaa;
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
}

.stat-value {
  color: #ffd700;
  font-weight: bold;
  font-size: 1rem;
}

.price-section {
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 215, 0, 0.2);
  margin-bottom: 1rem;
}

.price-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #aaa;
  font-size: 0.9rem;
}

.price-row.total {
  margin-top: 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 215, 0, 0.2);
  color: #ffd700;
  font-weight: bold;
  font-size: 1rem;
}

.price-value,
.gas-fee,
.total-value {
  color: #fff;
  font-weight: 600;
}

.total-value {
  color: #ffd700;
  font-size: 1.1rem;
}

.warning {
  padding: 0.75rem;
  background: rgba(255, 193, 7, 0.1);
  border: 1px solid rgba(255, 193, 7, 0.3);
  border-radius: 8px;
  color: #ffc107;
  font-size: 0.85rem;
  text-align: center;
}

.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid rgba(255, 215, 0, 0.2);
  display: flex;
  gap: 1rem;
}

.cancel-btn,
.confirm-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.cancel-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #aaa;
}

.cancel-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.confirm-btn {
  background: linear-gradient(135deg, #4caf50, #45a049);
  color: white;
}

.confirm-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
}
</style>
