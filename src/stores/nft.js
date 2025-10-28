import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNftStore = defineStore('nft', () => {
  // User's NFT collection
  const myNfts = ref([])

  // Available NFTs in marketplace
  const marketNfts = ref([])

  const isLoading = ref(false)

  // Mock NFT data - 模擬NFT數據
  function generateMockNfts() {
    const rarities = ['Common', 'Rare', 'Epic', 'Legendary']
    const types = ['Sword', 'Shield', 'Helmet', 'Armor', 'Potion', 'Crystal']
    const mockData = []

    for (let i = 1; i <= 12; i++) {
      mockData.push({
        id: i,
        name: `${types[i % types.length]} #${i}`,
        type: types[i % types.length],
        rarity: rarities[Math.floor(Math.random() * rarities.length)],
        price: (Math.random() * 5 + 0.1).toFixed(3),
        image: `https://via.placeholder.com/150?text=${types[i % types.length]}`,
        level: Math.floor(Math.random() * 50) + 1,
        stats: {
          power: Math.floor(Math.random() * 100) + 1,
          defense: Math.floor(Math.random() * 100) + 1,
          speed: Math.floor(Math.random() * 100) + 1
        },
        owner: i % 2 === 0 ? 'me' : '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb'
      })
    }

    return mockData
  }

  async function loadMyNfts() {
    isLoading.value = true
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      const allNfts = generateMockNfts()
      myNfts.value = allNfts.filter(nft => nft.owner === 'me')
    } finally {
      isLoading.value = false
    }
  }

  async function loadMarketNfts() {
    isLoading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const allNfts = generateMockNfts()
      marketNfts.value = allNfts.filter(nft => nft.owner !== 'me')
    } finally {
      isLoading.value = false
    }
  }

  function addToMyCollection(nft) {
    nft.owner = 'me'
    myNfts.value.push(nft)
    marketNfts.value = marketNfts.value.filter(n => n.id !== nft.id)
  }

  function removeFromMyCollection(nft) {
    nft.owner = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb'
    marketNfts.value.push(nft)
    myNfts.value = myNfts.value.filter(n => n.id !== nft.id)
  }

  return {
    myNfts,
    marketNfts,
    isLoading,
    loadMyNfts,
    loadMarketNfts,
    addToMyCollection,
    removeFromMyCollection
  }
})
