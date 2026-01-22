# TypeScript 轉 JavaScript 並移除 Tailwind CSS 修改計劃

## 一、檔案重新命名與移除

### 1.1 TypeScript 檔案重新命名

- `vite.config.ts` → `vite.config.js`
- `src/App.tsx` → `src/App.jsx`
- `src/main.tsx` → `src/main.jsx`
- `src/components/pages/HomePage.tsx` → `src/components/pages/HomePage.jsx`
- `src/components/pages/ProductListPage.tsx` → `src/components/pages/ProductListPage.jsx`
- `src/components/pages/ProductEditPage.tsx` → `src/components/pages/ProductEditPage.jsx`
- `src/components/pages/TestPage.tsx` → `src/components/pages/TestPage.jsx`
- `src/components/CalendarIcon/CalendarIcon.tsx` → `src/components/CalendarIcon/CalendarIcon.jsx`
- `src/components/CalendarIcon/DateTimeDisplay.tsx` → `src/components/CalendarIcon/DateTimeDisplay.jsx`
- `src/components/CalendarIcon/Examples.tsx` → `src/components/CalendarIcon/Examples.jsx`
- `src/components/CalendarIcon/index.ts` → `src/components/CalendarIcon/index.js`
- `src/components/CalendarIcon/useCurrentTime.ts` → `src/components/CalendarIcon/useCurrentTime.js`
- `src/lib/utils.ts` → `src/lib/utils.js`

### 1.2 型別定義檔案處理

- `src/types/product.ts` → 移除（型別定義改為 JSDoc 註解或直接使用物件）
- `src/types/menu.ts` → 移除（型別定義改為 JSDoc 註解或直接使用物件）
- `src/types/bootstrap.d.ts` → 移除（不再需要型別定義）

### 1.3 設定檔移除

- `tsconfig.json` → 移除
- `tsconfig.app.json` → 移除
- `tsconfig.node.json` → 移除

## 二、程式碼語法轉換

### 2.1 移除 TypeScript 語法

#### 2.1.1 移除型別註解

- 移除所有變數、函數參數、返回值的型別註解（`: string`, `: number`, `: boolean` 等）
- 移除陣列型別註解（`: string[]`, `: Product[]` 等）
- 移除函數型別註解（`: (e: Event) => void` 等）

#### 2.1.2 移除泛型

- `useRef<HTMLDivElement>(null)` → `useRef(null)`
- `useRef<bootstrap.Modal | null>(null)` → `useRef(null)`
- `useState<Product[]>([])` → `useState([])`
- `useState<string>('')` → `useState('')`

#### 2.1.3 移除 interface/type 定義

- 移除所有 `interface` 和 `type` 定義
- 在需要的地方改用 JSDoc 註解說明資料結構

#### 2.1.4 移除 import type

- `import type { MenuItem } from './types/menu'` → 移除（因為 types/menu.ts 會被移除）
- `import type { Product } from '../../types/product'` → 移除（因為 types/product.ts 會被移除）

#### 2.1.5 移除型別斷言

- `imagesUrl: [] as string[]` → `imagesUrl: []`
- 其他 `as` 型別斷言全部移除

#### 2.1.6 移除型別宣告

- 移除所有 `.d.ts` 檔案中的型別宣告

### 2.2 移除 Tailwind CSS

#### 2.2.1 移除 Tailwind 相關檔案

- `src/assets/tailwindcss.css` → 移除或清空內容
- `src/lib/utils.ts` 中的 `cn` 函數 → 移除（如果只為 Tailwind 使用）

#### 2.2.2 移除 Tailwind import

- `src/App.tsx` 中移除 `import './assets/tailwindcss.css'`
- `src/assets/style.css` 中移除 `@import "tailwindcss";`

#### 2.2.3 轉換 Tailwind 類別為 Bootstrap 類別

在 `src/components/CalendarIcon/DateTimeDisplay.tsx` 中：

- `className={cn('flex items-center gap-2', className)}` → 改為 Bootstrap 類別或內聯樣式
- `className={cn('text-sm text-muted-foreground', textAlignClass, className)}` → 改為 Bootstrap 類別
- `className={cn('flex items-center gap-4', className)}` → 改為 Bootstrap 類別
- `text-left`, `text-center`, `text-right` → 改為 Bootstrap 的 `text-start`, `text-center`, `text-end`

## 三、設定檔修改

### 3.1 vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// 移除 tailwindcss import

export default defineConfig({
  plugins: [react()], // 移除 tailwindcss()
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
  },
})
```

### 3.2 package.json

- 修改 `build` 指令：`"build": "tsc -b && vite build"` → `"build": "vite build"`
- 移除依賴：
  - `"@tailwindcss/vite": "^4.1.18"`
  - `"tailwindcss": "^4.1.18"`
  - `"prettier-plugin-tailwindcss": "^0.7.2"`
- 移除 devDependencies：
  - `"typescript": "~5.9.3"`
  - `"typescript-eslint": "^8.46.4"`
  - `"@types/node": "^24.10.1"`
  - `"@types/react": "^19.2.5"`
  - `"@types/react-dom": "^19.2.3"`

### 3.3 eslint.config.js

```javascript
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
// 移除 tseslint import

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'], // 改為 js, jsx
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
]
```

## 四、主要檔案修改細節

### 4.1 src/App.jsx

- 移除 `import type { MenuItem } from './types/menu'`
- 移除 `const menuItems: MenuItem[]` 的型別註解
- 移除所有函數參數的型別註解
- 移除 `useState<boolean>` 等泛型
- 移除 `import './assets/tailwindcss.css'`

### 4.2 src/components/CalendarIcon/DateTimeDisplay.jsx

- 移除 `interface DateTimeDisplayProps` 定義，改用 JSDoc
- 移除所有型別註解
- 移除 `import { cn } from '../../lib/utils'`
- 將 Tailwind 類別改為 Bootstrap 類別或內聯樣式：
  - `flex items-center gap-2` → `d-flex align-items-center` (Bootstrap) 或內聯樣式
  - `text-sm text-muted-foreground` → `small text-muted` (Bootstrap)
  - `text-left/center/right` → `text-start/center/end` (Bootstrap)

### 4.3 src/components/CalendarIcon/useCurrentTime.js

- 移除 `interface UseCurrentTimeOptions`，改用 JSDoc
- 移除所有型別註解
- 移除 `useState<Date>` 泛型

### 4.4 src/components/pages/ProductEditPage.jsx

- 移除所有型別註解
- 移除 `import type { Product } from '../../types/product'`
- 移除所有泛型（`useRef<HTMLDivElement>`, `useRef<bootstrap.Modal>` 等）
- 移除型別斷言（`as string[]` 等）
- 移除 `import * as bootstrap from 'bootstrap'` 的型別依賴（保留 import，但不需要型別）

### 4.5 src/lib/utils.js

- 如果 `cn` 函數只為 Tailwind 使用，則移除整個檔案
- 如果其他地方有使用，保留但移除型別註解

### 4.6 src/components/CalendarIcon/index.js

- 移除所有型別註解
- 確保 export 語法正確

## 五、文件更新

### 5.1 README.md

- 更新標題：`React + TypeScript + Vite` → `React + JavaScript + Vite`
- 更新技術棧說明，移除 TypeScript 和 Tailwind CSS
- 更新專案結構說明，移除 `.ts` 檔案說明
- 更新程式碼規範，移除 TypeScript 相關規範

### 5.2 src/components/CalendarIcon/README.md

- 移除 Tailwind CSS 相關說明
- 更新安裝與使用說明，移除 Tailwind 依賴

### 5.3 src/components/CalendarIcon/CalendarIcon SVG 日期時間顯示 元件模組完整使用說明書.md

- 移除 Tailwind CSS 配置章節
- 更新樣式系統說明，改為 Bootstrap
- 更新無 Tailwind CSS 的調整方案說明

## 六、驗證項目

1. 所有 `.tsx` 檔案已改為 `.jsx`
2. 所有 `.ts` 檔案已改為 `.js` 或移除
3. 所有 TypeScript 語法已移除
4. 所有 Tailwind CSS 類別已轉換為 Bootstrap 或內聯樣式
5. `vite.config.js` 已移除 Tailwind plugin
6. `package.json` 已移除相關依賴
7. `eslint.config.js` 已更新為 JavaScript 配置
8. 所有 import 路徑已更新（.tsx → .jsx, .ts → .js）
9. 專案可以正常執行 `npm run dev`
10. 專案可以正常執行 `npm run build`

## 七、注意事項

1. **保持程式架構不變**：只修改語法，不改變元件結構、函數邏輯、狀態管理方式
2. **Bootstrap 類別轉換**：確保 Tailwind 類別轉換為對應的 Bootstrap 類別，保持視覺效果一致
3. **JSDoc 註解**：在移除型別定義的地方，使用 JSDoc 註解說明參數和返回值，保持程式碼可讀性
4. **測試執行**：每個階段完成後測試專案是否能正常執行

---

**計劃建立日期**：2026-01-18  
**執行狀態**：已完成  
**最後更新**：2026-01-18
