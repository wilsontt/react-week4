import { useState } from "react";
import axios from 'axios';

// API 設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH; // 保留供未來使用


function Login({
        setIsAuth,
}) {
    
    // 處理表單輸入
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((preData) => ({
            ...preData,     // 保留之前的資料
            [name]: value, // 更新指定的欄位
        }));
    };


    // 處理表單提交
    const onSubmit = async (e) => {
        e.preventDefault(); // 防止表單預設行為，如表單提交後，頁面重新整理。
        try {
            // 發送登入請求，並取得 token。
            const response = await axios.post(`${API_BASE}/admin/signin`, formData);
            const { token, expired } = response.data;
            // console.log('登入成功', response.data);
            // 儲存 token 到 Cookie。
            document.cookie = `hexToken=${token}; expires=${new Date(expired)};`;


            // 設定 axios 的 default headers，並設置 token。
            axios.defaults.headers.common.Authorization = `${token}`;

            // 設定登入狀態為 true
            setIsAuth(true);
        } catch (error) {
            setIsAuth(false); // 登入失敗，設置登入狀態為 false
            // 使用 alert 顯示錯誤訊息
            window.alert('登入失敗，請重新確認你的帳號、密碼是否正確。');
            if (axios.isAxiosError(error) && error.response) {
                console.error('登入失敗，錯誤訊息：', error.response);
            } else {
                console.error('登入失敗，錯誤訊息：', error);
            }
        }
    };

    // 儲存登入表單資料，使用 useState 儲存表單資料 
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    return (
        <>
            <div className='container login'>
                <h2 className="mb-3 font-weight-normal">Please Login 請先登入</h2>
                <form className="form-floating" onSubmit={(e) => onSubmit(e)}>
                    <div className="form-floating">
                        <input
                            type="email"
                            className="form-control w-100 mb-3 text-left"
                            name="username"
                            placeholder="name@example.com"
                            value={formData.username}
                            onChange={(e) => handleInputChange(e)}
                            required
                            title="請輸入 EMAIL 帳號"
                            autoComplete="email"
                        />
                        <label htmlFor="username">Email address</label>
                    </div>
                    <div className="form-floating">
                        <input
                            type="password"
                            className="form-control w-100 mb-3 text-left"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={(e) => handleInputChange(e)}
                            required
                            title="請輸入密碼"
                            autoComplete="current-password"
                        />
                        <label htmlFor="password">Password</label>
                    </div>
                    <button className="w-100 mt-3 btn btn-lg btn-primary" type="submit">
                        Login 登入
                    </button>
                </form>
            </div>  
        </>
    );
};

export default Login;