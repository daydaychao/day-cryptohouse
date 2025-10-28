# 🏰 CryptoAuction House

一個類似魔獸世界拍賣行的 NFT 加密貨幣交易所，使用 Vue 3 + Babylon.js + Web3 打造。

## ✨ 專案特色

- 🎮 **魔獸風格界面** - 仿魔獸世界拍賣行的設計風格
- 🏠 **3D 個人倉庫** - 使用 Babylon.js 打造的 3D 房間場景
- 💰 **即時交易系統** - 支援買入/賣出 NFT 物品
- 🦊 **錢包整合** - MetaMask 錢包連接
- 📱 **手機直式優化** - 完整的移動端響應式設計
- 📜 **交易歷史** - 完整的交易記錄追蹤

## 🛠️ 技術棧

### 核心框架
- **Vue 3** - Composition API
- **Vite** - 極速開發建置工具
- **Pinia** - 狀態管理
- **Vue Router** - 路由管理

### 區塊鏈 & 3D
- **Babylon.js** - 3D 場景渲染
- **ethers.js** - 以太坊錢包連接與交互
- **MetaMask** - 加密貨幣錢包

### 技術亮點
- ⚡ Vue 3 Composition API 實現響應式遊戲狀態
- 🔐 Pinia 統一管理錢包與遊戲狀態
- 🎨 3D 倉庫場景展示 NFT 物品
- 📊 即時價格與交易系統
- 🛡️ 交易安全機制（commit-reveal pattern 預留）

## 📦 專案結構

```
day-cryptohouse/
├── src/
│   ├── components/
│   │   ├── PersonalVault/      # 個人倉庫組件
│   │   │   ├── BabylonScene.vue    # 3D場景
│   │   │   └── SellModal.vue       # 賣出彈窗
│   │   ├── Trading/            # 交易系統組件
│   │   │   └── BuyModal.vue        # 購買彈窗
│   │   └── shared/             # 共用組件
│   │       ├── WalletConnect.vue   # 錢包連接
│   │       ├── NftCard.vue         # NFT卡片
│   │       └── TransactionHistory.vue
│   ├── views/
│   │   ├── VaultView.vue       # 倉庫頁面
│   │   └── TradingView.vue     # 交易頁面
│   ├── stores/
│   │   ├── wallet.js           # 錢包狀態管理
│   │   ├── nft.js              # NFT數據管理
│   │   └── trading.js          # 交易狀態管理
│   ├── services/
│   │   └── blockchain.js       # 區塊鏈服務
│   ├── router/
│   │   └── index.js
│   ├── assets/
│   │   └── main.css
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

訪問 `http://localhost:3000` 查看應用

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 🎮 功能說明

### 1. 🏠 個人倉庫 (Personal Vault)

- **3D 房間場景** - 使用 Babylon.js 渲染的魔幻風格倉庫
- **NFT 展示架** - 展示所有擁有的 NFT 物品
- **我的收藏** - 網格式排列所有物品，顯示等級、屬性、稀有度
- **上架功能** - 可將物品上架到交易市場
- **交易歷史** - 查看最近的買賣記錄

### 2. 💰 交易系統 (Trading System)

- **市場列表** - 瀏覽所有可購買的 NFT
- **篩選功能** - 依稀有度篩選物品
- **排序功能** - 價格/等級排序
- **購買確認** - 顯示詳細屬性和總價
- **切換視圖** - 網格/列表兩種顯示模式

### 3. 🦊 錢包連接

- **MetaMask 整合** - 一鍵連接錢包
- **餘額顯示** - 實時顯示 ETH 餘額
- **地址顯示** - 簡化顯示錢包地址
- **快速斷開** - 隨時斷開錢包連接

## 🎨 設計特色

### 魔獸風格 UI
- 金色邊框和裝飾
- 深色背景搭配神秘紫色
- 稀有度顏色系統（灰/藍/紫/橙）
- 懸浮動畫效果

### 移動端優化
- 手機直式佈局
- 底部導航欄
- 觸控優化
- 響應式網格

## 🔮 未來規劃

- [ ] WebSocket 即時交易系統
- [ ] 實際智能合約整合
- [ ] 競標系統（Auction）
- [ ] 價格歷史圖表
- [ ] 更多 3D 物品模型
- [ ] 防作弊機制（commit-reveal）
- [ ] Gas 優化（批次交易）
- [ ] 多鏈支援

## 💡 面試重點

這個專案展示了以下技術能力：

1. **前端架構** - Vue 3 Composition API + Pinia 狀態管理
2. **3D 圖形** - Babylon.js 場景搭建與動畫
3. **區塊鏈整合** - Web3 錢包連接與交易
4. **UI/UX 設計** - 遊戲風格界面與交互體驗
5. **響應式設計** - 移動端適配與優化
6. **代碼組織** - 清晰的組件化架構

## 📝 開發筆記

### 目前實現狀態
- ✅ 基礎框架搭建完成
- ✅ 錢包連接功能（支援 MetaMask）
- ✅ 3D 倉庫場景（Babylon.js）
- ✅ NFT 展示與管理
- ✅ 買賣交易流程
- ✅ 交易歷史記錄
- ✅ 移動端響應式佈局

### Mock 數據
目前使用 Mock 數據模擬 NFT 和交易，實際部署時需要：
- 連接真實的智能合約
- 整合 IPFS 存儲 NFT 元數據
- 實現真實的鏈上交易

## 📄 License

MIT

---

**建立時間**: 2025-10
**目的**: 面試 Side Project
**技術**: Vue 3 + Babylon.js + Web3
