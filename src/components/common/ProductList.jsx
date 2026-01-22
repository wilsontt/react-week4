/*
 * 產品列表元件
 * 
 * 顯示產品列表資料，並提供查看細節功能
 * 
Props:
- products: 產品列表資料陣列
  - columns: 表格欄位陣列，每個欄位包含 { key, label, className, render }，render 是自訂渲染函數，用於渲染欄位內容。

Return:
- 產品列表表格
*/



function ProductList ({ products, setTempProduct }) {
    return (
    <>
        <table className="table">
          <thead>
            <tr className="table-info">
              <th>產品名稱</th>
              <th>原價</th>
              <th>售價</th>
              <th>是否啟用</th>
              <th>查看細節</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td className="text-left">{item.title}</td>
                <td className="text-right">{item.origin_price}</td>
                <td className="text-right">{item.price}</td>
                <td className={`${item.is_enabled ? 'text-success' : 'text-danger'}`}>
                  {item.is_enabled === 1 ? '啟用' : '未啟用'}
                </td>
                <td className="text-center">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setTempProduct(item)}
                  >
                    查看細節
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    </>
    )
}

export default ProductList;