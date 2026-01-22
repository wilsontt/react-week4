# 導覽列與頁面元件化重構計劃

## 目標

1. 建立導覽列系統（左：Logo+系統名稱，中：功能選單，右：日期時間+下拉登出）
2. 頁面元件化設計（產品列表、產品維護等）
3. 建立共用的類型定義（MenuItem, Product）
4. 整合 CalendarIcon 元件到導覽列
5. **使用 React-Icons 顯示圖示**

## 檔案結構變更

```
src/
  types/
    menu.ts          # 新增：MenuItem interface（包含 IconType）
    product.ts       # 新增：Product interface
  components/
    pages/
      HomePage.tsx                # 已存在，需確認
      ProductListPage.tsx         # 已存在，需修改（改用共用的 Product interface）
      ProductEditPage.tsx         # 已存在，需確認
  App.tsx                         # 需要重構：加入導覽列，實作頁面切換
```

## 實作步驟

### 步驟 1：建立類型定義檔案

#### 1.1 建立 `src/types/menu.ts`

定義 MenuItem interface，包含 component 屬性用於頁面元件對應，icon 使用 React-Icons：

```typescript
import { ComponentType } from 'react';
import { IconType } from 'react-icons';

export interface MenuItem {
  id: string;
  label: string;
  icon?: IconType;  // 使用 React-Icons 的圖示組件
  component: ComponentType;  // 對應的頁面元件
}
```

#### 1.2 建立 `src/types/product.ts`

定義 Product interface，從 ProductListPage.tsx 抽離：

```typescript
export interface Product {
  id: string;
  title: string;
  origin_price: number;
  price: number;
  is_enabled: boolean;
  imageUrl: string;
  category: string;
  description: string;
  content: string;
  imagesUrl?: string[];
}
```

### 步驟 2：修改頁面元件

#### 2.1 修改 `src/components/pages/ProductListPage.tsx`

- 移除本地的 Product interface 定義
- 從 `../../types/product` import Product interface
- 確保已 import useEffect（用於元件掛載時取得資料）
- 保持現有的產品列表功能邏輯

主要變更：

```typescript
// 移除
interface Product { ... }

// 加入
import { Product } from '../../types/product';
import { useEffect } from 'react';  // 如果缺少
```

### 步驟 3：重構 `src/App.tsx`

#### 3.1 Import 必要模組

- 從 `./types/menu` import MenuItem
- 從 `./components/pages` import 頁面元件（HomePage, ProductListPage, ProductEditPage）
- 從 `./components/CalendarIcon` import DateTimeDisplay 或 CalendarIcon
- **從 `react-icons/fa` import 圖示組件（FaHome, FaList, FaEdit, FaShieldAlt, FaSignOutAlt）**

#### 3.2 移除 MenuItem interface 定義

移除 App.tsx 中本地的 MenuItem interface，改用 import。

#### 3.3 建立選單配置

使用 MenuItem[] 定義 menuItems，包含 React-Icons 圖示組件：

```typescript
import { FaHome, FaList, FaEdit } from 'react-icons/fa';

const menuItems: MenuItem[] = [
  {
    id: 'home',
    label: '首頁',
    icon: FaHome,  // 使用 React-Icons 組件
    component: HomePage,
  },
  {
    id: 'product-list',
    label: '產品列表',
    icon: FaList,  // 使用 React-Icons 組件
    component: ProductListPage,
  },
  {
    id: 'product-edit',
    label: '產品維護',
    icon: FaEdit,  // 使用 React-Icons 組件
    component: ProductEditPage,
  },
];
```

#### 3.4 加入狀態管理

- `currentPageId`: 當前選取的頁面 ID（預設 'home'）
- 計算 `CurrentPageComponent`: 從 menuItems 找到對應的 component

#### 3.5 建立導覽列結構

在登入後的區塊中，建立 Bootstrap Navbar：

**左側區塊（Logo + 系統名稱）**：

```tsx
import { FaShieldAlt } from 'react-icons/fa';

<div className="navbar-brand d-flex align-items-center">
  <FaShieldAlt className="me-2" size={24} />
  <div>
    <div className="fw-bold">系統名稱</div>
    <small className="text-muted">SYSTEM NAME</small>
  </div>
</div>
```

**中間區塊（功能選單）**：

```tsx
<div className="navbar-nav mx-auto">
  {menuItems.map((item) => {
    const IconComponent = item.icon;  // React-Icons 組件
    return (
      <button
        key={item.id}
        className={`nav-link btn btn-link d-flex align-items-center ${
          currentPageId === item.id ? 'active fw-bold' : ''
        }`}
        onClick={() => setCurrentPageId(item.id)}
      >
        {IconComponent && <IconComponent className="me-1" size={18} />}
        {item.label}
      </button>
    );
  })}
</div>
```

**右側區塊（日期時間 + 下拉選單）**：

```tsx
import { FaSignOutAlt } from 'react-icons/fa';

<div className="dropdown">
  <button
    className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center"
    type="button"
    id="userMenu"
    data-bs-toggle="dropdown"
    aria-expanded="false"
  >
    <DateTimeDisplay 
      showCalendarIcon 
      className="me-2"
    />
  </button>
  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
    <li>
      <button 
        className="dropdown-item d-flex align-items-center" 
        onClick={() => setIsAuth(false)}
      >
        <FaSignOutAlt className="me-2" size={16} />
        登出
      </button>
    </li>
  </ul>
</div>
```

#### 3.6 修改主畫面結構

將原本直接顯示產品列表的區塊，改為：

- 導覽列（固定在頂部，使用 `navbar` 相關 class）
- 主畫面區塊（顯示 `CurrentPageComponent`）

```tsx
{isAuth ? (
  <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom sticky-top">
      <div className="container-fluid">
        {/* 左、中、右三個區塊 */}
      </div>
    </nav>
    <main className="container mt-3">
      <CurrentPageComponent />
    </main>
  </>
) : (
  // 登入表單
)}
```

### 步驟 4：整合 CalendarIcon 元件

#### 4.1 選擇使用方式

有兩種選擇：

- 使用 `DateTimeDisplay` 元件（功能完整，包含格式化）
- 使用 `CalendarIcon` 元件（只顯示日曆圖示）+ 自訂時間顯示

建議使用 `DateTimeDisplay` 元件，因為：

- 已包含時間格式化
- 支援自動更新
- 可選擇顯示日曆圖示

#### 4.2 Import 與使用

```typescript
import { DateTimeDisplay } from './components/CalendarIcon';

// 在導覽列右側使用
<DateTimeDisplay 
  showCalendarIcon={true}
  className="me-2"
/>
```

## 資料流程圖

```mermaid
graph TD
    A[App.tsx] --> B[導覽列 Navbar]
    A --> C[主畫面 Main]
    
    B --> D[左: Logo + 系統名稱]
    B --> E[中: 功能選單 menuItems.map]
    B --> F[右: DateTimeDisplay + 下拉選單]
    
    E --> G[點擊選單項目]
    G --> H[setCurrentPageId]
    H --> I[更新 currentPageId]
    I --> J[計算 CurrentPageComponent]
    J --> C
    
    C --> K[CurrentPageComponent]
    K --> L[HomePage]
    K --> M[ProductListPage]
    K --> N[ProductEditPage]
    
    M --> O[使用 Product interface]
    O --> P[types/product.ts]
    
    F --> Q[DateTimeDisplay]
    Q --> R[components/CalendarIcon]
    
    D --> S[FaShieldAlt]
    E --> T[FaHome FaList FaEdit]
    F --> U[FaSignOutAlt]
```

## 注意事項

1. **Bootstrap 樣式**：確保已引入 Bootstrap CSS（檢查 main.tsx）
2. **下拉選單**：使用 Bootstrap 的 `dropdown` 需要 Bootstrap JS（檢查 main.tsx）
3. **類型安全**：所有 interface 使用 TypeScript 定義
4. **元件結構**：頁面元件應該獨立，不依賴 App.tsx 的狀態
5. **路徑引用**：使用相對路徑（如 `../../types/product`），因為專案沒有設定 `@/` alias
6. **DateTimeDisplay**：確認 CalendarIcon 元件是否需要 date-fns，檢查 package.json
7. **React-Icons**：已安裝 react-icons (v5.5.0)，使用 Font Awesome 系列圖示（react-icons/fa）
   - 常用圖示：FaHome（首頁）、FaList（列表）、FaEdit（編輯）、FaShieldAlt（Logo）、FaSignOutAlt（登出）
   - IconType 來自 react-icons，MenuItem 的 icon 屬性類型為 `IconType | undefined`
   - 使用方式：`<IconComponent className="me-1" size={18} />`，其中 IconComponent 是從 item.icon 取得的組件

## React-Icons 使用說明

### 圖示庫選擇

建議使用 Font Awesome（react-icons/fa）系列，因為：

- 圖示種類豐富
- 樣式統一
- 廣泛使用

### 常用圖示對應

| 用途 | React-Icons 組件 | Import 路徑 |
|------|----------------|-------------|
| 首頁 | FaHome | react-icons/fa |
| 列表 | FaList | react-icons/fa |
| 編輯 | FaEdit | react-icons/fa |
| Logo/系統 | FaShieldAlt | react-icons/fa |
| 登出 | FaSignOutAlt | react-icons/fa |

### 使用範例

```typescript
import { FaHome, FaList, FaEdit } from 'react-icons/fa';

// 在選單配置中使用
const menuItems: MenuItem[] = [
  {
    id: 'home',
    label: '首頁',
    icon: FaHome,  // 直接使用組件
    component: HomePage,
  },
];

// 在 JSX 中使用
const IconComponent = item.icon;
{IconComponent && <IconComponent className="me-1" size={18} />}
```

### 圖示大小建議

- Logo（左側）：`size={24}` 或 `size={28}`
- 選單項目（中間）：`size={18}` 或 `size={20}`
- 下拉選單項目（右側）：`size={16}`

## 驗證清單

- [ ] types/menu.ts 已建立，MenuItem interface 包含 component 屬性，icon 類型為 IconType
- [ ] types/product.ts 已建立，Product interface 定義完整
- [ ] ProductListPage.tsx 已改用共用的 Product interface
- [ ] App.tsx 已移除本地 MenuItem interface 定義
- [ ] App.tsx 已導入頁面元件
- [ ] App.tsx 已從 react-icons/fa 導入圖示組件
- [ ] App.tsx 已建立導覽列結構（左、中、右三個區塊）
- [ ] 導覽列左側已使用 React-Icons 圖示（FaShieldAlt）
- [ ] 導覽列中間已實作功能選單，可點擊切換頁面（使用 React-Icons 圖示）
- [ ] 導覽列右側已整合 DateTimeDisplay 元件
- [ ] 導覽列右側下拉選單包含登出功能（使用 FaSignOutAlt 圖示）
- [ ] 主畫面可根據 currentPageId 動態顯示對應的頁面元件
- [ ] 樣式使用 Bootstrap，導覽列固定在頂部

---

**建立日期**：2026-01-10  
**最後更新**：2026-01-10  
**版本**：1.1（加入 React-Icons 支援）
