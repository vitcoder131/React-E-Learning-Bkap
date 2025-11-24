import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Snackbar,
  Alert,
  ListItemIcon,
  ListItemText,
  Typography,
  Chip
} from "@mui/material";

import {
  Lock,
  AccountCircle,
  VpnKey,
  ExitToApp,
  VideoLibrary,
  Dashboard,
  Notifications,
  CalendarToday
} from "@mui/icons-material";

import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/images/Aptech_Limited_Logo.svg.png";

const Navbar = ({ setShowLogin, setShowRegister }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);

  // ===== LOAD USER TỪ LOCALSTORAGE & LẮNG NGHE EVENT =====
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed);
        console.log("✅ Navbar loaded user:", parsed);
      } catch (e) {
        console.error("❌ Parse user error:", e);
      }
    }

    const handleUserLogin = (event) => {
      console.log("🔔 Navbar received userLoginSuccess:", event.detail);
      setUser(event.detail);
    };

    window.addEventListener("userLoginSuccess", handleUserLogin);
    return () => {
      window.removeEventListener("userLoginSuccess", handleUserLogin);
    };
  }, []);

  // ===== MENU CƠ BẢN =====
  const baseMenuItems = ["Trang chủ", "Giới thiệu", "Liên hệ"];
  const routeMap = {
    "Trang chủ": "/",
    "Giới thiệu": "/about",
    "Liên hệ": "/contact"
  };

  // ===== MENU TÙY THEO ROLE =====
  const getRoleSpecificMenu = () => {
    if (!user || !user.role) return [];

    const role = String(user.role).toUpperCase(); // "ADMIN" / "INSTRUCTOR"

    if (role === "INSTRUCTOR") {
      return [
        { label: "Slide", path: "/instructor/courses", icon: <VideoLibrary /> },
        { label: "Lịch dạy", path: "/instructor/schedule", icon: <CalendarToday /> },
        { label: "Thông báo", path: "/instructor/notifications", icon: <Notifications /> }
      ];
    }

    if (role === "ADMIN") {
      return [{ label: "Quản lý", path: "/admin/dashboard", icon: <Dashboard /> }];
    }

    return [];
  };

  const roleMenu = getRoleSpecificMenu();

  // ===== AVATAR MENU =====
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);
  const handleAvatarClick = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  // ===== ĐỔI MẬT KHẨU (chỉ UI) =====
  const [snack, setSnack] = useState({ open: false, msg: "", type: "info" });

  const handleChangePassword = () => {
    handleCloseMenu();
    setSnack({
      open: true,
      msg: "Tính năng đổi mật khẩu đang được phát triển.",
      type: "info"
    });
  };

  // ===== LOGOUT =====
  const handleLogout = () => {
    handleCloseMenu();
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("isAuthenticated");
    setSnack({ open: true, msg: "🚪 Đã đăng xuất!", type: "info" });
    navigate("/");
  };

  const currentPath = location.pathname;

  // Lấy text hiển thị role
  const getRoleLabel = () => {
    const role = String(user?.role || "").toUpperCase();
    if (role === "ADMIN") return "Quản trị viên";
    if (role === "INSTRUCTOR") return "Giảng viên";
    return "Người dùng";
  };

  const isAdmin = String(user?.role || "").toUpperCase() === "ADMIN";

  return (
    <>
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{ borderBottom: "1px solid #eee", bgcolor: "#fff", py: 1.5 }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            {/* LOGO */}
            <Box onClick={() => navigate("/")} sx={{ cursor: "pointer" }}>
              <img src={logo} alt="Logo" style={{ width: 200, height: 60 }} />
            </Box>

            {/* MENU CHÍNH + MENU ROLE */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {/* MENU CƠ BẢN */}
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  backgroundColor: "#f9f9f9",
                  px: 2,
                  py: 0.7,
                  borderRadius: "24px"
                }}
              >
                {baseMenuItems.map((item) => (
                  <Button
                    key={item}
                    onClick={() => navigate(routeMap[item])}
                    sx={{
                      color: currentPath === routeMap[item] ? "#5E17EB" : "#111",
                      fontWeight: currentPath === routeMap[item] ? 700 : 500
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Box>

              {/* MENU THEO ROLE */}
              {roleMenu.length > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    gap: 1,
                    backgroundColor: "#e3f2fd",
                    px: 2,
                    py: 0.7,
                    borderRadius: "24px"
                  }}
                >
                  {roleMenu.map((menuItem) => (
                    <Button
                      key={menuItem.path}
                      startIcon={menuItem.icon}
                      onClick={() => navigate(menuItem.path)}
                      sx={{
                        color:
                          currentPath === menuItem.path ? "#1976d2" : "#1565c0",
                        fontWeight: currentPath === menuItem.path ? 700 : 600
                      }}
                    >
                      {menuItem.label}
                    </Button>
                  ))}
                </Box>
              )}
            </Box>

            {/* LOGIN / USER */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {!user ? (
                <>
                  <Button onClick={() => setShowLogin(true)}>Đăng nhập</Button>
                  <Button variant="contained" onClick={() => setShowRegister(true)}>
                    Đăng ký
                  </Button>
                </>
              ) : (
                <>
                  {/* CHIP ROLE */}
                  <Chip
                    label={getRoleLabel()}
                    size="small"
                    color={isAdmin ? "secondary" : "primary"}
                    variant="outlined"
                  />

                  {/* AVATAR */}
                  <IconButton onClick={handleAvatarClick}>
                    <Avatar
                      sx={{
                        bgcolor: isAdmin ? "#f44336" : "#1976d2",
                        width: 40,
                        height: 40
                      }}
                    >
                      {user.username?.charAt(0)?.toUpperCase()}
                    </Avatar>
                  </IconButton>

                  {/* DROPDOWN MENU */}
                  <Menu
                    anchorEl={anchorEl}
                    open={openMenu}
                    onClose={handleCloseMenu}
                  >
                    <Box
                      sx={{
                        px: 2,
                        py: 2,
                        background: isAdmin ? "#f44336" : "#1976d2",
                        color: "#fff",
                        minWidth: 220
                      }}
                    >
                      <Typography>Xin chào,</Typography>
                      <Typography fontWeight={700}>{user.username}</Typography>
                      <Typography fontSize={12}>{getRoleLabel()}</Typography>
                    </Box>

                    <Divider />

                    <MenuItem onClick={() => navigate("/profile")}>
                      <ListItemIcon>
                        <AccountCircle />
                      </ListItemIcon>
                      <ListItemText primary="Thông tin cá nhân" />
                    </MenuItem>

                    <MenuItem onClick={handleChangePassword}>
                      <ListItemIcon>
                        <VpnKey />
                      </ListItemIcon>
                      <ListItemText primary="Đổi mật khẩu" />
                    </MenuItem>

                    <Divider />

                    <MenuItem onClick={handleLogout}>
                      <ListItemIcon>
                        <ExitToApp />
                      </ListItemIcon>
                      <ListItemText primary="Đăng xuất" />
                    </MenuItem>
                  </Menu>
                </>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* SNACKBAR */}
      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={() => setSnack({ ...snack, open: false })}
      >
        <Alert severity={snack.type}>{snack.msg}</Alert>
      </Snackbar>
    </>
  );
};

export default Navbar;
