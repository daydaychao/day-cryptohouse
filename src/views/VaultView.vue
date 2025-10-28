<template>
  <div class="vault-view">
    <div class="vault-header">
      <h2>🏠 個人倉庫</h2>
      <button @click="loadNfts" class="refresh-btn" :disabled="nftStore.isLoading">
        🔄 刷新
      </button>
    </div>

    <!-- 3D Room Scene -->
    <div class="scene-container">
      <BabylonScene ref="sceneRef" />
    </div>

    <!-- NFT Display Section -->
    <div class="nft-section">
      <div class="section-header">
        <h3>📦 我的收藏</h3>
        <span class="count">{{ nftStore.myNfts.length }} 件物品</span>
      </div>

      <div v-if="nftStore.isLoading" class="loading">
        載入中...
      </div>

      <div v-else-if="nftStore.myNfts.length === 0" class="empty-state">
        <span class="icon">📭</span>
        <p>倉庫空空如也</p>
        <router-link to="/trading" class="go-trade-btn">
          前往交易系統
        </router-link>
      </div>

      <div v-else class="nft-grid">
        <NftCard
          v-for="nft in nftStore.myNfts"
          :key="nft.id"
          :nft="nft"
          :show-sell="true"
          @sell="handleSell"
        />
      </div>
    </div>

    <!-- Transaction History -->
    <div class="history-section">
      <h3>📜 交易歷史</h3>
      <TransactionHistory :transactions="tradingStore.transactions" :limit="5" />
    </div>

    <!-- Sell Modal -->
    <SellModal
      v-if="sellModalVisible"
      :nft="selectedNft"
      @confirm="confirmSell"
      @cancel="sellModalVisible = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useNftStore } from '../stores/nft'
import { useTradingStore } from '../stores/trading'
import BabylonScene from '../components/PersonalVault/BabylonScene.vue'
import NftCard from '../components/shared/NftCard.vue'
import TransactionHistory from '../components/shared/TransactionHistory.vue'
import SellModal from '../components/PersonalVault/SellModal.vue'

const nftStore = useNftStore()
const tradingStore = useTradingStore()

const sceneRef = ref(null)
const sellModalVisible = ref(false)
const selectedNft = ref(null)

onMounted(() => {
  loadNfts()
  tradingStore.loadTransactionHistory()
})

async function loadNfts() {
  await nftStore.loadMyNfts()
}

function handleSell(nft) {
  selectedNft.value = nft
  sellModalVisible.value = true
}

async function confirmSell(price) {
  try {
    await tradingStore.sellNft(selectedNft.value, price)
    nftStore.removeFromMyCollection(selectedNft.value)
    sellModalVisible.value = false
    selectedNft.value = null
    alert('上架成功！')
  } catch (error) {
    alert('上架失敗：' + error.message)
  }
}
</script>

<style scoped>
.vault-view {
  padding: 1rem;
  padding-bottom: 2rem;
}

.vault-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.vault-header h2 {
  font-size: 1.5rem;
  color: #ffd700;
}

.refresh-btn {
  padding: 0.5rem 1rem;
  background: rgba(255, 215, 0, 0.2);
  border: 1px solid #ffd700;
  border-radius: 8px;
  color: #ffd700;
  cursor: pointer;
  transition: all 0.3s;
}

.refresh-btn:hover:not(:disabled) {
  background: rgba(255, 215, 0, 0.3);
}

.refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.scene-container {
  width: 100%;
  height: 250px;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(255, 215, 0, 0.3);
}

.nft-section {
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-header h3 {
  font-size: 1.2rem;
  color: #ffd700;
}

.count {
  color: #aaa;
  font-size: 0.9rem;
}

.loading {
  text-align: center;
  padding: 2rem;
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
  margin-bottom: 1rem;
}

.go-trade-btn {
  display: inline-block;
  padding: 0.6rem 1.5rem;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  color: #1a1a2e;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.3s;
}

.go-trade-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
}

.nft-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
}

.history-section {
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 215, 0, 0.2);
}

.history-section h3 {
  color: #ffd700;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .vault-header h2 {
    font-size: 1.3rem;
  }

  .scene-container {
    height: 200px;
  }

  .nft-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 0.75rem;
  }
}
</style>
