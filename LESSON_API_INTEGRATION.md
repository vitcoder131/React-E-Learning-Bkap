# Lesson API Integration Guide

## Overview
This document explains how to integrate the Java Spring Boot Lesson API with the React InstructorCourseDetailsPage.

## Backend API Endpoint

**Base URL:** `http://localhost:8080/api/v1/lesson`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/lesson` | Get all lessons |
| GET | `/api/v1/lesson/{id}` | Get lesson by ID |
| POST | `/api/v1/lesson` | Create a new lesson |
| PUT | `/api/v1/lesson/{id}` | Update lesson |
| DELETE | `/api/v1/lesson/{id}` | Delete lesson |

## Response Format

Your Java backend returns responses in this format:

```json
{
  "data": {
    "id": 1,
    "title": "Lesson Title",
    "description": "Lesson Description",
    ...
  },
  "success": true,
  "message": "Thao tác thành công",
  "errors": null
}
```

## Frontend Integration

### 1. API Client (`src/api/lessonApi.js`)

The lesson API client has been updated to use the correct endpoints:

```javascript
const lessonApi = {
  getAll: () => axiosClient.get("/api/v1/lesson"),
  getById: (id) => axiosClient.get(`/api/v1/lesson/${id}`),
  getByCourse: (courseId) => { /* filters by courseId */ },
  createLesson: (data) => axiosClient.post("/api/v1/lesson", data),
  updateLesson: (id, data) => axiosClient.put(`/api/v1/lesson/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/v1/lesson/${id}`),
};
```

### 2. InstructorCourseDetailsPage Integration

The page is already set up to:

- **Fetch lessons:** Uses `lessonApi.getAll()` or `getByCourse()` to load all lessons
- **Create lessons:** Calls `lessonApi.createLesson(data)` when adding new lessons
- **Update lessons:** Calls `lessonApi.updateLesson(id, data)` to update lesson details
- **Delete lessons:** Calls `lessonApi.delete(id)` to remove lessons

## Key Implementation Details

### Fetching Lessons in InstructorCourseDetailsPage

```jsx
useEffect(() => {
  const fetchCourseAndLessons = async () => {
    try {
      const courseResponse = await courseApi.getById(actualCourseId);
      if (courseResponse.data) {
        setCourse(courseResponse.data);
        
        // Fetch lessons for this course
        const lessonsResponse = await lessonApi.getByCourse(actualCourseId);
        let lessonsData = [];
        if (Array.isArray(lessonsResponse)) {
          lessonsData = lessonsResponse;
        } else if (lessonsResponse?.data?.data) {
          lessonsData = lessonsResponse.data.data;
        }
        
        setLessons(lessonsData);
      }
    } catch (error) {
      console.error("Error loading lessons:", error.message);
    }
  };
  
  if (actualCourseId) {
    fetchCourseAndLessons();
  }
}, [actualCourseId]);
```

### Creating a New Lesson

```jsx
<button 
  onClick={() => handleNavigate('create-lesson', course.id)}
  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl font-semibold"
>
  <Plus className="w-5 h-5" />
  Thêm bài giảng mới
</button>
```

### Deleting a Lesson

```jsx
onDelete={async (lessonId) => {
  if (window.confirm(`Bạn có chắc muốn xóa bài giảng?`)) {
    try {
      await lessonApi.delete(lessonId);
      setLessons(lessons.filter(l => l.id !== lessonId));
      alert('Đã xóa bài giảng thành công');
    } catch (error) {
      alert('Lỗi khi xóa bài giảng: ' + error.message);
    }
  }
}}
```

## Lesson Data Structure

Based on the UI requirements, your Lesson entity should have:

```java
public class Lessons {
    private Long id;
    private String title;
    private String description;
    private Integer order;           // Lesson order/sequence
    private String duration;         // e.g., "60 minutes"
    private String status;           // "published" or "draft"
    private Integer views;           // Number of views
    private Integer completed;       // Number of completions
    private String type;             // "video" or "document"
    private Long courseId;           // Reference to course
    private String videoUrl;         // If type is "video"
    private String documentUrl;      // If type is "document"
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

## Configuration

### Backend (Java Spring Boot)

Ensure your controller is properly configured:

```java
@RestController
@RequestMapping("/api/v1/lesson")
public class ApiLessonController {
    @Autowired
    private LessonService lessonsService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Lessons>>> getAllLessons() {
        return ResponseEntity.ok(
            new ApiResponse<>(lessonsService.findAll(), true, "Lấy tệp bài giảng thành công", null)
        );
    }
    
    // Other endpoints...
}
```

### Frontend (React)

**Axios Base URL:** `http://localhost:8080`

This is configured in `src/api/axiosClient.js`:

```javascript
const axiosClient = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});
```

## Important Notes

1. **Course ID Filter:** The `getByCourse(courseId)` method filters lessons by course ID. Ensure your backend either:
   - Provides a specific endpoint `/api/v1/lesson/course/{courseId}`
   - Or the lessons returned include `courseId` field for client-side filtering

2. **Response Structure:** Make sure your API returns responses in the format:
   ```json
   {
     "data": { /* lesson object or array */ },
     "success": boolean,
     "message": "status message",
     "errors": null or error details
   }
   ```

3. **Error Handling:** The frontend catches errors and displays user-friendly messages

4. **CORS:** If your React app runs on a different port (e.g., 3000) and backend on 8080, ensure CORS is properly configured

## Testing the Integration

### 1. Start the backend server
```bash
mvn spring-boot:run
```

### 2. Start the React development server
```bash
npm start
```

### 3. Open browser console (F12) to see API logs

### 4. Navigate to InstructorCourseDetailsPage to test:
- ✅ Load lessons for a course
- ✅ Create a new lesson
- ✅ Edit a lesson
- ✅ Delete a lesson

## Common Issues & Solutions

### Issue: 404 Not Found
- **Cause:** Wrong endpoint path
- **Solution:** Verify the endpoint matches exactly: `/api/v1/lesson`

### Issue: CORS Error
- **Cause:** Backend doesn't allow requests from React frontend
- **Solution:** Add CORS configuration to your Spring Boot controller:
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/lesson")
public class ApiLessonController { ... }
```

### Issue: Response parsing error
- **Cause:** Response format doesn't match expected structure
- **Solution:** Check the response format in your Java backend matches the `ApiResponse<T>` structure

## Next Steps

1. **Add a create/edit lesson page** - Create dedicated pages for lesson creation and editing
2. **File upload** - Implement lesson material upload (videos, documents)
3. **Lesson ordering** - Add drag-and-drop to reorder lessons
4. **Rich editor** - Add markdown or rich text editor for lesson descriptions
