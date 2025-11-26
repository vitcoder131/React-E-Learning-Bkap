import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollToTop } from '../hooks/useScrollToTop';
import authApi from '../api/authApi';

export default function LoginPage({ onClose, switchToRegister }) {
  useScrollToTop();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log('🔐 Starting login with username:', formData.username);
      
      // Call real API - send username and password
      const response = await authApi.login({
        username: formData.username,
        password: formData.password
      });

      console.log('✅ Full login response:', response);
      console.log('Response data:', response.data);

      // Extract token and role from LoginResponse
      // Backend response structure: { token: "...", role: "ADMIN|INSTRUCTOR|STUDENT" }
      const token = response.data?.token;
      const backendRole = response.data?.role;
      
      if (!token) {
        console.error('❌ No token in response:', response.data);
        throw new Error('Máy chủ không trả về token. Vui lòng thử lại.');
      }

      console.log('🎫 Token extracted successfully');
      console.log('📌 Role from backend:', backendRole);

      // Save token to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('isAuthenticated', 'true');

      // Parse JWT to extract full user info (including role from token)
      let role = 'STUDENT'; // Default role
      let tokenPayload = {};
      
      try {
        const parts = token.split('.');
        if (parts.length !== 3) {
          throw new Error('Invalid token format');
        }

        const base64Url = parts[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        tokenPayload = JSON.parse(jsonPayload);
        console.log('📋 Decoded JWT payload:', tokenPayload);
        
        // Extract role from token (priority: token.role > backend response.role)
        role = tokenPayload.role || backendRole || 'STUDENT';
        console.log('🔍 Role from token payload:', tokenPayload.role);
        console.log('🔍 Role from backend response:', backendRole);
        
      } catch (err) {
        console.warn('⚠️ Could not decode JWT:', err);
        // Use backend role as fallback
        role = backendRole || 'STUDENT';
      }
      
      // Normalize role
      if (role) {
        role = String(role).toUpperCase().trim();
        // Map backend roles to frontend roles
        if (role.includes('ADMIN')) {
          role = 'ADMIN';
        } else if (role.includes('INSTRUCTOR') || role.includes('TEACHER') || role === 'USER') {
          role = 'INSTRUCTOR';
        } else if (role.includes('STUDENT') || role === 'STUDENT_ROLE') {
          role = 'STUDENT';
        }
      } else {
        console.warn('⚠️ No role found, defaulting to STUDENT');
        role = 'STUDENT';
      }
      
      console.log('🎯 Final role:', role);
      
      // Save user info
      const userData = {
        username: formData.username,
        role: role
      };
      localStorage.setItem('user', JSON.stringify(userData));
      console.log('💾 User data saved:', userData);

      // Dispatch event for navbar update with full user data
      window.dispatchEvent(new CustomEvent('userLoginSuccess', { 
        detail: userData
      }));
      
      console.log('✅ Login successful - redirecting to home');
      
      // Close modal if exists
      if (onClose) onClose();
      
      // Navigate to home
      navigate('/');
      
    } catch (error) {
      console.error('❌ Login error:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        config: error.config,
      });
      
      // Get error message from response
      let errorMessage = 'Đăng nhập thất bại!';
      
      if (error.response?.status === 403 || error.response?.status === 401) {
        errorMessage = 'Tên đăng nhập hoặc mật khẩu không đúng!';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(`Lỗi: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchToRegister = (e) => {
    e.preventDefault();
    if (switchToRegister) {
      switchToRegister();
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert('Tính năng quên mật khẩu đang được phát triển!');
  };

  const styles = {
    modalHeader: {
      textAlign: 'center',
      marginBottom: '28px',
    },
    modalTitle: {
      fontSize: '32px',
      fontWeight: 700,
      color: '#000000',
      marginBottom: '8px',
      letterSpacing: '-0.5px',
    },
    modalSubtitle: {
      fontSize: '15px',
      fontWeight: 400,
      color: '#666666',
    },
    formContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    fieldWrapper: {
      marginBottom: '4px',
    },
    inputLabel: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#333333',
      marginBottom: '8px',
      display: 'block',
    },
    inputField: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid #D1D5DB',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
      backgroundColor: '#FFFFFF',
      color: '#000000',
      transition: 'border-color 0.2s',
    },
    submitButton: {
      backgroundColor: '#2563EB',
      color: '#FFFFFF',
      padding: '12px',
      borderRadius: '8px',
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: '15px',
      marginTop: '8px',
      transition: 'background-color 0.2s',
      position: 'relative',
      minHeight: '44px',
    },
    submitButtonDisabled: {
      backgroundColor: '#9CA3AF',
      cursor: 'not-allowed',
    },
    switchText: {
      textAlign: 'center',
      fontSize: '13px',
      marginTop: '6px',
    },
    switchLink: {
      color: '#2563EB',
      fontWeight: 600,
      textDecoration: 'none',
      cursor: 'pointer',
    },
    forgotPassword: {
      textAlign: 'center',
      fontSize: '13px',
      marginTop: '8px',
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '16px',
      height: '16px',
      border: '2px solid #ffffff',
      borderRightColor: 'transparent',
      borderRadius: '50%',
      animation: 'spin 0.75s linear infinite',
    },
  };

  // Thêm CSS animation cho loading spinner
  const spinnerStyle = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  return (
    <div>
      <style>{spinnerStyle}</style>
      
      <div style={styles.modalHeader}>
        <h2 style={styles.modalTitle}>BKAP-PPX</h2>
        <p style={styles.modalSubtitle}>Đăng nhập vào hệ thống BKAP-PPX</p>
      </div>

      <form style={styles.formContainer} onSubmit={handleSubmit}>
        {/* Email Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>UserName</label>
          <input
            style={styles.inputField}
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Tên người dùng"
            disabled={isLoading}
          />
        </div>

        {/* Password Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Mật khẩu</label>
          <input
            style={styles.inputField}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            disabled={isLoading}
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          style={{
            ...styles.submitButton,
            ...(isLoading && styles.submitButtonDisabled)
          }}
          onMouseEnter={(e) => !isLoading && (e.target.style.backgroundColor = '#1D4ED8')}
          onMouseLeave={(e) => !isLoading && (e.target.style.backgroundColor = '#2563EB')}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span style={styles.loadingSpinner}></span>
              <span style={{ marginLeft: '8px' }}>Đang đăng nhập...</span>
            </>
          ) : (
            'Đăng nhập'
          )}
        </button>

        {/* Forgot Password */}
        <div style={styles.forgotPassword}>
          <a 
            href="#" 
            onClick={handleForgotPassword}
            style={styles.switchLink}
          >
            Quên mật khẩu?
          </a>
        </div>

        {/* Switch to Register */}
        <div style={styles.switchText}>
          <span style={{ color: '#666666' }}>Bạn chưa có tài khoản? </span>
          <a 
            href="#" 
            onClick={handleSwitchToRegister}
            style={styles.switchLink}
          >
            Đăng ký ngay
          </a>
        </div>
      </form>
    </div>
  );
}