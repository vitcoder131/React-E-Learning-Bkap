import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ onClose, switchToRegister }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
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
    
    console.log('Đăng nhập:', formData);
    
    try {
      // TODO: Gọi API đăng nhập thực tế
      // const response = await loginApi(formData);
      // const userData = response.data;
      
      // GIẢ LẬP API CALL
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Xác định role dựa trên email
      let userRole = 'student'; // mặc định là sinh viên thường
      
      if (formData.email.includes('admin@') || formData.email.includes('quantri')) {
        userRole = 'admin';
      } else if (formData.email.includes('giangvien@') || formData.email.includes('instructor')) {
        userRole = 'instructor';
      }
      // Email khác mặc định là student
      
      // Giả lập dữ liệu user
      const userData = {
        id: 1,
        email: formData.email,
        name: formData.email.split('@')[0],
        role: userRole,
        avatar: null
      };
      
      console.log('Đăng nhập thành công với vai trò:', userRole);
      
      // Lưu thông tin user vào localStorage
      localStorage.setItem('token', 'fake-jwt-token');
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('isAuthenticated', 'true');

      // 🔥 Dispatch custom event để Navbar cập nhật
      window.dispatchEvent(new CustomEvent('userLoginSuccess', { detail: userData }));
      console.log('📢 Dispatched userLoginSuccess event');
      
      // Đóng modal nếu có
      if (onClose) onClose();
      
      // 🔥 CHỈNH SỬA: Điều hướng đúng theo role
      if (userRole === 'admin') {
        navigate('/admin-dashboard');
      } else {
        // Giảng viên và sinh viên đều về HomePage
        navigate('/');
      }
      
    } catch (error) {
      console.error('Lỗi đăng nhập:', error);
      alert('Đăng nhập thất bại! Vui lòng kiểm tra lại email và mật khẩu.');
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
      color: '#1976d2',
      marginBottom: '8px',
      letterSpacing: '-0.5px',
    },
    modalSubtitle: {
      fontSize: '15px',
      fontWeight: 400,
      color: '#666666',
      lineHeight: '1.4',
    },
    formContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    fieldWrapper: {
      marginBottom: '4px',
    },
    inputLabel: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#1A1A1A',
      marginBottom: '8px',
      display: 'block',
    },
    inputField: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '20px',
      border: '1px solid #E0E0E0',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
      backgroundColor: '#F5F5F5',
      color: '#1A1A1A',
      transition: 'all 0.2s ease',
    },
    inputFieldFocus: {
      borderColor: '#1976d2',
      backgroundColor: '#FFFFFF',
      boxShadow: '0 0 0 3px rgba(25, 118, 210, 0.1)',
    },
    submitButton: {
      backgroundColor: '#1976d2',
      color: '#FFFFFF',
      padding: '12px',
      borderRadius: '20px',
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: '15px',
      marginTop: '8px',
      transition: 'all 0.2s ease',
      position: 'relative',
      minHeight: '44px',
    },
    submitButtonHover: {
      backgroundColor: '#1565c0',
      transform: 'translateY(-1px)',
    },
    submitButtonDisabled: {
      backgroundColor: '#9CA3AF',
      cursor: 'not-allowed',
    },
    switchText: {
      textAlign: 'center',
      fontSize: '13px',
      marginTop: '6px',
      color: '#666666',
    },
    switchLink: {
      color: '#1976d2',
      fontWeight: 600,
      textDecoration: 'none',
      cursor: 'pointer',
      margin: '0 4px',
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
    demoAccounts: {
      marginTop: '20px',
      padding: '16px',
      backgroundColor: '#F5F5F5',
      borderRadius: '12px',
      fontSize: '12px',
      color: '#666666',
    },
    demoTitle: {
      fontWeight: 600,
      marginBottom: '8px',
      color: '#1A1A1A',
    },
    demoAccount: {
      marginBottom: '4px',
      cursor: 'pointer',
      padding: '4px 8px',
      borderRadius: '6px',
      transition: 'background-color 0.2s',
    },
    demoAccountHover: {
      backgroundColor: '#E0E0E0',
    },
  };

  // Thêm CSS animation cho loading spinner
  const spinnerStyle = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  const handleDemoLogin = (email, password) => {
    setFormData({ email, password });
  };

  return (
    <div>
      <style>{spinnerStyle}</style>
      
      <div style={styles.modalHeader}>
        <h2 style={styles.modalTitle}>BKAP-PPX</h2>
        <p style={styles.modalSubtitle}>
          Đăng nhập vào hệ thống E-learning BKAP-PPX
        </p>
      </div>

      <form style={styles.formContainer} onSubmit={handleSubmit}>
        {/* Email Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Email</label>
          <input
            style={{
              ...styles.inputField,
              ...(formData.email && styles.inputFieldFocus)
            }}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Nhập địa chỉ email"
            required
            disabled={isLoading}
          />
        </div>

        {/* Password Field */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Mật khẩu</label>
          <input
            style={{
              ...styles.inputField,
              ...(formData.password && styles.inputFieldFocus)
            }}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            required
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
          onMouseEnter={(e) => !isLoading && (e.target.style.backgroundColor = '#1565c0')}
          onMouseLeave={(e) => !isLoading && (e.target.style.backgroundColor = '#1976d2')}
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
          <span>Bạn chưa có tài khoản? </span>
          <a 
            href="#" 
            onClick={handleSwitchToRegister}
            style={styles.switchLink}
          >
            Đăng ký ngay
          </a>
        </div>

        {/* Demo Accounts - 3 TÀI KHOẢN */}
        <div style={styles.demoAccounts}>
          <div style={styles.demoTitle}>Tài khoản demo:</div>
          <div 
            style={styles.demoAccount}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#E0E0E0'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            onClick={() => handleDemoLogin('student@bkap.com', '123456')}
          >
            👨‍🎓 Sinh viên: student@bkap.com / 123456
          </div>
          <div 
            style={styles.demoAccount}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#E0E0E0'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            onClick={() => handleDemoLogin('giangvien@bkap.com', '123456')}
          >
            👨‍🏫 Giảng viên: giangvien@bkap.com / 123456
          </div>
          <div 
            style={styles.demoAccount}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#E0E0E0'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            onClick={() => handleDemoLogin('admin@bkap.com', '123456')}
          >
            👨‍💼 Admin: admin@bkap.com / 123456
          </div>
        </div>
      </form>
    </div>
  );
}