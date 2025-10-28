<template>
  <div class="transaction-history">
    <div v-if="displayTransactions.length === 0" class="empty">
      暫無交易記錄
    </div>

    <div v-else class="transaction-list">
      <div
        v-for="tx in displayTransactions"
        :key="tx.id"
        class="transaction-item"
      >
        <div class="tx-icon">
          {{ tx.type === 'buy' ? '🛒' : '💰' }}
        </div>

        <div class="tx-content">
          <div class="tx-header">
            <span :class="['tx-type', tx.type]">
              {{ tx.type === 'buy' ? '購買' : '賣出' }}
            </span>
            <span class="tx-name">{{ tx.nftName }}</span>
          </div>

          <div class="tx-footer">
            <span class="tx-price">{{ tx.price }} ETH</span>
            <span class="tx-time">{{ formatTime(tx.timestamp) }}</span>
          </div>
        </div>

        <div :class="['tx-status', tx.status]">
          {{ tx.status === 'completed' ? '✓' : '⏳' }}
        </div>
      </div>
    </div>

    <div v-if="hasMore" class="show-more">
      <button @click="$emit('load-more')" class="load-more-btn">
        查看更多
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  transactions: {
    type: Array,
    default: () => []
  },
  limit: {
    type: Number,
    default: null
  }
})

defineEmits(['load-more'])

const displayTransactions = computed(() => {
  if (props.limit) {
    return props.transactions.slice(0, props.limit)
  }
  return props.transactions
})

const hasMore = computed(() => {
  return props.limit && props.transactions.length > props.limit
})

function formatTime(timestamp) {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '剛剛'
  if (minutes < 60) return `${minutes}分鐘前`
  if (hours < 24) return `${hours}小時前`
  return `${days}天前`
}
</script>

<style scoped>
.transaction-history {
  width: 100%;
}

.empty {
  text-align: center;
  padding: 2rem;
  color: #aaa;
  font-size: 0.9rem;
}

.transaction-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.transaction-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s;
}

.transaction-item:hover {
  background: rgba(0, 0, 0, 0.4);
  border-color: rgba(255, 215, 0, 0.3);
}

.tx-icon {
  font-size: 1.8rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 8px;
}

.tx-content {
  flex: 1;
}

.tx-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.tx-type {
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
}

.tx-type.buy {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
}

.tx-type.sell {
  background: rgba(255, 152, 0, 0.2);
  color: #ff9800;
}

.tx-name {
  color: #fff;
  font-size: 0.9rem;
  font-weight: 500;
}

.tx-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8rem;
}

.tx-price {
  color: #ffd700;
  font-weight: bold;
}

.tx-time {
  color: #888;
}

.tx-status {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 1rem;
}

.tx-status.completed {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
}

.tx-status.pending {
  background: rgba(255, 193, 7, 0.2);
  color: #ffc107;
}

.show-more {
  margin-top: 1rem;
  text-align: center;
}

.load-more-btn {
  padding: 0.6rem 1.5rem;
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;
  color: #ffd700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
}

.load-more-btn:hover {
  background: rgba(255, 215, 0, 0.2);
  border-color: #ffd700;
}

@media (max-width: 768px) {
  .tx-icon {
    width: 35px;
    height: 35px;
    font-size: 1.5rem;
  }

  .tx-name {
    font-size: 0.85rem;
  }

  .tx-footer {
    font-size: 0.75rem;
  }
}
</style>
