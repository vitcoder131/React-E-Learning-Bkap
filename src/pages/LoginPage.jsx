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

      // GỌI API LOGIN
      const response = await authApi.login({
        username: formData.username,
        password: formData.password
      });

      console.log('✅ Full login response:', response);
      console.log('Response data:', response.data);

      const token = response.data?.token;
      if (!token) {
        throw new Error('Máy chủ không trả về token. Vui lòng thử lại.');
      }

      // LƯU TOKEN
      localStorage.setItem('token', token);
      localStorage.setItem('isAuthenticated', 'true');

      // ===== DECODE JWT ĐỂ LẤY ROLE =====
      let userRole = null;
      let usernameFromToken = null;

      try {
        const parts = token.split('.');
        if (parts.length === 3) {
          const base64Url = parts[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );
          const decodedToken = JSON.parse(jsonPayload);

          console.log('📋 Decoded JWT payload:', decodedToken);

          // Thường dùng sub cho username
          usernameFromToken = decodedToken.sub || decodedToken.username || formData.username;

          // Lấy role từ 1 trong các field thường gặp
          const rawRole =
            decodedToken.role ||
            decodedToken.roles?.[0] ||
            decodedToken.authorities?.[0] ||
            decodedToken.authority ||
            null;

          if (rawRole) {
            userRole = String(rawRole).toUpperCase(); // "ADMIN" / "INSTRUCTOR"
          }
        }
      } catch (err) {
        console.warn('⚠️ Không decode được JWT, dùng username form:', err);
      }

      // Nếu backend trả luôn username / role trong JSON thì ưu tiên dùng:
      if (response.data.username) {
        usernameFromToken = response.data.username;
      }
      if (response.data.role) {
        userRole = String(response.data.role).toUpperCase();
      }

      // Nếu vẫn không có role => mặc định INSTRUCTOR (tuỳ bạn)
      if (!userRole) {
        console.warn('⚠️ Không tìm thấy role trong token/response, default INSTRUCTOR');
        userRole = 'INSTRUCTOR';
      }

      // Chuẩn hoá chỉ 2 loại: ADMIN / INSTRUCTOR
      if (userRole === 'ROLE_ADMIN') userRole = 'ADMIN';
      if (userRole === 'ROLE_INSTRUCTOR' || userRole === 'TEACHER') userRole = 'INSTRUCTOR';

      const userData = {
        username: usernameFromToken || formData.username,
        role: userRole
      };

      // LƯU USER
      localStorage.setItem('user', JSON.stringify(userData));
      console.log('💾 User data saved:', userData);

      // BẮN EVENT CHO NAVBAR
      window.dispatchEvent(
        new CustomEvent('userLoginSuccess', {
          detail: userData
        })
      );

      console.log('✅ Login successful - redirecting by role');

      // ĐÓNG MODAL NẾU CÓ
      if (onClose) onClose();

      // ĐIỀU HƯỚNG THEO ROLE
      if (userRole === 'ADMIN') {
        navigate('/admin/dashboard');
      } else if (userRole === 'INSTRUCTOR') {
        navigate('/instructor/courses');
      } else {
        navigate('/'); // fallback
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      let errorMessage = 'Đăng nhập thất bại!';

      if (error.response?.status === 403) {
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

  // ====== STYLES (giữ nguyên) ======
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
      border: '1px solid #CCCCCC',
      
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

        <button
          type="submit"
          style={{
            ...styles.submitButton,
            ...(isLoading && styles.submitButtonDisabled),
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

        <div style={styles.forgotPassword}>
          <a href="#" onClick={handleForgotPassword} style={styles.switchLink}>
            Quên mật khẩu?
          </a>
        </div>

        <div style={styles.switchText}>
          <span style={{ color: '#666666' }}>Bạn chưa có tài khoản? </span>
          <a href="#" onClick={handleSwitchToRegister} style={styles.switchLink}>
            Đăng ký ngay
          </a>
        </div>
      </form>
    </div>
  );
}
