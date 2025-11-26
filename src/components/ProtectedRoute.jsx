import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";

const getCurrentUserRole = () => {
  const user = localStorage.getItem("user");
  if (!user) return null;

  try {
    const userData = JSON.parse(user);

    // role lưu trong localStorage
    let role = userData.role;

    if (!role) return null;

    // chuẩn hóa role về INSTRUCTOR | ADMIN | STUDENT
    role = role.toString().toUpperCase();

    if (role === "ROLE_ADMIN") role = "ADMIN";
    if (role === "ROLE_INSTRUCTOR" || role === "TEACHER") role = "INSTRUCTOR";
    if (role === "ROLE_STUDENT") role = "STUDENT";

    return role; // Ví dụ: "INSTRUCTOR"
  } catch (e) {
    console.error("JSON parse error:", e);
    return null;
  }
};

export default function ProtectedRoute({ allowedRoles, children }) {
  const token = localStorage.getItem("token");

  // 1. Kiểm tra đăng nhập
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // 2. Kiểm tra quyền
  const role = getCurrentUserRole();
  console.log("🔐 Checking access: current =", role, "| allowed =", allowedRoles);

  if (!role || (allowedRoles && !allowedRoles.includes(role))) {
    console.warn("❌ Không đủ quyền:", role);
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
}
