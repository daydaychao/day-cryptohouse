<template>
  <div class="trading-view">
    <div class="trading-header">
      <h2>💰 交易系統</h2>
      <div class="view-toggle">
        <button
          :class="{ active: viewMode === 'grid' }"
          @click="viewMode = 'grid'"
        >
          📱 網格
        </button>
        <button
          :class="{ active: viewMode === 'list' }"
          @click="viewMode = 'list'"
        >
          📋 列表
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters">
      <select v-model="filterRarity" class="filter-select">
        <option value="">所有稀有度</option>
        <option value="Common">Common</option>
        <option value="Rare">Rare</option>
        <option value="Epic">Epic</option>
        <option value="Legendary">Legendary</option>
      </select>

      <select v-model="sortBy" class="filter-select">
        <option value="price-asc">價格：低到高</option>
        <option value="price-desc">價格：高到低</option>
        <option value="level-desc">等級：高到低</option>
      </select>

      <button @click="loadMarket" class="refresh-btn">
        🔄
      </button>
    </div>

    <!-- Market NFTs -->
    <div class="market-section">
      <div v-if="nftStore.isLoading" class="loading">
        載入中...
      </div>

      <div v-else-if="filteredNfts.length === 0" class="empty-state">
        <span class="icon">🏪</span>
        <p>暫無可購買的物品</p>
      </div>

      <div v-else :class="['nft-container', viewMode]">
        <NftCard
          v-for="nft in filteredNfts"
          :key="nft.id"
          :nft="nft"
          :show-buy="true"
          :view-mode="viewMode"
          @buy="handleBuy"
        />
      </div>
    </div>

    <!-- Buy Confirmation Modal -->
    <BuyModal
      v-if="buyModalVisible"
      :nft="selectedNft"
      @confirm="confirmBuy"
      @cancel="buyModalVisible = false"
    />

    <!-- Trading in Progress Overlay -->
    <div v-if="tradingStore.isTrading" class="trading-overlay">
      <div class="trading-modal">
        <div class="spinner">⏳</div>
        <p>交易處理中...</p>
        <p class="hint">請等待區塊鏈確認</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useNftStore } from '../stores/nft'
import { useTradingStore } from '../stores/trading'
import { useWalletStore } from '../stores/wallet'
import NftCard from '../components/shared/NftCard.vue'
import BuyModal from '../components/Trading/BuyModal.vue'

const nftStore = useNftStore()
const tradingStore = useTradingStore()
const walletStore = useWalletStore()

const viewMode = ref('grid')
const filterRarity = ref('')
const sortBy = ref('price-asc')
const buyModalVisible = ref(false)
const selectedNft = ref(null)

onMounted(() => {
  loadMarket()
})

async function loadMarket() {
  await nftStore.loadMarketNfts()
}

const filteredNfts = computed(() => {
  let nfts = [...nftStore.marketNfts]

  // Filter by rarity
  if (filterRarity.value) {
    nfts = nfts.filter(nft => nft.rarity === filterRarity.value)
  }

  // Sort
  if (sortBy.value === 'price-asc') {
    nfts.sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
  } else if (sortBy.value === 'price-desc') {
    nfts.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
  } else if (sortBy.value === 'level-desc') {
    nfts.sort((a, b) => b.level - a.level)
  }

  return nfts
})

function handleBuy(nft) {
  if (!walletStore.isConnected) {
    alert('請先連接錢包')
    return
  }

  selectedNft.value = nft
  buyModalVisible.value = true
}

async function confirmBuy() {
  try {
    await tradingStore.buyNft(selectedNft.value)
    nftStore.addToMyCollection(selectedNft.value)
    buyModalVisible.value = false
    selectedNft.value = null
    alert('購買成功！')

    // Refresh balance
    await walletStore.refreshBalance()
  } catch (error) {
    alert('購買失敗：' + error.message)
  }
}
</script>

<style scoped>
.trading-view {
  padding: 1rem;
  padding-bottom: 2rem;
}

.trading-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.trading-header h2 {
  font-size: 1.5rem;
  color: #ffd700;
}

.view-toggle {
  display: flex;
  gap: 0.5rem;
}

.view-toggle button {
  padding: 0.4rem 0.8rem;
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 6px;
  color: #aaa;
  cursor: pointer;
  transition: all 0.3s;
}

.view-toggle button.active {
  background: rgba(255, 215, 0, 0.3);
  border-color: #ffd700;
  color: #ffd700;
}

.filters {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.filter-select {
  flex: 1;
  padding: 0.6rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;
  color: #fff;
  font-size: 0.9rem;
}

.filter-select option {
  background: #1a1a2e;
  color: #fff;
}

.refresh-btn {
  padding: 0.6rem 1rem;
  background: rgba(255, 215, 0, 0.2);
  border: 1px solid #ffd700;
  border-radius: 8px;
  color: #ffd700;
  cursor: pointer;
  transition: all 0.3s;
}

.refresh-btn:hover {
  background: rgba(255, 215, 0, 0.3);
}

.market-section {
  min-height: 400px;
}

.loading {
  text-align: center;
  padding: 3rem;
  color: #aaa;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  border: 2px dashed rgba(255, 215, 0, 0.3);
}

.empty-state .icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.empty-state p {
  color: #aaa;
}

.nft-container.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
}

.nft-container.list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.trading-overlay {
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
}

.trading-modal {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  padding: 2rem;
  border-radius: 16px;
  border: 2px solid #ffd700;
  text-align: center;
  box-shadow: 0 10px 40px rgba(255, 215, 0, 0.3);
}

.spinner {
  font-size: 3rem;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.trading-modal p {
  margin-top: 1rem;
  font-size: 1.1rem;
  color: #ffd700;
}

.hint {
  font-size: 0.9rem !important;
  color: #aaa !important;
  margin-top: 0.5rem !important;
}

@media (max-width: 768px) {
  .trading-header h2 {
    font-size: 1.3rem;
  }

  .nft-container.grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 0.75rem;
  }

  .filters {
    flex-wrap: wrap;
  }

  .filter-select {
    font-size: 0.85rem;
  }
}
</style>
