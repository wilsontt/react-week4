# Interface 設計模式說明文件

本文件說明 TypeScript interface 的使用時機與設計模式。

## 目錄

1. [MenuItem Interface 多處使用的時機](#menuitem-interface-多處使用的時機)
2. [Product Interface 設計模式](#product-interface-設計模式)

---

## MenuItem Interface 多處使用的時機

### 概述

`MenuItem` interface 通常在以下情況會被多個檔案使用，建議抽離到 `src/types/menu.ts` 作為共用類型定義。

### 使用場景範例

#### 場景 1：將 Navbar 抽成獨立元件

**目前狀況**：選單邏輯都在 `App.tsx` 中  
**未來發展**：將導覽列抽成獨立的 Navbar 元件

```tsx
// src/components/Navbar.tsx
import { MenuItem } from '../../types/menu';  // ✅ 需要 import MenuItem

interface NavbarProps {
  menuItems: MenuItem[];  // ✅ 使用 MenuItem 類型
  currentPageId: string;
  onMenuClick: (menuId: string) => void;
}

const Navbar = ({ menuItems, currentPageId, onMenuClick }: NavbarProps) => {
  return (
    <nav className="navbar">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onMenuClick(item.id)}
          className={currentPageId === item.id ? 'active' : ''}
        >
          {item.icon} {item.label}
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
```

```tsx
// src/App.tsx
import { MenuItem } from './types/menu';  // ✅ 也需要 import
import Navbar from './components/Navbar';

const menuItems: MenuItem[] = [...];

// 使用 Navbar 元件
<Navbar menuItems={menuItems} ... />
```

---

#### 場景 2：選單管理設定頁面

**未來需求**：需要一個頁面來管理選單（新增、編輯、刪除選單項目）

```tsx
// src/components/pages/MenuSettingsPage.tsx
import { MenuItem } from '../../types/menu';  // ✅ 需要 import MenuItem
import { useState } from 'react';

const MenuSettingsPage = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const handleAddMenu = (newItem: MenuItem) => {
    setMenuItems([...menuItems, newItem]);
  };

  const handleEditMenu = (id: string, updatedItem: MenuItem) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? updatedItem : item
    ));
  };

  return (
    <div>
      <h2>選單管理</h2>
      {/* 選單編輯 UI */}
    </div>
  );
};
```

---

#### 場景 3：選單權限檢查工具函式

**未來需求**：根據使用者權限過濾選單項目

```tsx
// src/utils/menuPermissions.ts
import { MenuItem } from '../types/menu';  // ✅ 需要 import MenuItem

interface UserRole {
  role: string;
  permissions: string[];
}

/**
 * 根據使用者權限過濾選單項目
 */
export const filterMenuByPermissions = (
  menuItems: MenuItem[],
  userRole: UserRole
): MenuItem[] => {
  return menuItems.filter(item => {
    // 根據權限邏輯過濾
    return userRole.permissions.includes(item.id);
  });
};

/**
 * 驗證選單項目的資料格式
 */
export const validateMenuItem = (item: MenuItem): boolean => {
  return !!(item.id && item.label && item.component);
};
```

```tsx
// src/App.tsx
import { filterMenuByPermissions } from './utils/menuPermissions';
import { MenuItem } from './types/menu';

const menuItems: MenuItem[] = [...];
const visibleMenus = filterMenuByPermissions(menuItems, currentUser);
```

---

#### 場景 4：選單資料的 API 服務

**未來需求**：選單資料從 API 取得

```tsx
// src/services/menuService.ts
import axios from 'axios';
import { MenuItem } from '../types/menu';  // ✅ 需要 import MenuItem

const API_BASE = import.meta.env.VITE_API_BASE;

/**
 * 從 API 取得選單資料
 */
export const fetchMenuItems = async (): Promise<MenuItem[]> => {
  const response = await axios.get<MenuItem[]>(`${API_BASE}/api/menus`);
  return response.data;
};

/**
 * 儲存選單設定
 */
export const saveMenuItems = async (menuItems: MenuItem[]): Promise<void> => {
  await axios.post(`${API_BASE}/api/menus`, menuItems);
};
```

---

#### 場景 5：選單的單元測試

**未來需求**：為選單功能撰寫測試

```tsx
// src/__tests__/menu.test.ts
import { MenuItem } from '../types/menu';  // ✅ 需要 import MenuItem
import { filterMenuByPermissions } from '../utils/menuPermissions';

describe('Menu Functions', () => {
  const mockMenuItems: MenuItem[] = [
    { id: 'home', label: '首頁', component: HomePage },
    { id: 'products', label: '產品', component: ProductPage },
  ];

  it('should filter menu by permissions', () => {
    // 測試邏輯
  });
});
```

---

### 總結

**MenuItem interface 多處使用的時機**：

1. ✅ 將 Navbar 抽成獨立元件
2. ✅ 選單管理設定頁面
3. ✅ 選單權限檢查工具函式
4. ✅ 選單 API 服務
5. ✅ 選單的單元測試

**建議**：如果 `MenuItem` 只在 `App.tsx` 使用，可以放在 `App.tsx` 內；如果未來可能會有多個地方使用，建議抽離到 `src/types/menu.ts`。

---

## Product Interface 設計模式

### 概述

一個 `product.ts` 檔案可以包含多個相關的 interface。建議將同一個業務領域的相關類型集中放在同一個檔案中管理。

### 完整範例：`src/types/product.ts`

```tsx
// src/types/product.ts

/**
 * 產品主要資料結構（完整資料）
 */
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
  created_at?: string;  // 建立時間
  updated_at?: string;  // 更新時間
}

/**
 * 產品列表項目（列表用，只包含必要欄位）
 */
export interface ProductListItem {
  id: string;
  title: string;
  price: number;
  is_enabled: boolean;
  imageUrl: string;
  category: string;
}

/**
 * 產品表單資料（建立/編輯用，部分欄位可選）
 */
export interface ProductForm {
  title: string;
  category: string;
  origin_price: number;
  price: number;
  description: string;
  content: string;
  is_enabled: boolean;
  imageUrl?: string;
  imagesUrl?: string[];
}

/**
 * 建立產品的 API 請求格式
 */
export interface ProductCreateRequest {
  data: ProductForm;
}

/**
 * 更新產品的 API 請求格式
 */
export interface ProductUpdateRequest {
  id: string;
  data: Partial<ProductForm>;  // 部分更新，所有欄位都是可選的
}

/**
 * API 回應的產品資料格式（可能包含額外欄位）
 */
export interface ProductResponse {
  success: boolean;
  message?: string;
  product?: Product;
  products?: Product[];
}

/**
 * 產品查詢參數（列表查詢用）
 */
export interface ProductQuery {
  page?: number;
  pageSize?: number;
  category?: string;
  is_enabled?: boolean;
  keyword?: string;
  sortBy?: 'price' | 'created_at' | 'title';
  sortOrder?: 'asc' | 'desc';
}

/**
 * 產品統計資料
 */
export interface ProductStats {
  total: number;
  enabled: number;
  disabled: number;
  categories: {
    category: string;
    count: number;
  }[];
}
```

---

### 使用範例

#### 範例 1：產品列表頁面

```tsx
// src/components/pages/ProductListPage.tsx
import { Product, ProductListItem, ProductQuery } from '../../types/product';

const ProductListPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState<ProductQuery>({
    page: 1,
    pageSize: 10,
  });
  // ...
};
```

#### 範例 2：產品編輯頁面

```tsx
// src/components/pages/ProductEditPage.tsx
import { Product, ProductForm, ProductCreateRequest, ProductUpdateRequest } from '../../types/product';

const ProductEditPage = () => {
  const [formData, setFormData] = useState<ProductForm>({
    title: '',
    category: '',
    origin_price: 0,
    price: 0,
    description: '',
    content: '',
    is_enabled: false,
  });

  const handleCreate = async (data: ProductCreateRequest) => {
    // 建立產品
  };

  const handleUpdate = async (data: ProductUpdateRequest) => {
    // 更新產品
  };
};
```

#### 範例 3：產品 API 服務

```tsx
// src/services/productService.ts
import axios from 'axios';
import { 
  Product, 
  ProductResponse, 
  ProductQuery,
  ProductCreateRequest,
  ProductUpdateRequest 
} from '../types/product';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export const getProducts = async (query?: ProductQuery): Promise<Product[]> => {
  const response = await axios.get<ProductResponse>(
    `${API_BASE}/api/${API_PATH}/admin/products`,
    { params: query }
  );
  return response.data.products || [];
};

export const createProduct = async (data: ProductCreateRequest): Promise<Product> => {
  const response = await axios.post<ProductResponse>(
    `${API_BASE}/api/${API_PATH}/admin/product`,
    data
  );
  return response.data.product!;
};

export const updateProduct = async (data: ProductUpdateRequest): Promise<Product> => {
  const response = await axios.put<ProductResponse>(
    `${API_BASE}/api/${API_PATH}/admin/product/${data.id}`,
    { data: data.data }
  );
  return response.data.product!;
};
```

---

### 常見的 Interface 類型

在同一個業務領域的檔案中，可以包含以下類型的 interface：

1. **主要資料結構**（如 `Product`）
   - 完整的資料結構
   - 包含所有欄位

2. **表單資料**（如 `ProductForm`）
   - 表單輸入用
   - 部分欄位可選

3. **列表項目**（如 `ProductListItem`）
   - 列表顯示用
   - 只包含必要欄位

4. **API 請求**（如 `ProductCreateRequest`, `ProductUpdateRequest`）
   - API 請求格式
   - 包含請求參數

5. **API 回應**（如 `ProductResponse`）
   - API 回應格式
   - 包含回應資料結構

6. **查詢參數**（如 `ProductQuery`）
   - 列表查詢用
   - 篩選、排序參數

7. **統計資料**（如 `ProductStats`）
   - 統計分析用
   - 彙總資料結構

---

### 優點

將相關的 interface 放在同一個檔案的優點：

1. ✅ **相關類型集中管理**：易於查找與維護
2. ✅ **減少檔案數量**：避免過度分散
3. ✅ **容易看出類型之間的關係**：相關類型在同一檔案
4. ✅ **符合「按業務領域組織」的原則**：同一個業務領域的類型集中管理
5. ✅ **方便重構**：需要修改時，相關類型都在同一個檔案

---

### 注意事項

1. **檔案大小**：如果類型檔案變得很大（例如超過 200 行），可以考慮拆分成多個檔案
2. **命名規範**：建議使用清晰的命名，讓類型用途一目了然
3. **匯出方式**：所有需要共用的 interface 都需要使用 `export`
4. **註解說明**：建議為每個 interface 加上 JSDoc 註解，說明用途

---

## 總結

### MenuItem Interface

- **單一檔案使用**：可以放在使用的檔案內（如 `App.tsx`）
- **多處使用**：建議抽離到 `src/types/menu.ts`
- **判斷標準**：預期未來會有多個檔案使用時，就應該抽離

### Product Interface

- **可以包含多個 interface**：同一個業務領域的相關類型可以放在同一個檔案
- **建議結構**：主要資料結構 + 表單資料 + API 請求/回應 + 查詢參數 + 統計資料
- **檔案大小**：如果超過 200 行，可以考慮拆分成多個檔案

---

**建立日期**：2026-01-10  
**最後更新**：2026-01-10
