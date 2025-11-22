// src/components/ProtectedRoute.jsx

import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// Hàm giả định để lấy vai trò người dùng từ localStorage
const getCurrentUserRole = () => {
  // LƯU Ý: Đây chỉ là cách đơn giản nhất. Trong thực tế, bạn nên
  // giải mã (decode) JWT token để lấy vai trò, hoặc dùng Global State.
  const user = localStorage.getItem("user"); 
  if (user) {
    try {
      const userData = JSON.parse(user);
      // Giả sử vai trò được lưu trong trường 'role'
      return userData.role ? userData.role.toLowerCase() : null; 
    } catch (e) {
      console.error("Lỗi khi phân tích JSON user data:", e);
      return null;
    }
  }
  return null;
};

// Component ProtectedRoute được sửa đổi
export default function ProtectedRoute({ allowedRoles, children }) {
  const token = localStorage.getItem("token");
  
  // 🔥 DEV MODE: Allow access to instructor pages without authentication for testing
  const isDev = process.env.NODE_ENV === 'development';
  const isInstructorPath = window.location.pathname.startsWith('/instructor');
  
  // 1. Kiểm tra trạng thái đăng nhập
  if (!token && !(isDev && isInstructorPath)) {
    // Nếu không có token và không phải dev mode instructor route, chuyển hướng đến trang Đăng nhập
    return <Navigate to="/" replace />;
  }

  // 2. Kiểm tra vai trò nếu có yêu cầu
  if (allowedRoles && allowedRoles.length > 0 && token) {
    const userRole = getCurrentUserRole();
    
    // Nếu người dùng không có vai trò hoặc vai trò không nằm trong danh sách được phép
    if (!userRole || !allowedRoles.includes(userRole)) {
      // Chuyển hướng đến trang báo lỗi (403) hoặc trang chủ
      console.warn(`Truy cập bị từ chối: Vai trò '${userRole}' không được phép.`);
      return <Navigate to="/" replace />; 
    }
  }

  // Nếu có children, render children; nếu không thì render Outlet
  return children ? children : <Outlet />; 
}