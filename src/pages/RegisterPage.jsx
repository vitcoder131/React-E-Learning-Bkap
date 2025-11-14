import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage({ onClose, switchToLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      alert('Mật khẩu không khớp!');
      return;
    }

    console.log('Đăng ký:', formData);
    
    // TODO: Gọi API đăng ký ở đây
    // const response = await registerApi(formData);
    
    // Giả lập đăng ký thành công
    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    
    // Chuyển sang màn hình đăng nhập
    if (switchToLogin) {
      switchToLogin();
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
      color: '#000000',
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
      color: '#000000',
      marginBottom: '8px',
      display: 'block',
    },
    inputField: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '20px',
      border: '1px solid #E5E7EB',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
      backgroundColor: '#F9F9F9',
      color: '#000000',
      transition: 'border-color 0.2s',
    },
    submitButton: {
      backgroundColor: '#60A5FA',
      color: '#FFFFFF',
      padding: '12px',
      borderRadius: '20px',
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
      color: '#F59E0B',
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
            required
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
            required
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
            required
            minLength={6}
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
            required
            minLength={6}
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          style={styles.submitButton}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#3B82F6'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#60A5FA'}
        >
          Đăng ký
        </button>

        {/* Switch to Login */}
        <div style={styles.switchText}>
          <span style={{ color: '#000000' }}>Bạn đã có tài khoản? </span>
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