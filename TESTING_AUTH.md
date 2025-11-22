# Testing RegisterPage and LoginPage

## Steps to Test:

### 1. **Register a new account**
   - Click "Đăng ký ngay" (Register) button
   - Fill in:
     - **Họ và tên**: Test User
     - **Email**: testuser@gmail.com
     - **Mật khẩu**: 123456
     - **Xác nhận mật khẩu**: 123456
   - Click "Đăng ký" button
   - Check console for errors if any

### 2. **If registration fails:**
   - Check browser console (F12 > Console tab) for error details
   - Check backend console for error logs
   - Common errors:
     - "Username already exists!" → Username từ email đã được sử dụng
     - Network error → Backend không hoạt động hoặc CORS issue

### 3. **If registration succeeds:**
   - You'll see "Đăng ký thành công!" alert
   - Form will automatically switch to Login
   - Proceed to step 4

### 4. **Login with registered account**
   - Fill in:
     - **Email**: testuser@gmail.com
     - **Mật khẩu**: 123456
   - Click "Đăng nhập" button
   - Check console for detailed logs

### 5. **Expected Results:**
   
   **On Success:**
   - ✅ Token saved in localStorage
   - ✅ Redirected to home page
   - ✅ User info displayed in navbar
   
   **On Error:**
   - ❌ Error message shown in alert
   - ❌ Console logs show request/response details
   - ❌ Check backend logs for authentication errors

## Debugging Tips:

**Check Console Logs:**
```
🔐 Starting login with username: testuser
🔐 Login attempt with: { username: 'testuser', password: '***' }
Request: POST http://localhost:8080/api/auth/login
```

**Backend Logs Should Show:**
```
🔐 Login attempt - username: testuser
✅ Authentication successful
OR
❌ Authentication failed: [error message]
```

**If you see 403 Forbidden:**
- Password might not match backend's hash
- Try registering new account again
- Or check backend password encoding

## Files Modified:
- `src/api/authApi.js` - Auth API calls
- `src/pages/LoginPage.jsx` - Login form
- `src/pages/RegisterPage.jsx` - Register form
