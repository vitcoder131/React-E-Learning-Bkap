# API Integration Guide

## Frontend - Backend Data Flow

### 1. **Backend Response Format**
Các endpoint backend trả về `ApiResponse` với cấu trúc:

```json
{
  "data": {...},           // Dữ liệu chính
  "success": true,         // Trạng thái thành công
  "message": "...",        // Thông báo
  "error": null           // Lỗi (nếu có)
}
```

### 2. **Courses API**

**Endpoint:** `/api/v1/courses`

#### Get All Courses
```javascript
const response = await courseApi.getAll();
// Response: { data: [...courses], success: true, message: "...", error: null }
const courses = response.data?.data || [];
```

**Expected Course Object:**
```javascript
{
  id: 1,
  title: "Lập trình ReactJS cơ bản",
  description: "Học ReactJS từ cơ bản đến nâng cao",
  category: "Lập trình",
  price: 1200000,
  duration: "12 giờ",
  thumbnail: "url/to/image",
  students: 1250,
  rating: 4.8,
  reviews: 320,
  status: "published",    // "published" hoặc "draft"
  level: "Beginner",
  language: "Tiếng Việt",
  createdAt: "2025-01-15",
  updatedAt: "2025-11-10"
}
```

#### Get Course by ID
```javascript
const response = await courseApi.getById(courseId);
const course = response.data?.data;
```

#### Create Course
```javascript
const response = await courseApi.create(courseData);
const newCourse = response.data?.data;
```

#### Update Course
```javascript
const response = await courseApi.update(courseId, courseData);
const updatedCourse = response.data?.data;
```

#### Delete Course
```javascript
await courseApi.delete(courseId);
// Returns: { success: true, message: "Xóa khóa học thành công" }
```

### 3. **Lessons API**

**Endpoint:** `/api/v1/lessons`

#### Get All Lessons
```javascript
const response = await lessonApi.getAll();
const lessons = response.data?.data || [];
```

#### Get Lesson by ID
```javascript
const response = await lessonApi.getById(lessonId);
const lesson = response.data?.data;
```

**Expected Lesson Object:**
```javascript
{
  id: 1,
  title: "Giới thiệu về ReactJS",
  description: "Bài giảng cung cấp tổng quan về ReactJS",
  courseId: 1,
  order: 1,
  type: "video",                    // "video" hoặc "practice"
  duration: "15:30",
  thumbnail: "url/to/thumbnail",
  file_url: "url/to/video.mp4",
  content: "HTML content của bài giảng",
  status: "published",              // "published" hoặc "draft"
  views: 1180,
  completed: 892,
  likes: 234,
  comments: 45,
  rating: 4.8,
  createdAt: "2025-01-15",
  updatedAt: "2025-11-10"
}
```

#### Get Lessons by Course
```javascript
const response = await lessonApi.getByCourse(courseId);
const lessons = response.data?.data || [];
```

#### Create Lesson
```javascript
const response = await lessonApi.createLesson(lessonData);
const newLesson = response.data?.data;
```

#### Update Lesson
```javascript
const response = await lessonApi.updateLesson(lessonId, lessonData);
const updatedLesson = response.data?.data;
```

#### Upload Lesson File
```javascript
const formData = new FormData();
formData.append('file', file);
const response = await lessonApi.upload(formData);
const uploadedFile = response.data?.data;
```

#### Delete Lesson
```javascript
await lessonApi.delete(lessonId);
```

### 4. **Frontend Pages - Backend Integration**

#### InstructorCoursesPage
- **Endpoint Used:** `GET /api/v1/courses`
- **Data Flow:**
  ```javascript
  const response = await courseApi.getAll();
  const courses = response.data?.data || [];
  setCourses(courses);
  ```
- **Display:** Grid của tất cả khóa học

#### InstructorCourseDetailsPage
- **Endpoints Used:**
  - `GET /api/v1/courses/{id}` - Lấy chi tiết khóa học
  - `GET /api/v1/lessons/course/{courseId}` - Lấy danh sách bài giảng
  
- **Data Flow:**
  ```javascript
  const courseRes = await courseApi.getById(courseId);
  const course = courseRes.data?.data;
  
  const lessonsRes = await lessonApi.getByCourse(courseId);
  const lessons = lessonsRes.data?.data || [];
  ```

#### InstructorLessonPage
- **Endpoint Used:** `GET /api/v1/lessons/{id}`
- **Data Flow:**
  ```javascript
  const response = await lessonApi.getById(lessonId);
  const lesson = response.data?.data;
  setLesson(lesson);
  ```

### 5. **Error Handling**

Tất cả các API call đã có error handling:

```javascript
try {
  const response = await courseApi.getAll();
  const data = response.data?.data;
  // Process data...
} catch (error) {
  console.error("Lỗi:", error);
  console.error("Chi tiết:", {
    message: error.message,
    response: error.response?.data,
    status: error.response?.status,
    url: error.config?.url
  });
}
```

### 6. **Axios Client Configuration**

**File:** `src/api/axiosClient.js`

```javascript
const axiosClient = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  headers: { "Content-Type": "application/json" }
});
```

**Cấu hình này tự động:**
- Thêm base URL cho tất cả request
- Set Content-Type là JSON
- Có thể dễ dàng thêm interceptor cho token, auth, v.v

### 7. **Troubleshooting**

**Q: Frontend không nhận dữ liệu từ backend?**
- Kiểm tra baseURL trong `axiosClient.js`
- Kiểm tra backend đang chạy trên port 8080
- Mở DevTools > Network tab để xem request/response
- Kiểm tra console log để xem API response format

**Q: Lỗi CORS?**
- Backend cần thêm @CrossOrigin hoặc cấu hình CORS

**Q: Dữ liệu null?**
- Kiểm tra: `response.data?.data` là cách truy cập đúng
- Đảm bảo backend trả về đúng cấu trúc ApiResponse

### 8. **Next Steps**

1. ✅ Frontend đã sẵn sàng nhận dữ liệu từ backend
2. ⏳ Backend cần đảm bảo response đúng format
3. ⏳ Có thể thêm authentication/authorization
4. ⏳ Có thể thêm pagination cho danh sách khóa học
5. ⏳ Có thể thêm search/filter functionality
