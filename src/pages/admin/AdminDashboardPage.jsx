import React, { useEffect, useState } from "react";
import { Typography, Box, Tabs, Tab, CircularProgress } from "@mui/material";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import LessonManagementPage from "./LessonManagementPage";
import UserManagementPage from "./UserManagementPage";
import ActivityManagementPage from "./ActivityManagementPage";
import NotificationManagementPage from "./NotificationManagementPage";

export default function AdminDashboardPage() {
  const [tabValue, setTabValue] = useState(0);
  useScrollToTop();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Trang Quản Trị
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Quản Lý Bài Giảng" />
          <Tab label="Quản Lý Người Dùng" />
          <Tab label="Quản Lý Hoạt Động" />
          <Tab label="Thông Báo" />
        </Tabs>
      </Box>

      {tabValue === 0 && <LessonManagementPage />}
      {tabValue === 1 && <UserManagementPage />}
      {tabValue === 2 && <ActivityManagementPage />}
      {tabValue === 3 && <NotificationManagementPage />}
    </Box>
  );
}