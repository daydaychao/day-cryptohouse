import { ethers } from 'ethers'

let provider = null
let signer = null

// Check if MetaMask is installed
export function hasMetaMask() {
  return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined'
}

// Connect to MetaMask
export async function connectWallet() {
  if (!hasMetaMask()) {
    throw new Error('請安裝 MetaMask 錢包擴充功能')
  }

  try {
    // Request account access
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    })

    provider = new ethers.BrowserProvider(window.ethereum)
    signer = await provider.getSigner()

    const network = await provider.getNetwork()

    return {
      address: accounts[0],
      chainId: network.chainId.toString()
    }
  } catch (error) {
    console.error('Wallet connection failed:', error)
    throw error
  }
}

// Disconnect wallet
export async function disconnectWallet() {
  provider = null
  signer = null
}

// Get ETH balance
export async function getBalance(address) {
  try {
    if (!provider) {
      // Use mock data if no provider
      return (Math.random() * 10).toFixed(4)
    }

    const balance = await provider.getBalance(address)
    return ethers.formatEther(balance)
  } catch (error) {
    console.error('Failed to get balance:', error)
    return '0'
  }
}

// Get current connected account
export async function getCurrentAccount() {
  if (!hasMetaMask()) return null

  const accounts = await window.ethereum.request({
    method: 'eth_accounts'
  })

  return accounts[0] || null
}

// Listen to account changes
export function onAccountsChanged(callback) {
  if (!hasMetaMask()) return

  window.ethereum.on('accountsChanged', callback)
}

// Listen to chain changes
export function onChainChanged(callback) {
  if (!hasMetaMask()) return

  window.ethereum.on('chainChanged', callback)
}

// Mock function for buying NFT
export async function buyNftOnChain(nftId, price) {
  if (!signer) {
    throw new Error('請先連接錢包')
  }

  // TODO: Implement actual smart contract interaction
  // This is a mock implementation
  await new Promise(resolve => setTimeout(resolve, 2000))

  return {
    hash: '0x' + Math.random().toString(16).substr(2, 64),
    status: 'success'
  }
}

// Mock function for selling NFT
export async function sellNftOnChain(nftId, price) {
  if (!signer) {
    throw new Error('請先連接錢包')
  }

  // TODO: Implement actual smart contract interaction
  await new Promise(resolve => setTimeout(resolve, 2000))

  return {
    hash: '0x' + Math.random().toString(16).substr(2, 64),
    status: 'success'
  }
}

export { provider, signer }
