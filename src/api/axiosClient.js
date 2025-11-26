import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080", // Đảm bảo API baseURL đúng
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Gửi cookie + credentials với request
  timeout: 10000, // Thời gian chờ 10 giây
});


// Interceptor request - thêm token và log request
axiosClient.interceptors.request.use(
  (config) => {
    // Thêm Authorization header nếu có token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔐 Token added to request');
    }
    
    console.log(`📤 Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    console.log(`📋 Headers:`, config.headers);
    
    return config;
  },
  (error) => {
    console.error("🔴 Request Error:", error);
    return Promise.reject(error);
  }
);

// Interceptor response - xử lý response và error
axiosClient.interceptors.response.use(
  (response) => {
    console.log(`✅ Response OK:`, response.status, "data type:", typeof response.data);
    console.log(`📋 Response Headers:`, response.headers);
    
    // Response data đã là object rồi, không cần parse
    if (typeof response.data === 'string') {
      try {
        // Chỉ parse nếu thực sự là string
        const parsed = JSON.parse(response.data);
        response.data = parsed;
        console.log(`✅ Parsed JSON string to object:`, response.data);
      } catch (e) {
        console.warn(`⚠️ Failed to parse response as JSON, keeping as is:`, e);
        // Giữ nguyên string nếu không parse được
      }
    }
    
    return response;
  },
  (error) => {
    console.error("🔴 API Error:", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      corsError: error.message.includes('CORS') ? 'YES' : 'NO',
    });
    
    // Xử lý CORS error
    if (error.message === 'Network Error' && !error.response) {
      console.error('❌ CORS Error hoặc Network Error - kiểm tra backend CORS config');
    }
    
    return Promise.reject(error);
  }
);

export default axiosClient;
