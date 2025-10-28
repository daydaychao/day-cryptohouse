import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { connectWallet, disconnectWallet, getBalance } from '../services/blockchain'

export const useWalletStore = defineStore('wallet', () => {
  const address = ref(null)
  const balance = ref('0')
  const chainId = ref(null)
  const isConnected = computed(() => !!address.value)
  const isConnecting = ref(false)

  async function connect() {
    if (isConnecting.value) return

    try {
      isConnecting.value = true
      const result = await connectWallet()
      address.value = result.address
      chainId.value = result.chainId

      // Get balance
      const bal = await getBalance(result.address)
      balance.value = bal

      return true
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      return false
    } finally {
      isConnecting.value = false
    }
  }

  async function disconnect() {
    await disconnectWallet()
    address.value = null
    balance.value = '0'
    chainId.value = null
  }

  async function refreshBalance() {
    if (!address.value) return
    const bal = await getBalance(address.value)
    balance.value = bal
  }

  // Shortened address for display
  const shortAddress = computed(() => {
    if (!address.value) return ''
    return `${address.value.slice(0, 6)}...${address.value.slice(-4)}`
  })

  return {
    address,
    balance,
    chainId,
    isConnected,
    isConnecting,
    shortAddress,
    connect,
    disconnect,
    refreshBalance
  }
})
