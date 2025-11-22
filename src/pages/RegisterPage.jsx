import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollToTop } from '../hooks/useScrollToTop';
import authApi from '../api/authApi';

export default function RegisterPage({ onClose, switchToLogin }) {
  useScrollToTop();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu không khớp!');
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }

    setIsLoading(true);

    try {
      // Call real register API
      console.log('📝 Registering with:', {
        email: formData.email,
        password: '***',
        fullName: formData.fullName
      });

      const response = await authApi.register({
        email: formData.email,
        password: formData.password,
        phone: formData.fullName
      });

      console.log('✅ Register response:', response);

      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      
      // Clear form
      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      
      // Switch to login
      if (switchToLogin) {
        switchToLogin();
      }
      
    } catch (error) {
      console.error('❌ Register error:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      
      // Get error message from response - handle different backend response formats
      let errorMessage = 'Đăng ký thất bại!';
      
      if (error.response?.status === 400) {
        // Bad request - likely username exists
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.data?.message) {
          errorMessage = error.response.data.message;
        } else {
          errorMessage = 'Tên đăng nhập đã tồn tại hoặc dữ liệu không hợp lệ!';
        }
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (typeof error.response?.data === 'string') {
        errorMessage = error.response.data;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(`Lỗi: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchToLogin = (e) => {
    e.preventDefault();
    if (switchToLogin) {
      switchToLogin();
    }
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
  };

  return (
    <div>
      <div style={styles.modalHeader}>
        <h2 style={styles.modalTitle}>BKAP-PPX</h2>
        <p style={styles.modalSubtitle}>Tạo tài khoản BKAP-PPX</p>
      </div>

      <form style={styles.formContainer} onSubmit={handleSubmit}>
        {/* Error Message */}
        {error && (
          <div style={{
            padding: '12px',
            backgroundColor: '#FEE2E2',
            border: '1px solid #FCA5A5',
            borderRadius: '8px',
            color: '#DC2626',
            fontSize: '14px',
            fontWeight: 500
          }}>
            {error}
          </div>
        )}

        {/* Full Name Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Họ và tên</label>
          <input
            style={styles.inputField}
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Nhập họ và tên"
            disabled={isLoading}
          />
        </div>

        {/* Email Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Email</label>
          <input
            style={styles.inputField}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Địa chỉ email"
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
            minLength={6}
            disabled={isLoading}
          />
        </div>

        {/* Confirm Password Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Xác nhận mật khẩu</label>
          <input
            style={styles.inputField}
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Nhập lại mật khẩu"
            minLength={6}
            disabled={isLoading}
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          style={styles.submitButton}
          onMouseEnter={(e) => !isLoading && (e.target.style.backgroundColor = '#1D4ED8')}
          onMouseLeave={(e) => !isLoading && (e.target.style.backgroundColor = '#2563EB')}
          disabled={isLoading}
        >
          {isLoading ? 'Đang đăng ký...' : 'Đăng ký'}
        </button>

        {/* Switch to Login */}
        <div style={styles.switchText}>
          <span style={{ color: '#666666' }}>Bạn đã có tài khoản? </span>
          <a 
            href="#" 
            onClick={handleSwitchToLogin}
            style={styles.switchLink}
          >
            Đăng nhập
          </a>
        </div>
      </form>
    </div>
  );
}