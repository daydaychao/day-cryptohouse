<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>💰 上架物品</h3>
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

        <div class="price-input-section">
          <label>設定價格 (ETH)</label>
          <div class="input-wrapper">
            <input
              v-model="price"
              type="number"
              step="0.001"
              min="0"
              placeholder="0.000"
              class="price-input"
            />
            <span class="currency">ETH</span>
          </div>
          <p class="hint">建議價格: {{ suggestedPrice }} ETH</p>
        </div>

        <div class="fee-info">
          <div class="fee-row">
            <span>售價</span>
            <span class="value">{{ price || '0' }} ETH</span>
          </div>
          <div class="fee-row">
            <span>手續費 (2.5%)</span>
            <span class="value">{{ fee }} ETH</span>
          </div>
          <div class="fee-row total">
            <span>預計收入</span>
            <span class="value">{{ netProfit }} ETH</span>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button @click="$emit('cancel')" class="cancel-btn">
          取消
        </button>
        <button
          @click="handleConfirm"
          :disabled="!isValidPrice"
          class="confirm-btn"
        >
          確認上架
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  nft: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['confirm', 'cancel'])

const price = ref('')

const suggestedPrice = computed(() => {
  return (parseFloat(props.nft.price) * 1.1).toFixed(3)
})

const fee = computed(() => {
  const priceValue = parseFloat(price.value) || 0
  return (priceValue * 0.025).toFixed(4)
})

const netProfit = computed(() => {
  const priceValue = parseFloat(price.value) || 0
  return (priceValue * 0.975).toFixed(4)
})

const isValidPrice = computed(() => {
  const priceValue = parseFloat(price.value)
  return priceValue > 0 && !isNaN(priceValue)
})

function handleConfirm() {
  if (isValidPrice.value) {
    emit('confirm', price.value)
  }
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

.price-input-section {
  margin-bottom: 1.5rem;
}

.price-input-section label {
  display: block;
  color: #ffd700;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.input-wrapper {
  position: relative;
}

.price-input {
  width: 100%;
  padding: 0.75rem;
  padding-right: 3.5rem;
  background: rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 215, 0, 0.3);
  border-radius: 10px;
  color: #fff;
  font-size: 1.2rem;
  font-weight: bold;
  outline: none;
  transition: all 0.3s;
}

.price-input:focus {
  border-color: #ffd700;
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.2);
}

.currency {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #ffd700;
  font-weight: bold;
}

.hint {
  margin-top: 0.5rem;
  color: #888;
  font-size: 0.85rem;
}

.fee-info {
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 215, 0, 0.2);
}

.fee-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #aaa;
  font-size: 0.9rem;
}

.fee-row.total {
  margin-top: 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 215, 0, 0.2);
  color: #ffd700;
  font-weight: bold;
  font-size: 1rem;
}

.fee-row .value {
  color: #fff;
  font-weight: 600;
}

.fee-row.total .value {
  color: #ffd700;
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
  background: linear-gradient(135deg, #ff9800, #f57c00);
  color: white;
}

.confirm-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
}

.confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
