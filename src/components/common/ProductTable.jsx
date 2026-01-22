/* 產品列表表格元件

ProductTable 元件是產品列表表格元件，用於顯示產品列表資料。

Props:
- products: 產品列表資料陣列
- columns: 表格欄位陣列，每個欄位包含 { key, label, className, render }，render 是自訂渲染函數，用於渲染欄位內容。

Return:
- 產品列表表格
*/


function ProductTable({ products, columns, onRowClick}) {
    return (
        <>
            <table className="table">
                {/* 表格標題列 */}
                <thead>
                    <tr className="table-info">
                        {columns.map((col) => (
                            <th key={col.key}>{col.label}</th>
                        ))}
                    </tr>
                </thead>
                {/* 表格內容列 */}
                <tbody className="align-middle">
                    {products.map((item) => (
                        <tr key={item.id} onClick={() => onRowClick && onRowClick(item)}>
                            {columns.map((col) => (
                                <td key={col.key} className={col.className || ''}>
                                    {/* 自訂渲染函數，用於渲染欄位內容, 如果沒有自訂渲染函數，則顯示欄位內容。 */}
                                    {col.render ? col.render(item) : item[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}









// function ProductTable ({ products, openModal, modalType }) {
//     return (
//         <>
//             <table className="table">
//                 <thead>
//                     <tr className="table-info">
//                         <th>分類</th>
//                         <th>產品名稱</th>
//                         <th>原價</th>
//                         <th>售價</th>
//                         <th>是否啟用</th>
//                         <th>編輯</th>
//                     </tr>
//                 </thead>
//                 <tbody className=" align-middle">
//                     { products.map((item) => (
//                         <tr key={item.id}>
//                             <td className="text-left">{item.category}</td>
//                             <td className="text-left">{item.title}</td>
//                             <td className="text-center">{item.origin_price}</td>
//                             <td className="text-center">{item.price}</td>
//                             <td className={`${item.is_enabled ? 'text-success' : 'text-danger'}`}>
//                                 {item.is_enabled === 1 ? '啟用' : '未啟用'}
//                             </td>
//                             <td className="btn-group text-center" role="group" aria-label="Basic outlined example">
//                                 <button type="button" className="btn btn-outline-warning"
//                                     onClick={() => openModal('edit', item)}
//                                 >
//                                     <FaEdit className='me-2' size={14} />編輯
//                                 </button>
//                                 <button type="button" className="btn btn-outline-danger"
//                                     // onClick={() => handleDelete(item.id)}
//                                     onClick={() => openModal('delete',item)}
//                                 >
//                                     <FaTrash className='md-2' size={14} />刪除
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </>
//     )
// }

export default ProductTable;