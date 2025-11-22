# Notification API Integration Guide

## Overview
Hướng dẫn kết nối API Notification từ Java backend với React InstructorNotificationsPage.

## Backend API Endpoints

**Base URL:** `http://localhost:8080/api/v1/notification`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/notification` | Lấy tất cả thông báo |
| GET | `/api/v1/notification/{id}` | Lấy thông báo theo ID |
| POST | `/api/v1/notification` | Tạo thông báo mới |
| PUT | `/api/v1/notification/{id}` | Cập nhật thông báo |
| DELETE | `/api/v1/notification/{id}` | Xóa thông báo |

## Response Format

Backend trả về response theo định dạng:

```json
{
  "data": {
    "id": 1,
    "title": "Bình luận mới",
    "message": "Bạn có bình luận mới trên bài giảng...",
    "type": "comment",
    "is_read": false,
    "user_id": 5,
    "user_avatar": "https://...",
    "course_title": "ReactJS cơ bản",
    "lesson_title": "Giới thiệu React",
    "created_at": "2025-11-18T10:30:00",
    "rating": null,
    "count": null,
    "amount": null,
    "milestone": null,
    "related_id": 123
  },
  "success": true,
  "message": "Lấy thông báo thành công",
  "errors": null
}
```

## Frontend Integration

### 1. API Client (`src/api/notificationApi.js`)

```javascript
const notificationApi = {
  getAll: () => axiosClient.get("/api/v1/notification"),
  getById: (id) => axiosClient.get(`/api/v1/notification/${id}`),
  create: (data) => axiosClient.post("/api/v1/notification", data),
  update: (id, data) => axiosClient.put(`/api/v1/notification/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/v1/notification/{id}`),
};
```

### 2. InstructorNotificationsPage Integration

#### Fetch Notifications
```jsx
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const response = await notificationApi.getAll();
      
      // Map backend data to frontend format
      const mappedNotifications = response.data.map(notif => ({
        id: notif.id,
        type: notif.type,
        title: notif.title,
        message: notif.message,
        read: notif.is_read,
        time: notif.created_at,
        avatar: notif.user_avatar,
        color: getNotificationColor(notif.type),
      }));
      
      setNotifications(mappedNotifications);
    } catch (error) {
      console.error("Lỗi tải thông báo:", error);
    }
  };
  
  fetchNotifications();
}, []);
```

#### Mark as Read
```jsx
const markAsRead = async (id) => {
  try {
    await notificationApi.update(id, { is_read: true });
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  } catch (error) {
    console.error('Lỗi cập nhật:', error);
  }
};
```

#### Delete Notification
```jsx
const deleteNotification = async (id) => {
  try {
    await notificationApi.delete(id);
    setNotifications(notifications.filter(n => n.id !== id));
  } catch (error) {
    console.error('Lỗi xóa:', error);
  }
};
```

## Notification Types & Colors

| Type | Icon | Color | Purpose |
|------|------|-------|---------|
| `comment` | MessageSquare | blue | Bình luận bài giảng |
| `review` | Star | yellow | Đánh giá khóa học |
| `enrollment` | Users | green | Học viên đăng ký |
| `revenue` | DollarSign | emerald | Doanh thu mới |
| `milestone` | Award | purple | Thành tích cột mốc |
| `question` | AlertCircle | orange | Câu hỏi từ học viên |
| `completion` | CheckCircle | green | Hoàn thành khóa học |
| `system` | Settings | gray | Cập nhật hệ thống |
| `promotion` | Gift | pink | Chương trình khuyến mãi |
| `warning` | AlertCircle | red | Cảnh báo |

## Notification Data Structure

```java
public class Notification {
    private Long id;
    private String title;           // "Bình luận mới"
    private String message;         // "Nội dung thông báo..."
    private String type;            // "comment", "review", etc.
    private Boolean is_read;        // false = chưa đọc
    
    private Long user_id;           // User gửi thông báo
    private String user_avatar;     // Avatar của user
    private String user_name;       // Tên user
    
    private Long course_id;         // Khóa học liên quan (nullable)
    private String course_title;    // Tên khóa học
    
    private Long lesson_id;         // Bài giảng liên quan (nullable)
    private String lesson_title;    // Tên bài giảng
    
    // Optional fields tùy theo type
    private Integer rating;         // Cho type="review"
    private Integer count;          // Cho type="enrollment"
    private Double amount;          // Cho type="revenue"
    private String milestone;       // Cho type="milestone"
    
    private Long related_id;        // ID của object liên quan
    private LocalDateTime created_at;
    private LocalDateTime updated_at;
}
```

## Features Implemented

### ✅ Tính năng đã hoàn thành:

1. **Fetch Notifications**
   - Lấy tất cả thông báo từ backend
   - Mapping data từ backend format sang frontend format
   - Error handling

2. **Filter Notifications**
   - Lọc theo: All, Unread, Read, Type
   - Hiển thị count badge trên tab "Chưa đọc"

3. **Mark as Read**
   - Đánh dấu thông báo đơn lẻ
   - Đánh dấu tất cả thông báo

4. **Delete Notification**
   - Xóa thông báo từ database
   - Cập nhật UI sau khi xóa

5. **Statistics**
   - Tổng thông báo
   - Thông báo chưa đọc
   - Thông báo tương tác (comment, question)
   - Thông báo thành tích (milestone, revenue)

## Testing the Integration

### 1. Start Backend
```bash
mvn spring-boot:run
```

### 2. Start Frontend
```bash
npm start
```

### 3. Test Cases

- ✅ Load notifications on page open
- ✅ Filter by type
- ✅ Mark single notification as read
- ✅ Mark all as read
- ✅ Delete notification
- ✅ Update statistics dynamically

## Common Issues & Solutions

### Issue: No notifications showing
- **Cause:** Database is empty or no notifications created
- **Solution:** Add test data to database or use API POST to create

### Issue: Cannot mark as read
- **Cause:** Backend update endpoint not working
- **Solution:** Check backend error logs, verify `is_read` field mapping

### Issue: Delete not working
- **Cause:** Backend delete throws exception
- **Solution:** Verify notification exists before delete

### Issue: Filter not showing correct data
- **Cause:** Type field mismatch between backend and frontend
- **Solution:** Check backend notification type values match type field

## Database Queries for Testing

### Add Test Notifications
```sql
INSERT INTO notifications (title, message, type, is_read, user_id, user_avatar, course_title, lesson_title, created_at)
VALUES 
('Bình luận mới', 'Học viên A bình luận trên bài giảng', 'comment', false, 1, 'https://...', 'React cơ bản', 'Giới thiệu', NOW()),
('Đánh giá 5 sao', 'Học viên B đánh giá khóa học 5 sao', 'review', false, 2, 'https://...', 'React cơ bản', null, NOW()),
('Học viên đăng ký', '5 học viên mới đăng ký', 'enrollment', false, null, null, 'Node.js', null, NOW());
```

### Check Notifications
```sql
SELECT id, title, type, is_read, created_at FROM notifications ORDER BY created_at DESC;
```

### Mark Notification as Read
```sql
UPDATE notifications SET is_read = true WHERE id = 1;
```

## Next Steps

1. **Real-time Notifications** - Implement WebSocket untuk nhận thông báo real-time
2. **Push Notifications** - Browser push notifications
3. **Notification Preferences** - User chọn loại thông báo muốn nhận
4. **Notification History** - Archive/restore notifications
5. **Batch Operations** - Đánh dấu/xóa nhiều thông báo cùng lúc
