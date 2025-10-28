<template>
  <div id="app" class="app-container">
    <header class="app-header">
      <div class="logo">
        <span class="icon">🏰</span>
        <h1>CryptoAuction House</h1>
      </div>
      <WalletConnect />
    </header>

    <nav class="bottom-nav">
      <router-link to="/vault" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">個人倉庫</span>
      </router-link>
      <router-link to="/trading" class="nav-item">
        <span class="nav-icon">💰</span>
        <span class="nav-label">交易系統</span>
      </router-link>
    </nav>

    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import WalletConnect from './components/shared/WalletConnect.vue'
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  overflow: hidden;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 2px solid #ffd700;
  box-shadow: 0 2px 10px rgba(255, 215, 0, 0.2);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon {
  font-size: 2rem;
}

h1 {
  font-size: 1.2rem;
  margin: 0;
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-main {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
}

.bottom-nav {
  display: flex;
  background: rgba(0, 0, 0, 0.5);
  border-top: 2px solid #ffd700;
  padding: 0.5rem;
  gap: 0.5rem;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem;
  text-decoration: none;
  color: #aaa;
  border-radius: 8px;
  transition: all 0.3s;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: rgba(255, 215, 0, 0.2);
  color: #ffd700;
}

.nav-icon {
  font-size: 1.5rem;
}

.nav-label {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

/* Mobile portrait optimization */
@media (max-width: 768px) {
  h1 {
    font-size: 1rem;
  }

  .nav-label {
    font-size: 0.7rem;
  }
}
</style>
