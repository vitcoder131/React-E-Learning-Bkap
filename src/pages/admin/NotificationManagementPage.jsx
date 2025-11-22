import React, { useState } from "react";
import {
  Typography,
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useScrollToTop } from "../../hooks/useScrollToTop";

export default function NotificationManagementPage() {
  useScrollToTop();
  const [notifications, setNotifications] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleAddNotification = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.message.trim()) {
      alert("Vui lòng điền đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      // TODO: Gọi API để thêm thông báo
      const newNotification = {
        id: Date.now(),
        title: formData.title,
        message: formData.message,
        created_at: new Date().toLocaleString("vi-VN"),
      };
      setNotifications([newNotification, ...notifications]);
      setFormData({ title: "", message: "" });
    } catch (err) {
      console.error("Lỗi khi thêm thông báo:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6">Quản Lý Thông Báo</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
          CRUD thông báo cho người dùng
        </Typography>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2 }}>
            Thêm Thông Báo Mới
          </Typography>
          <Box component="form" onSubmit={handleAddNotification} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth
              label="Tiêu Đề"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              disabled={loading}
            />
            <TextField
              fullWidth
              label="Nội Dung"
              multiline
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              disabled={loading}
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddIcon />}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Gửi Thông Báo"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          Danh Sách Thông Báo Đã Gửi
        </Typography>
        {notifications.length === 0 ? (
          <Alert severity="info">Chưa có thông báo nào</Alert>
        ) : (
          notifications.map((notif) => (
            <Card key={notif.id} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6">{notif.title}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {notif.message}
                </Typography>
                <Typography variant="caption" sx={{ mt: 2, display: "block", color: "text.secondary" }}>
                  {notif.created_at}
                </Typography>
              </CardContent>
            </Card>
          ))
        )}
      </Box>
    </Box>
  );
}