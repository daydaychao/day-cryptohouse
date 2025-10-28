import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTradingStore = defineStore('trading', () => {
  const transactions = ref([])
  const pendingTx = ref(null)
  const isTrading = ref(false)

  async function buyNft(nft) {
    isTrading.value = true
    pendingTx.value = {
      type: 'buy',
      nft,
      timestamp: Date.now()
    }

    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000))

      const tx = {
        id: Date.now(),
        type: 'buy',
        nftId: nft.id,
        nftName: nft.name,
        price: nft.price,
        timestamp: Date.now(),
        status: 'completed'
      }

      transactions.value.unshift(tx)
      return tx
    } catch (error) {
      console.error('Buy failed:', error)
      throw error
    } finally {
      isTrading.value = false
      pendingTx.value = null
    }
  }

  async function sellNft(nft, price) {
    isTrading.value = true
    pendingTx.value = {
      type: 'sell',
      nft,
      price,
      timestamp: Date.now()
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 2000))

      const tx = {
        id: Date.now(),
        type: 'sell',
        nftId: nft.id,
        nftName: nft.name,
        price: price,
        timestamp: Date.now(),
        status: 'completed'
      }

      transactions.value.unshift(tx)
      return tx
    } catch (error) {
      console.error('Sell failed:', error)
      throw error
    } finally {
      isTrading.value = false
      pendingTx.value = null
    }
  }

  function loadTransactionHistory() {
    // Mock transaction history
    transactions.value = [
      {
        id: 1,
        type: 'buy',
        nftId: 1,
        nftName: 'Sword #1',
        price: '2.5',
        timestamp: Date.now() - 3600000,
        status: 'completed'
      },
      {
        id: 2,
        type: 'sell',
        nftId: 2,
        nftName: 'Shield #2',
        price: '1.8',
        timestamp: Date.now() - 7200000,
        status: 'completed'
      }
    ]
  }

  return {
    transactions,
    pendingTx,
    isTrading,
    buyNft,
    sellNft,
    loadTransactionHistory
  }
})
