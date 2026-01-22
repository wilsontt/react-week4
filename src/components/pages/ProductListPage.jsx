import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductTable from '../common/ProductTable';
import { FaEye } from 'react-icons/fa';
import ProductDetailCard from '../common/ProductDetailCard';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [tempProduct, setTempProduct] = useState(undefined);

  // 取得產品資料
  const getProducts = async () => {
    try {
      const response = await axios.get(
        `${API_BASE}/api/${API_PATH}/admin/products`
      );
      setProducts(response.data.products);
      // console.log(response.data);
    } catch (error) {
      console.error('取得產品資料失敗', error);
    }
  };

  // 元件掛載時取得資料
  useEffect(() => {
    getProducts();
  }, []);
    
    // 定義 產品列表的表格欄位 及 自訂渲染函數：
    //  key: 產品物件的屬性名稱, 例如 'category', 'title', 'origin_price', 'price', 'is_enabled'
    //  label: 欄位標題, 例如 '分類', '產品名稱', '原價', '售價', '是否啟用'
    //  className: CSS 類別名稱（可選）, 例如 'text-left', 'text-center', 'text-right'  
    //  render: 自訂渲染函數（可選）
    const columns = [
        {key: 'title',        label: '產品名稱',  className: 'text-left'},
        {key: 'origin_price', label: '原價',     className: 'text-center'},
        {key: 'price',        label: '售價',     className: 'text-center'},
        {
            key: 'is_enabled',
            label: '是否啟用',
            className: 'text-center',
            render: (item) => (
                <span className={`${item.is_enabled ? 'text-success' : 'text-danger'}`}>
                    {item.is_enabled === 1 ? '啟用' : '未啟用'}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '查看細節',
            className: 'text-center',
            render: (item) => (
                <button 
                    type="button" 
                    className="btn btn-outline-primary" 
                    onClick={() => setTempProduct(item)}
                >
                    <FaEye className='md-2' size={14} />查看細節
                    </button>
            ),
        },
    ];

    // 優化 ProductTable 元件，將產品列表功能，封裝成 ProductTable 元件，並在 ProductListPage 中使用。

  return (
    <>
    <div className="row container-fluid">
      {/* 左側產品列表 */}
      <div className="col-md-6">
        <h2>產品列表</h2>
        <ProductTable products={products} columns={columns} />
      </div>

      {/* 右側產品明細卡片 */}
      <div className="col-md-6">
        <h2>{tempProduct ? `${tempProduct.title} 的產品明細` : '單一產品明細'}</h2>
        <ProductDetailCard product={tempProduct} />
      </div>
    </div>
        
        {/* 原始的產品列表功能 及 產品明細功能 及 產品明細卡片功能 */}
        {/*  
          <div className="row container-fluid">
            <div className="col-md-6">
              <h2>產品列表</h2>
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
              
            </div>
            <div className="col-md-6 mt-1">
              <h2>單一產品細節</h2>
              {tempProduct ? (
                <div className="card mb-3 shadow-lg">
                  <img
                    src={tempProduct.imageUrl}
                    className="card-img-top primary-image"
                    alt="主圖"
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      {tempProduct.title}
                      <span className="badge bg-primary ms-2">
                        {tempProduct.category}
                      </span>
                    </h5>
                    <p className="card-text">商品描述：{tempProduct.description}</p>
                    <p className="card-text">商品內容：{tempProduct.content}</p>
                    <div className="d-flex">
                      <p className="card-text text-secondary">
                        <del>{tempProduct.origin_price}</del>
                      </p>
                      元 / {tempProduct.price} 元
                    </div>
                    <h5 className="mt-3">更多圖片：</h5>
                    <div className="d-flex flex-wrap">
                      {tempProduct.imagesUrl?.map((url, index) => (
                        <img key={index} src={url} className="images" />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-secondary">請選擇一個商品查看</p>
              )}
            </div>
          </div>
         */}
    </>
  );


};

export default ProductListPage;
