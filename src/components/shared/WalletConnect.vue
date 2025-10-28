<template>
  <div class="wallet-connect">
    <button
      v-if="!walletStore.isConnected"
      @click="handleConnect"
      class="connect-btn"
      :disabled="walletStore.isConnecting"
    >
      {{ walletStore.isConnecting ? '連接中...' : '🦊 連接錢包' }}
    </button>

    <div v-else class="wallet-info">
      <div class="balance">{{ formattedBalance }} ETH</div>
      <div class="address">{{ walletStore.shortAddress }}</div>
      <button @click="walletStore.disconnect" class="disconnect-btn">
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWalletStore } from '../../stores/wallet'

const walletStore = useWalletStore()

const formattedBalance = computed(() => {
  return parseFloat(walletStore.balance).toFixed(4)
})

async function handleConnect() {
  const success = await walletStore.connect()
  if (!success) {
    alert('錢包連接失敗，請確認已安裝 MetaMask')
  }
}
</script>

<style scoped>
.wallet-connect {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.connect-btn {
  padding: 0.6rem 1.2rem;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border: none;
  border-radius: 8px;
  color: #1a1a2e;
  font-weight: bold;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.connect-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
}

.connect-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.wallet-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(0, 0, 0, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 215, 0, 0.3);
}

.balance {
  font-weight: bold;
  color: #ffd700;
  font-size: 0.95rem;
}

.address {
  color: #aaa;
  font-size: 0.85rem;
  font-family: monospace;
}

.disconnect-btn {
  background: rgba(255, 0, 0, 0.2);
  border: none;
  color: #ff6b6b;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.disconnect-btn:hover {
  background: rgba(255, 0, 0, 0.4);
  transform: scale(1.1);
}

@media (max-width: 768px) {
  .connect-btn {
    padding: 0.5rem 0.8rem;
    font-size: 0.8rem;
  }

  .wallet-info {
    padding: 0.4rem 0.8rem;
    gap: 0.5rem;
  }

  .balance {
    font-size: 0.85rem;
  }

  .address {
    font-size: 0.75rem;
  }
}
</style>
