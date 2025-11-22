import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./styles/theme";

// ===== Components =====
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

// ===== Common pages =====
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import LessonPage from "./pages/LessonPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";



// ===== Instructor pages =====
import InstructorCoursesPage from "./pages/instructor/InstructorCoursesPage";
import InstructorCourseDetailsPage from "./pages/instructor/InstructorCourseDetailsPage";
import InstructorLessonPage from "./pages/instructor/InstructorLessonPage";
import InstructorNotificationsPage from "./pages/instructor/InstructorNotificationsPage";
import InstructorTeachingSchedulePage from "./pages/instructor/InstructorTeachingschedulePage";

// ===== Student pages =====
import StudentCoursesPage from "./pages/CoursesPage";
import StudentCourseDetailsPage from "./pages/LessonPage";

// ===== Admin pages =====
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // 🔥 Clear localStorage mỗi lần load app
  useEffect(() => {
    localStorage.clear();
    console.log('🔄 Reset authentication state on app start');
  }, []);

  const switchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const switchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* ===== Layout chính có Navbar và Outlet ===== */}
          <Route
            path="/"
            element={
              <Layout
                setShowLogin={setShowLogin}
                setShowRegister={setShowRegister}
              />
            }
          >
            {/* ===== Trang chính ===== */}
            <Route
              index
              element={
                <HomePage
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                />
              }
            />

            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/:id" element={<LessonPage />} />

            {/* ===== Giới thiệu & Liên hệ ===== */}
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />

            {/* ===== Trang người dùng ===== */}
            <Route path="profile" element={<ProfilePage />} />
            <Route path="change-password" element={<ChangePasswordPage />} />

            {/* ===== Trang lỗi ===== */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ===== Instructor Routes (NGOÀI Layout) ===== */}
          <Route
            path="/instructor/courses"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorCoursesPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/course/:id"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorCourseDetailsPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/course/create"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorCoursesPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/course/:id/edit"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorCourseDetailsPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/lesson/:id"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorLessonPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/lesson/:id/edit"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorLessonPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/notifications"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorNotificationsPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor/schedule"
            element={
              <ProtectedRoute allowedRoles={["instructor", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <InstructorTeachingSchedulePage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ===== Student Routes (NGOÀI Layout) ===== */}
          <Route
            path="/student/courses"
            element={
              <ProtectedRoute allowedRoles={["student", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <StudentCoursesPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/courses/:id"
            element={
              <ProtectedRoute allowedRoles={["student", "admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <StudentCourseDetailsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ===== Admin Routes (NGOÀI Layout) ===== */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Layout
                  setShowLogin={setShowLogin}
                  setShowRegister={setShowRegister}
                >
                  <AdminDashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* ===== Modal Login/Register ===== */}
        {showLogin && (
          <div style={overlayStyle} onClick={() => setShowLogin(false)}>
            <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShowLogin(false)} style={closeButtonStyle}>
                ×
              </button>
              <LoginPage
                onClose={() => setShowLogin(false)}
                switchToRegister={switchToRegister}
              />
            </div>
          </div>
        )}

        {showRegister && (
          <div style={overlayStyle} onClick={() => setShowRegister(false)}>
            <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowRegister(false)}
                style={closeButtonStyle}
              >
                ×
              </button>
              <RegisterPage
                onClose={() => setShowRegister(false)}
                switchToLogin={switchToLogin}
              />
            </div>
          </div>
        )}
      </Router>
    </ThemeProvider>
  );
}

/* ===== CSS nội tuyến cho modal login/register ===== */
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "transparent",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const modalStyle = {
  backgroundColor: "#FFFEF5",
  borderRadius: "32px",
  padding: "32px 28px",
  width: "100%",
  maxWidth: "360px",
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.15)",
  position: "relative",
};

const closeButtonStyle = {
  position: "absolute",
  top: "20px",
  right: "20px",
  background: "none",
  border: "none",
  fontSize: "24px",
  color: "#6B7280",
  cursor: "pointer",
  padding: "4px",
  width: "32px",
  height: "32px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s",
};

export default App;
