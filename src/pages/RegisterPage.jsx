import React, { useState } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
import authApi from '../api/authApi';

export default function RegisterPage({ onClose, switchToLogin }) {
  useScrollToTop();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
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
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu không khớp!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        username: formData.username,     // ⭐ USERNAME DO NGƯỜI DÙNG NHẬP
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      };

      console.log('📤 Sending Register Payload:', {
        ...payload,
        password: '***'
      });

      const response = await authApi.register(payload);

      console.log('✅ Register response:', response);

      alert('Đăng ký thành công! Vui lòng đăng nhập.');

      // Reset form
      setFormData({
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
      });

      if (switchToLogin) switchToLogin();

    } catch (error) {
      console.error('❌ Register error:', error);

      let errorMessage = 'Đăng ký thất bại!';

      if (error.response?.status === 400) {
        errorMessage = error.response.data || 'Tên đăng nhập đã tồn tại!';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const styles = {
    modalHeader: {
      textAlign: 'center',
      marginBottom: '28px'
    },
    modalTitle: {
      fontSize: '32px',
      fontWeight: 700,
      color: '#000000',
      marginBottom: '8px'
    },
    modalSubtitle: {
      fontSize: '15px',
      fontWeight: 400,
      color: '#666666'
    },
    formContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    fieldWrapper: {
      marginBottom: '4px'
    },
    inputLabel: {
      fontSize: '14px',
      fontWeight: 500,
      marginBottom: '8px'
    },
    inputField: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid #D1D5DB',
      fontSize: '14px'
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
      marginTop: '8px'
    },
    switchText: {
      textAlign: 'center',
      fontSize: '13px'
    },
    switchLink: {
      color: '#2563EB',
      fontWeight: 600,
      cursor: 'pointer'
    }
  };

  return (
    <div>
      <div style={styles.modalHeader}>
        <h2 style={styles.modalTitle}>BKAP-PPX</h2>
        <p style={styles.modalSubtitle}>Tạo tài khoản BKAP-PPX</p>
      </div>

      <form style={styles.formContainer} onSubmit={handleSubmit}>
        
        {/* Hiển thị lỗi */}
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

        {/* Username */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Tên đăng nhập</label>
          <input
            style={styles.inputField}
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Nhập tên đăng nhập"
            disabled={isLoading}
          />
        </div>

        {/* Email */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Email</label>
          <input
            style={styles.inputField}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Nhập email"
            disabled={isLoading}
          />
        </div>

        {/* Phone */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Số điện thoại</label>
          <input
            style={styles.inputField}
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Nhập số điện thoại"
            disabled={isLoading}
          />
        </div>

        {/* Password */}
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

        {/* Confirm password */}
        <div style={styles.fieldWrapper}>
          <label style={styles.inputLabel}>Xác nhận mật khẩu</label>
          <input
            style={styles.inputField}
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Nhập lại mật khẩu"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          style={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? 'Đang đăng ký...' : 'Đăng ký'}
        </button>

        <div style={styles.switchText}>
          <span style={{ color: '#666' }}>Bạn đã có tài khoản? </span>
          <span
            style={styles.switchLink}
            onClick={switchToLogin}
          >
            Đăng nhập
          </span>
        </div>

      </form>
    </div>
  );
}
