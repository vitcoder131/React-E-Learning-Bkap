import React, { useState, useEffect } from "react";
import { 
  Typography, 
  List, 
  ListItem, 
  ListItemText, 
  Box, 
  CircularProgress, 
  Badge, 
  Paper,
  Chip,
  Avatar,
  ListItemAvatar,
  IconButton,
  Button,
  Divider,
  Alert
} from "@mui/material";
import {
  Notifications as NotificationsIcon,
  VideoLibrary,
  Assignment,
  Schedule,
  Announcement,
  CheckCircle,
  Delete,
  MarkEmailRead
} from "@mui/icons-material";

export default function InstructorNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread, read

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      // Giả lập dữ liệu thông báo
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockNotifications = [
        {
          id: 1,
          type: 'course',
          title: 'Khóa học mới được thêm vào',
          message: 'Khóa học "ReactJS Nâng Cao" đã được thêm vào thư viện',
          timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 phút trước
          isRead: false,
          icon: <VideoLibrary color="primary" />
        },
        {
          id: 2,
          type: 'assignment',
          title: 'Bài tập mới',
          message: 'Bài tập "Redux State Management" đã được giao cho lớp của bạn',
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 phút trước
          isRead: false,
          icon: <Assignment color="secondary" />
        },
        {
          id: 3,
          type: 'schedule',
          title: 'Lịch học thay đổi',
          message: 'Lịch học ngày mai đã được dời từ 14:00 sang 15:30',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 giờ trước
          isRead: true,
          icon: <Schedule color="warning" />
        },
        {
          id: 4,
          type: 'announcement',
          title: 'Thông báo hệ thống',
          message: 'Hệ thống sẽ bảo trì từ 02:00 - 04:00 ngày mai',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 ngày trước
          isRead: true,
          icon: <Announcement color="info" />
        }
      ];
      
      setNotifications(mockNotifications);
    } catch (err) {
      console.error("Lỗi khi tải thông báo:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case 'unread':
        return notifications.filter(notif => !notif.isRead);
      case 'read':
        return notifications.filter(notif => notif.isRead);
      default:
        return notifications;
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days} ngày trước`;
    if (hours > 0) return `${hours} giờ trước`;
    if (minutes > 0) return `${minutes} phút trước`;
    return 'Vừa xong';
  };

  const unreadCount = notifications.filter(notif => !notif.isRead).length;

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  const filteredNotifications = getFilteredNotifications();

  return (
    <Box sx={{ p: 3, maxWidth: 1000, margin: '0 auto' }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Badge badgeContent={unreadCount} color="error" overlap="circular">
            <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
              <NotificationsIcon sx={{ fontSize: 28 }} />
            </Avatar>
          </Badge>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Thông Báo
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Quản lý thông báo bài giảng và lịch học
            </Typography>
          </Box>
        </Box>

        {unreadCount > 0 && (
          <Button
            variant="outlined"
            startIcon={<MarkEmailRead />}
            onClick={handleMarkAllAsRead}
            sx={{ borderRadius: 3 }}
          >
            Đánh dấu tất cả đã đọc
          </Button>
        )}
      </Box>

      {/* Filter Chips */}
      <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Chip
          label="Tất cả"
          variant={filter === 'all' ? 'filled' : 'outlined'}
          color="primary"
          onClick={() => setFilter('all')}
          clickable
        />
        <Chip
          label={`Chưa đọc (${unreadCount})`}
          variant={filter === 'unread' ? 'filled' : 'outlined'}
          color="error"
          onClick={() => setFilter('unread')}
          clickable
        />
        <Chip
          label="Đã đọc"
          variant={filter === 'read' ? 'filled' : 'outlined'}
          color="success"
          onClick={() => setFilter('read')}
          clickable
        />
      </Box>

      {/* Notifications List */}
      <Paper 
        elevation={2} 
        sx={{ 
          borderRadius: 3,
          overflow: 'hidden'
        }}
      >
        {filteredNotifications.length === 0 ? (
          <Alert 
            severity="info" 
            sx={{ 
              m: 2,
              borderRadius: 2
            }}
          >
            {filter === 'unread' 
              ? 'Không có thông báo chưa đọc' 
              : 'Không có thông báo nào'
            }
          </Alert>
        ) : (
          <List sx={{ p: 0 }}>
            {filteredNotifications.map((notif, index) => (
              <React.Fragment key={notif.id}>
                <ListItem
                  sx={{
                    py: 2.5,
                    px: 3,
                    backgroundColor: notif.isRead ? 'transparent' : 'rgba(25, 118, 210, 0.04)',
                    borderLeft: notif.isRead ? 'none' : '4px solid',
                    borderLeftColor: 'primary.main',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: notif.isRead ? 'rgba(0, 0, 0, 0.02)' : 'rgba(25, 118, 210, 0.08)',
                    },
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'transparent' }}>
                      {notif.icon}
                    </Avatar>
                  </ListItemAvatar>
                  
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography 
                          variant="subtitle1" 
                          fontWeight={notif.isRead ? 500 : 600}
                          color={notif.isRead ? 'text.primary' : 'primary.main'}
                        >
                          {notif.title}
                        </Typography>
                        {!notif.isRead && (
                          <Chip 
                            label="Mới" 
                            size="small" 
                            color="error" 
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.7rem' }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {notif.message}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Typography variant="caption" color="text.secondary">
                            {getTimeAgo(notif.timestamp)}
                          </Typography>
                          <Chip 
                            label={notif.type === 'course' ? 'Khóa học' : 
                                   notif.type === 'assignment' ? 'Bài tập' :
                                   notif.type === 'schedule' ? 'Lịch học' : 'Thông báo'}
                            size="small"
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.65rem' }}
                          />
                        </Box>
                      </Box>
                    }
                    sx={{ mr: 2 }}
                  />

                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {!notif.isRead && (
                      <IconButton
                        size="small"
                        onClick={() => handleMarkAsRead(notif.id)}
                        sx={{ 
                          color: 'success.main',
                          '&:hover': { backgroundColor: 'rgba(76, 175, 80, 0.1)' }
                        }}
                      >
                        <CheckCircle fontSize="small" />
                      </IconButton>
                    )}
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(notif.id)}
                      sx={{ 
                        color: 'error.main',
                        '&:hover': { backgroundColor: 'rgba(244, 67, 54, 0.1)' }
                      }}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </ListItem>
                
                {index < filteredNotifications.length - 1 && (
                  <Divider variant="inset" component="li" />
                )}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>

      {/* Stats */}
      <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Chip 
          label={`Tổng: ${notifications.length}`} 
          variant="outlined" 
          color="primary" 
        />
        <Chip 
          label={`Chưa đọc: ${unreadCount}`} 
          variant="outlined" 
          color="error" 
        />
        <Chip 
          label={`Đã đọc: ${notifications.length - unreadCount}`} 
          variant="outlined" 
          color="success" 
        />
      </Box>
    </Box>
  );
}