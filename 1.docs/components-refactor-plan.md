# 產品管理系統元件化重構計劃

## 1. 目的

本文件旨在說明將產品管理系統中重複使用的程式碼與邏輯抽取成可重用元件的重構計劃，以達到以下目標：

1. **提升程式碼可維護性**：將龐大的單一元件拆分成多個職責明確的小元件
2. **提高程式碼重用性**：消除重複程式碼，建立可在多個頁面使用的共用元件
3. **改善程式碼結構**：遵循 React 元件化設計原則，單一職責、關注點分離
4. **降低測試成本**：獨立元件易於進行單元測試
5. **統一 API 管理**：建立服務層統一處理所有 API 呼叫

## 2. 範圍

### 2.1 涉及檔案

本重構計劃涉及以下檔案：

**待重構的原始檔案**：
- `src/components/pages/ProductEditPage.jsx` (536 行)
- `src/components/pages/ProductListPage.jsx` (107 行)
- `src/App.jsx` (301 行)

**新建的元件檔案**：
- [X] `src/components/common/ProductTable.jsx` - 產品列表表格元件
- [X] `src/components/common/ProductDetailCard.jsx` - 產品詳細資訊卡片元件
- `src/components/common/ProductModal.jsx` - 產品維護 Modal 元件
- `src/components/common/ProductForm.jsx` - 產品表單元件
- `src/components/common/ImageManager.jsx` - 圖片管理元件
- `src/components/common/LoginForm.jsx` - 登入表單元件
- `src/components/common/AppNavbar.jsx` - 應用程式導覽列元件

**新建的服務與 Hook 檔案**：
- `src/lib/services/productService.js` - 產品 API 服務層
- `src/lib/hooks/useProducts.js` - 產品資料管理 Hook

### 2.2 影響範圍

- **功能影響**：無功能變更，僅重構程式碼結構
- **效能影響**：預期無負面影響，可能因元件優化略有提升
- **使用者介面影響**：無視覺變更，保持現有 UI/UX
- **API 影響**：無變更，僅統一管理方式

## 3. 權責

### 3.1 開發人員

- 執行元件抽取與重構
- 確保重構後功能完整性
- 進行基本測試驗證
- 更新相關文件

### 3.2 測試人員

- 驗證重構後功能正常運作
- 確認無迴歸問題
- 檢查瀏覽器相容性

## 4. 名詞解釋

| 名詞 | 說明 |
|------|------|
| **元件化（Componentization）** | 將複雜的 UI 與邏輯拆分成多個獨立、可重用的元件 |
| **服務層（Service Layer）** | 將 API 呼叫邏輯集中管理，提供統一的介面給元件使用 |
| **自訂 Hook（Custom Hook）** | 將元件中的狀態邏輯抽取成可重用的 Hook 函數 |
| **Props** | React 元件之間傳遞資料的方式，父元件透過 props 向子元件傳遞資料 |
| **Modal** | 在頁面上層顯示的對話框視窗，用於顯示表單或確認訊息 |
| **Bootstrap Modal** | 使用 Bootstrap 框架實作的 Modal 元件 |

## 5. 作業內容

### 5.1 重構優先順序

#### 第一優先（立即重構）

**1. ProductModal 元件**
- **來源**：`ProductEditPage.jsx` (269-528行，約 260 行)
- **問題**：Modal 邏輯過於龐大，影響可讀性
- **目標**：將 Modal 抽取成獨立元件，包含新增/編輯/刪除三種模式

**2. ProductTable 元件**
- **來源**：`ProductEditPage.jsx` (227-264行) 和 `ProductListPage.jsx` (33-64行)
- **問題**：兩個頁面有重複的產品列表表格程式碼
- **目標**：建立共用表格元件，支援不同的操作按鈕配置

**3. productService.js 服務層**
- **來源**：三個檔案都有分散的 API 呼叫
- **問題**：API 呼叫邏輯分散，難以維護與測試
- **目標**：統一管理所有產品相關的 API 呼叫

#### 第二優先（提升結構）

**4. ProductForm 元件**
- **來源**：`ProductEditPage.jsx` (305-497行)
- **目標**：將表單欄位邏輯獨立成元件，可與 Modal 搭配使用

**5. ImageManager 元件**
- **來源**：`ProductEditPage.jsx` (308-384行)
- **目標**：獨立圖片管理邏輯，包含主圖與副圖管理

**6. AppNavbar 元件**
- **來源**：`App.jsx` (217-288行)
- **目標**：將導覽列邏輯從 App.jsx 分離，提升結構清晰度

#### 第三優先（優化體驗）

**7. useProducts Hook**
- **來源**：`ProductEditPage.jsx` 和 `ProductListPage.jsx` 的 `getProducts` 邏輯
- **目標**：統一產品資料管理邏輯，包含 loading 與 error 處理

**8. ProductDetailCard 元件**
- **來源**：`ProductListPage.jsx` (68-97行)
- **目標**：提升元件重用性

**9. LoginForm 元件**
- **來源**：`App.jsx` (176-213行)
- **目標**：提升 App.jsx 可讀性

### 5.2 重構後檔案結構

```
src/
├── components/
│   ├── common/                        # 共用元件目錄（新建）
│   │   ├── ProductTable.jsx          # 產品列表表格
│   │   ├── ProductDetailCard.jsx     # 產品詳細資訊卡片
│   │   ├── ProductModal.jsx          # 產品維護 Modal
│   │   ├── ProductForm.jsx           # 產品表單
│   │   ├── ImageManager.jsx          # 圖片管理
│   │   ├── LoginForm.jsx             # 登入表單
│   │   └── AppNavbar.jsx             # 應用程式導覽列
│   └── pages/
│       ├── HomePage.jsx              # 保持不變
│       ├── ProductListPage.jsx       # 精簡後（使用共用元件）
│       └── ProductEditPage.jsx       # 精簡後（使用共用元件）
├── lib/                               # 工具與服務目錄（新建）
│   ├── hooks/
│   │   └── useProducts.js            # 產品資料 Hook
│   └── services/
│       └── productService.js         # API 服務層
└── App.jsx                            # 精簡後（使用共用元件）
```

### 5.3 各元件設計規格

#### 5.3.1 ProductTable 元件

**檔案位置**：`src/components/common/ProductTable.jsx`

**Props 介面**：
```javascript
{
  products: Array,              // 產品資料陣列
  onViewDetail?: Function,      // 查看細節回調函數（可選）
  onEdit?: Function,            // 編輯回調函數（可選）
  onDelete?: Function,          // 刪除回調函數（可選）
  showActions?: Boolean         // 是否顯示操作按鈕（預設 true）
}
```

**功能說明**：
- 顯示產品列表表格
- 支援自訂操作按鈕（查看、編輯、刪除）
- 可控制是否顯示操作欄位

**使用範例**：
```javascript
<ProductTable 
  products={products}
  onEdit={(product) => openModal('edit', product)}
  onDelete={(product) => openModal('delete', product)}
/>
```

#### 5.3.2 ProductDetailCard 元件

**檔案位置**：`src/components/common/ProductDetailCard.jsx`

**Props 介面**：
```javascript
{
  product: Object               // 單一產品資料物件
}
```

**功能說明**：
- 顯示產品詳細資訊
- 包含主圖、標題、分類、描述、價格、副圖等

**使用範例**：
```javascript
{tempProduct && <ProductDetailCard product={tempProduct} />}
```

#### 5.3.3 ProductModal 元件

**檔案位置**：`src/components/common/ProductModal.jsx`

**Props 介面**：
```javascript
{
  isOpen: Boolean,              // Modal 開啟狀態
  modalType: String,            // 'create' | 'edit' | 'delete'
  product: Object,              // 產品資料（編輯/刪除時使用）
  onClose: Function,            // 關閉 Modal 回調函數
  onConfirm: Function,          // 確認操作回調函數
  onSave: Function              // 儲存回調函數（新增/編輯時使用）
}
```

**功能說明**：
- 統一管理產品的新增、編輯、刪除 Modal
- 根據 modalType 顯示不同的表單內容
- 整合 ProductForm 元件顯示表單

**使用範例**：
```javascript
<ProductModal
  isOpen={isModalOpen}
  modalType={modalType}
  product={selectedProduct}
  onClose={closeModal}
  onSave={handleSaveProduct}
/>
```

#### 5.3.4 ProductForm 元件

**檔案位置**：`src/components/common/ProductForm.jsx`

**Props 介面**：
```javascript
{
  formData: Object,             // 表單資料
  onChange: Function,           // 輸入變更回調函數
  onImageChange: Function,      // 圖片變更回調函數
  onAddImage: Function,         // 新增圖片回調函數
  onRemoveImage: Function       // 刪除圖片回調函數
}
```

**功能說明**：
- 產品表單欄位（標題、分類、價格、描述等）
- 整合 ImageManager 元件管理圖片

**使用範例**：
```javascript
<ProductForm
  formData={templateData}
  onChange={handleModalInputChange}
  onImageChange={handleModalImageChange}
  onAddImage={handleAddImage}
  onRemoveImage={handleRemoveImage}
/>
```

#### 5.3.5 ImageManager 元件

**檔案位置**：`src/components/common/ImageManager.jsx`

**Props 介面**：
```javascript
{
  imageUrl: String,             // 主圖網址
  imagesUrl: Array,             // 副圖網址陣列
  onMainImageChange: Function,  // 主圖變更回調函數
  onSubImageChange: Function,   // 副圖變更回調函數
  onAddImage: Function,         // 新增副圖回調函數
  onRemoveImage: Function       // 刪除副圖回調函數
}
```

**功能說明**：
- 管理主圖上傳與預覽
- 管理副圖陣列（最多 5 張）
- 自動新增/刪除副圖輸入框

**使用範例**：
```javascript
<ImageManager
  imageUrl={formData.imageUrl}
  imagesUrl={formData.imagesUrl}
  onMainImageChange={(url) => handleChange('imageUrl', url)}
  onSubImageChange={handleModalImageChange}
  onAddImage={handleAddImage}
  onRemoveImage={handleRemoveImage}
/>
```

#### 5.3.6 AppNavbar 元件

**檔案位置**：`src/components/common/AppNavbar.jsx`

**Props 介面**：
```javascript
{
  menuItems: Array,             // 選單項目陣列
  currentPageId: String,        // 當前頁面 ID
  onPageChange: Function,       // 頁面切換回調函數
  onLogout: Function,           // 登出回調函數
  isDropdownOpen: Boolean,      // 下拉選單開啟狀態
  setIsDropdownOpen: Function   // 下拉選單狀態設定函數
}
```

**功能說明**：
- 導覽列顯示（Logo、選單、日期時間、登出）
- 整合 DateTimeDisplay 元件
- 處理下拉選單顯示狀態

**使用範例**：
```javascript
<AppNavbar
  menuItems={menuItems}
  currentPageId={currentPageId}
  onPageChange={setCurrentPageId}
  onLogout={handleLogout}
  isDropdownOpen={isDropdownOpen}
  setIsDropdownOpen={setIsDropdownOpen}
/>
```

#### 5.3.7 LoginForm 元件

**檔案位置**：`src/components/common/LoginForm.jsx`

**Props 介面**：
```javascript
{
  onSubmit: Function,           // 表單提交回調函數
  formData: Object,             // 表單資料
  onChange: Function            // 輸入變更回調函數
}
```

**功能說明**：
- 登入表單 UI
- 處理表單輸入與提交

**使用範例**：
```javascript
<LoginForm
  onSubmit={onSubmit}
  formData={formData}
  onChange={handleInputChange}
/>
```

#### 5.3.8 productService.js 服務層

**檔案位置**：`src/lib/services/productService.js`

**API 函數**：
```javascript
// 取得所有產品
export const getProducts = async () => Promise<Array>

// 取得單一產品
export const getProduct = async (id) => Promise<Object>

// 新增產品
export const createProduct = async (productData) => Promise<Object>

// 更新產品
export const updateProduct = async (id, productData) => Promise<Object>

// 刪除產品
export const deleteProduct = async (id) => Promise<Object>
```

**功能說明**：
- 統一管理所有產品相關的 API 呼叫
- 處理錯誤與例外狀況
- 提供統一的回傳格式

**使用範例**：
```javascript
import { getProducts, createProduct } from '@/lib/services/productService';

const products = await getProducts();
await createProduct(productData);
```

#### 5.3.9 useProducts Hook

**檔案位置**：`src/lib/hooks/useProducts.js`

**回傳值**：
```javascript
{
  products: Array,              // 產品資料陣列
  loading: Boolean,             // 載入中狀態
  error: Object | null,         // 錯誤資訊
  getProducts: Function,        // 取得產品資料函數
  refreshProducts: Function     // 重新整理產品資料函數
}
```

**功能說明**：
- 統一管理產品資料狀態
- 處理 loading 與 error 狀態
- 提供重新整理功能

**使用範例**：
```javascript
const { products, loading, error, getProducts } = useProducts();

useEffect(() => {
  getProducts();
}, []);
```

### 5.4 重構實施步驟

#### 步驟 1：建立基礎結構（1 小時）

1. 建立 `src/components/common/` 目錄
2. 建立 `src/lib/services/` 目錄
3. 建立 `src/lib/hooks/` 目錄

#### 步驟 2：實作服務層（2 小時）

1. 建立 `productService.js`
2. 將所有 API 呼叫邏輯移至服務層
3. 測試服務層功能

#### 步驟 3：實作共用元件（8-10 小時）

**優先順序**：
1. ProductTable（2 小時）
2. ProductDetailCard（1 小時）
3. ImageManager（2 小時）
4. ProductForm（2 小時）
5. ProductModal（3 小時）

#### 步驟 4：實作 Hook（1 小時）

1. 建立 `useProducts.js`
2. 整合產品資料管理邏輯

#### 步驟 5：重構頁面元件（4 小時）

1. 重構 `ProductListPage.jsx`（使用共用元件）
2. 重構 `ProductEditPage.jsx`（使用共用元件）
3. 測試功能完整性

#### 步驟 6：重構 App.jsx（2 小時）

1. 建立 `AppNavbar.jsx`
2. 建立 `LoginForm.jsx`
3. 重構 `App.jsx`

#### 步驟 7：測試與驗證（2 小時）

1. 功能測試
2. 瀏覽器相容性測試
3. 效能檢查

**總預估時間**：20-24 小時

## 6. 參考文件

### 6.1 內部文件

- [專案 README](README.md) - 專案整體說明
- [介面設計模式](interface-design-patterns.md) - 元件設計規範
- [導覽列與頁面重構計劃](navbar-and-pages-refactor-plan.md) - 相關重構文件

### 6.2 外部文件

- [React 官方文件 - 元件與 Props](https://react.dev/learn/passing-props-to-a-component)
- [React 官方文件 - 自訂 Hook](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Bootstrap 5 Modal 文件](https://getbootstrap.com/docs/5.3/components/modal/)
- [Axios 官方文件](https://axios-http.com/docs/intro)

## 7. 使用表單（欄位說明）

### 7.1 元件 Props 對照表

| 元件名稱 | Props 名稱 | 類型 | 必填 | 說明 | 範例值 |
|---------|-----------|------|------|------|--------|
| ProductTable | products | Array | 是 | 產品資料陣列 | `[{id: '1', title: '產品A', ...}]` |
| ProductTable | onViewDetail | Function | 否 | 查看細節回調 | `(product) => {}` |
| ProductTable | onEdit | Function | 否 | 編輯回調 | `(product) => {}` |
| ProductTable | onDelete | Function | 否 | 刪除回調 | `(product) => {}` |
| ProductTable | showActions | Boolean | 否 | 顯示操作按鈕 | `true` |
| ProductDetailCard | product | Object | 是 | 產品資料物件 | `{id: '1', title: '...', ...}` |
| ProductModal | isOpen | Boolean | 是 | Modal 開啟狀態 | `true` |
| ProductModal | modalType | String | 是 | Modal 類型 | `'create'` / `'edit'` / `'delete'` |
| ProductModal | product | Object | 否 | 產品資料 | `{id: '1', ...}` |
| ProductModal | onClose | Function | 是 | 關閉回調 | `() => {}` |
| ProductModal | onConfirm | Function | 是 | 確認回調 | `() => {}` |
| ProductModal | onSave | Function | 是 | 儲存回調 | `(data) => {}` |
| ProductForm | formData | Object | 是 | 表單資料 | `{title: '', price: 0, ...}` |
| ProductForm | onChange | Function | 是 | 輸入變更回調 | `(e) => {}` |
| ProductForm | onImageChange | Function | 是 | 圖片變更回調 | `(index, value) => {}` |
| ProductForm | onAddImage | Function | 是 | 新增圖片回調 | `() => {}` |
| ProductForm | onRemoveImage | Function | 是 | 刪除圖片回調 | `() => {}` |
| ImageManager | imageUrl | String | 是 | 主圖網址 | `'https://...'` |
| ImageManager | imagesUrl | Array | 是 | 副圖網址陣列 | `['https://...']` |
| ImageManager | onMainImageChange | Function | 是 | 主圖變更回調 | `(url) => {}` |
| ImageManager | onSubImageChange | Function | 是 | 副圖變更回調 | `(index, value) => {}` |
| ImageManager | onAddImage | Function | 是 | 新增副圖回調 | `() => {}` |
| ImageManager | onRemoveImage | Function | 是 | 刪除副圖回調 | `() => {}` |
| AppNavbar | menuItems | Array | 是 | 選單項目陣列 | `[{id: 'home', label: '首頁', ...}]` |
| AppNavbar | currentPageId | String | 是 | 當前頁面 ID | `'home'` |
| AppNavbar | onPageChange | Function | 是 | 頁面切換回調 | `(id) => {}` |
| AppNavbar | onLogout | Function | 是 | 登出回調 | `() => {}` |
| AppNavbar | isDropdownOpen | Boolean | 是 | 下拉選單狀態 | `false` |
| AppNavbar | setIsDropdownOpen | Function | 是 | 下拉選單狀態設定 | `(bool) => {}` |
| LoginForm | onSubmit | Function | 是 | 表單提交回調 | `(e) => {}` |
| LoginForm | formData | Object | 是 | 表單資料 | `{username: '', password: ''}` |
| LoginForm | onChange | Function | 是 | 輸入變更回調 | `(e) => {}` |

### 7.2 服務層 API 對照表

| 函數名稱 | 參數 | 回傳值 | 說明 | 範例 |
|---------|------|--------|------|------|
| getProducts | 無 | `Promise<Array>` | 取得所有產品 | `await getProducts()` |
| getProduct | `id: String` | `Promise<Object>` | 取得單一產品 | `await getProduct('123')` |
| createProduct | `data: Object` | `Promise<Object>` | 新增產品 | `await createProduct(productData)` |
| updateProduct | `id: String, data: Object` | `Promise<Object>` | 更新產品 | `await updateProduct('123', data)` |
| deleteProduct | `id: String` | `Promise<Object>` | 刪除產品 | `await deleteProduct('123')` |

### 7.3 Hook 回傳值對照表

| Hook 名稱 | 回傳值名稱 | 類型 | 說明 |
|----------|-----------|------|------|
| useProducts | products | Array | 產品資料陣列 |
| useProducts | loading | Boolean | 載入中狀態 |
| useProducts | error | Object \| null | 錯誤資訊 |
| useProducts | getProducts | Function | 取得產品資料函數 |
| useProducts | refreshProducts | Function | 重新整理產品資料函數 |

## 8. 驗證清單

### 8.1 功能驗證

- [ ] 產品列表頁面正常顯示
- [ ] 產品維護頁面正常顯示
- [ ] 新增產品功能正常
- [ ] 編輯產品功能正常
- [ ] 刪除產品功能正常
- [ ] 圖片上傳與管理功能正常
- [ ] 登入功能正常
- [ ] 登出功能正常
- [ ] 頁面切換功能正常
- [ ] 產品詳細資訊顯示正常

### 8.2 程式碼品質

- [ ] 所有元件遵循單一職責原則
- [ ] 無重複程式碼
- [ ] 所有元件有適當的 JSDoc 註解
- [ ] Props 類型定義清楚
- [ ] 錯誤處理完整
- [ ] ESLint 檢查通過

### 8.3 效能驗證

- [ ] 頁面載入時間無明顯增加
- [ ] 元件重新渲染次數合理
- [ ] API 請求無重複呼叫

## 9. 預期效益

### 9.1 程式碼量減少

- **重構前**：約 944 行（ProductEditPage: 536, ProductListPage: 107, App: 301）
- **重構後**：預期減少 15-20% 重複程式碼
- **新增共用元件**：約 800-1000 行（但可多處重用）

### 9.2 維護成本降低

- **單一職責**：每個元件職責明確，易於理解與修改
- **測試容易**：獨立元件易於進行單元測試
- **重用性高**：共用元件可在多個頁面使用

### 9.3 開發效率提升

- **新功能開發**：可直接使用現有元件
- **Bug 修復**：修改一處即可影響所有使用該元件的地方
- **程式碼審查**：結構清晰，易於審查

---

**建立日期**：2026-01-18  
**最後更新**：2026-01-18  
**版本**：1.0  
**作者**：Wilson Tzou
