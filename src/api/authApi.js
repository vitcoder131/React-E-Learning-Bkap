import axiosClient from './axiosClient';

const API_BASE = '/api/auth';

const authApi = {
  // Login
  login: async (credentials) => {
    try {
      console.log('🔐 Login attempt with:', { 
        username: credentials.username,
        password: '***' 
      });
      
      const response = await axiosClient.post(`${API_BASE}/login`, {
        username: credentials.username,
        password: credentials.password
      });
      
      console.log('✅ Login response:', response);  
      console.log('📋 Response structure:', {
        token: response.data?.token ? '✓ present' : '✗ missing',
        role: response.data?.role ? '✓ present' : '✗ missing',
      });
      
      return response;
    } catch (error) {
      console.error('❌ Login API error:', error);
      throw error;
    }
  },

  // Register
  register: async (data) => {
    try {
      console.log('📝 Register attempt with:', { 
        username: data.username,        // ✔ sửa đúng: dùng username FE gửi lên
        email: data.email,
        password: '***',
        phone: data.phone
      });
      
      const response = await axiosClient.post(`${API_BASE}/register`, {
        username: data.username,       // ✔ không tự split, FE quyết định username
        email: data.email,
        password: data.password,
        phone: data.phone || ''       
      });
      
      console.log('✅ Register response:', response);
      return response;
    } catch (error) {
      console.error('❌ Register API error:', error);
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem('token');
  }
};

export default authApi;
