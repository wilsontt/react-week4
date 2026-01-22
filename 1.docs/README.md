# 花的世界 - 商品管理系統

一個基於 React + JavaScript + Vite 開發的商品管理系統，提供完整的產品管理功能，包括產品列表、新增、編輯、刪除等功能。

## 📋 目錄

- [功能特色](#功能特色)
- [技術棧](#技術棧)
- [專案結構](#專案結構)
- [環境需求](#環境需求)
- [安裝與執行](#安裝與執行)
- [環境變數設定](#環境變數設定)
- [專案結構說明](#專案結構說明)
- [主要功能](#主要功能)
- [開發指令](#開發指令)
- [程式碼規範](#程式碼規範)

## ✨ 功能特色

- 🔐 **使用者認證系統**：登入/登出功能，使用 Cookie 儲存 Token
- 📦 **產品管理**：
  - 產品列表瀏覽
  - 產品新增、編輯、刪除
  - 產品詳細資訊顯示
  - 圖片上傳與管理（主圖 + 多張副圖）
- 📅 **日期時間顯示**：即時顯示當前日期與時間
- 🎨 **響應式設計**：使用 Bootstrap 5
- 🔒 **路由保護**：登入狀態驗證與自動導向

## 🛠 技術棧

### 核心技術
- **React 19.2.0** - UI 框架
- **JavaScript (ES6+)** - 程式語言
- **Vite 7.2.4** - 建置工具與開發伺服器

### UI 框架與樣式
- **Bootstrap 5.3.8** - CSS 框架
- **React Icons 5.5.0** - 圖示庫

### 其他依賴
- **Axios 1.13.2** - HTTP 客戶端
- **date-fns 3.6.0** - 日期處理函式庫

### 開發工具
- **ESLint** - 程式碼檢查
- **Prettier** - 程式碼格式化

## 📁 專案結構

```
react-week3/
├── 1.docs/                    # 專案文件
│   ├── interface-design-patterns.md
│   └── navbar-and-pages-refactor-plan.md
├── public/                    # 靜態資源
│   └── vite.svg
├── src/
│   ├── assets/                # 資源檔案
│   │   └── style.css
│   ├── components/            # React 元件
│   │   ├── CalendarIcon/      # 日期時間顯示元件
│   │   │   ├── CalendarIcon.jsx
│   │   │   ├── DateTimeDisplay.jsx
│   │   │   ├── useCurrentTime.js
│   │   │   ├── Examples.jsx
│   │   │   └── README.md
│   │   └── pages/            # 頁面元件
│   │       ├── HomePage.jsx
│   │       ├── ProductListPage.jsx
│   │       ├── ProductEditPage.jsx
│   │       └── TestPage.jsx
│   ├── App.jsx                # 主應用程式元件
│   ├── main.jsx              # 應用程式入口
│   └── index.css             # 全域樣式
├── .gitignore
├── eslint.config.js           # ESLint 設定
├── index.html                 # HTML 模板
├── package.json
└── vite.config.js            # Vite 設定
```

## 📋 環境需求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 或 **yarn** >= 1.22.0 或 **pnpm** >= 8.0.0

## 🚀 安裝與執行

### 1. 安裝依賴

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 設定環境變數

在專案根目錄建立 `.env` 檔案：

```env
VITE_API_BASE=https://your-api-base-url.com
VITE_API_PATH=your-api-path
```

### 3. 啟動開發伺服器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

開發伺服器預設會在 `http://localhost:5173` 啟動。

### 4. 建置生產版本

```bash
npm run build
# 或
yarn build
# 或
pnpm build
```

### 5. 預覽生產版本

```bash
npm run preview
# 或
yarn preview
# 或
pnpm preview
```

## ⚙️ 環境變數設定

專案使用 Vite 的環境變數系統，需要在 `.env` 檔案中設定：

| 變數名稱 | 說明 | 範例 |
|---------|------|------|
| `VITE_API_BASE` | API 基礎網址 | `https://ec-course-api.hexschool.io/v2` |
| `VITE_API_PATH` | API 路徑前綴 | `hexschool` |

**注意**：`.env` 檔案已加入 `.gitignore`，不會被提交到版本控制系統。

## 📖 專案結構說明

### 主要頁面

- **HomePage** (`src/components/pages/HomePage.jsx`)
  - 系統首頁，顯示歡迎訊息

- **ProductListPage** (`src/components/pages/ProductListPage.jsx`)
  - 產品列表頁面
  - 顯示所有產品資訊
  - 可查看單一產品詳細資訊

- **ProductEditPage** (`src/components/pages/ProductEditPage.jsx`)
  - 產品維護頁面
  - 提供產品的新增、編輯、刪除功能
  - 支援多張圖片上傳與管理

### 共用元件

- **DateTimeDisplay** (`src/components/CalendarIcon/`)
  - 日期時間顯示元件
  - 支援即時更新與自訂樣式
  - 使用 Bootstrap 類別進行樣式設定

## 🎯 主要功能

### 1. 使用者認證

- 登入功能：使用 Email 與密碼登入
- Token 管理：登入後將 Token 儲存在 Cookie
- 自動驗證：頁面重整時自動驗證登入狀態
- 登出功能：清除 Token 並返回登入頁面

### 2. 產品管理

#### 產品列表
- 顯示所有產品資訊
- 表格形式呈現：分類、名稱、原價、售價、啟用狀態
- 點擊「查看細節」可查看完整產品資訊

#### 產品維護
- **新增產品**：建立新產品，包含完整資訊與圖片
- **編輯產品**：修改現有產品資訊
- **刪除產品**：刪除指定產品（需確認）

#### 圖片管理
- 主圖上傳
- 多張副圖管理（最多 5 張）
- 圖片預覽功能
- 動態新增/刪除圖片

### 3. 導覽列

- 響應式設計
- 功能選單切換
- 日期時間顯示
- 使用者下拉選單（登出功能）

## 📝 開發指令

```bash
# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build

# 執行 ESLint 檢查
npm run lint

# 預覽生產版本
npm run preview
```

## 📐 程式碼規範

### 命名規範

- **變數與函式**：使用 `camelCase`
- **元件**：使用 `PascalCase`
- **常數**：使用 `CONSTANT_CASE`
- **資料庫欄位**：使用 `snake_case`

### JavaScript 規範

- 使用 ES6+ 語法
- 優先使用 `const` 和 `let`，避免 `var`
- 使用箭頭函式與解構賦值
- 必要處加上 JSDoc 註解說明參數和返回值

### React 規範

- 使用函式元件與 Hooks
- 優先使用 `async/await`，避免 `.then()/.catch()` 鏈式寫法
- 遵循 React Hooks 規則

### 程式碼品質

- 遵循 SOLID 原則
- 保持程式碼簡潔（KISS）
- 避免重複程式碼（DRY）
- 必要處加上 JSDoc 註解

## 🔧 開發設定

### Vite 設定

開發伺服器設定：
- **Host**: `0.0.0.0`（監聽所有網路介面）
- **Port**: `5173`（可自訂）
- **Port 衝突處理**：自動嘗試下一個可用埠號

### ESLint 設定

專案使用以下 ESLint 規則：
- `@eslint/js` - JavaScript 推薦規則
- `eslint-plugin-react-hooks` - React Hooks 規則
- `eslint-plugin-react-refresh` - React Fast Refresh 規則

## 📚 相關文件

- [React 官方文件](https://react.dev/)
- [Vite 官方文件](https://vite.dev/)
- [Bootstrap 5 文件](https://getbootstrap.com/docs/5.3/)

## 📄 授權

本專案為私有專案。

---

**開發者**: Wilson Tzou  
**最後更新**: 2026-01-18
