# Lesson File API Integration Guide

## Overview
Hướng dẫn kết nối API Lesson File từ Java backend với React InstructorLessonPage.

## Backend API Endpoints

**Base URL:** `http://localhost:8080/api/v1/lesson_file`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/lesson_file` | Lấy tất cả lesson files |
| GET | `/api/v1/lesson_file/{id}` | Lấy lesson file theo ID |
| POST | `/api/v1/lesson_file` | Tạo lesson file mới |
| PUT | `/api/v1/lesson_file/{id}` | Cập nhật lesson file |
| DELETE | `/api/v1/lesson_file/{id}` | Xóa lesson file |
| POST | `/api/v1/lesson_file/upload` | Upload ZIP file với nội dung bài giảng |

## Response Format

Backend trả về response theo định dạng:

```json
{
  "data": {
    "id": 1,
    "file_path": "lessons/1/index.html",
    "file_type": "html",
    "lessons": {
      "id": 1,
      "title": "Lesson Title",
      ...
    }
  },
  "success": true,
  "message": "Thao tác thành công",
  "errors": null
}
```

## Frontend Integration

### 1. API Client (`src/api/lessonFileApi.js`)

```javascript
const lessonFileApi = {
  getAll: () => axiosClient.get("/api/v1/lesson_file"),
  getById: (id) => axiosClient.get(`/api/v1/lesson_file/${id}`),
  create: (data) => axiosClient.post("/api/v1/lesson_file", data),
  update: (id, data) => axiosClient.put(`/api/v1/lesson_file/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/v1/lesson_file/${id}`),
  uploadZip: (file, lessonId) => { /* Upload ZIP file */ },
};
```

### 2. InstructorLessonPage Integration

#### Fetch Lesson Files
```jsx
useEffect(() => {
  const fetchLessonAndFiles = async () => {
    // Fetch lesson details
    const lessonResponse = await lessonApi.getById(actualLessonId);
    
    // Fetch lesson files
    const filesResponse = await lessonFileApi.getAll();
    const lessonFiles = filesResponse.filter(f => f.lessons.id === actualLessonId);
    
    setLessonFiles(lessonFiles);
  };
}, [actualLessonId]);
```

#### Upload ZIP File
```jsx
const handleUploadZip = async (event) => {
  const file = event.target.files[0];
  const result = await lessonFileApi.uploadZip(file, actualLessonId);
  // Refresh files...
};
```

## How ZIP Upload Works

1. **User uploads ZIP file** containing:
   - `index.html` (or folder with index.html)
   - CSS files
   - JavaScript files
   - Images, etc.

2. **Backend processes**:
   - Saves ZIP to `uploads/lesson_zips/`
   - Extracts to `uploads/lessons/{lessonId}/`
   - Removes parent folder from ZIP structure
   - Saves record in DB pointing to `index.html`

3. **Frontend displays**:
   - Shows upload status
   - Provides link to view lesson content
   - Allows download of uploaded files

## File Structure

**ZIP file structure (example):**
```
my-lesson.zip
├── index.html
├── style.css
├── script.js
├── images/
│   ├── image1.jpg
│   └── image2.jpg
└── assets/
    └── data.json
```

**After extraction:**
```
uploads/lessons/1/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── image1.jpg
│   └── image2.jpg
└── assets/
    └── data.json
```

## Lesson File Data Structure

```java
public class LessonFiles {
    private Long id;
    private String file_path;      // e.g., "lessons/1/index.html"
    private String file_type;       // "html", "pdf", "video", etc.
    private Lessons lessons;        // Reference to lesson
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

## Usage Example

### Upload Lesson Content (ZIP)

```jsx
// User selects ZIP file
<input
  type="file"
  accept=".zip"
  onChange={handleUploadZip}
/>

// Handler
const handleUploadZip = async (event) => {
  const file = event.target.files[0];
  try {
    // Upload
    const result = await lessonFileApi.uploadZip(file, lessonId);
    
    // Result contains LessonFiles object
    console.log('File saved to:', result.data.file_path);
    
    // Access the content
    const contentUrl = `http://localhost:8080/uploads/${result.data.file_path}`;
    
    // Display in iframe or open in new window
    window.open(contentUrl, '_blank');
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

### View Lesson Content

```jsx
{lessonFiles.map((file) => (
  <a
    key={file.id}
    href={`http://localhost:8080/uploads/${file.file_path}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    View {file.file_type.toUpperCase()} Content
  </a>
))}
```

## Configuration

### Backend (Java Spring Boot)

Ensure controller is configured:

```java
@RestController
@RequestMapping("/api/v1/lesson_file")
public class ApiLessonFileController {
    
    @PostMapping(value = "/upload", 
                 consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public LessonFiles uploadLessonZip(
        @RequestParam("file") MultipartFile file,
        @RequestParam("lessonId") Long lessonId
    ) {
        // Process and extract ZIP
        // Save to uploads/lessons/{lessonId}/
        // Return LessonFiles object
    }
}
```

### File Storage

- ZIP files: `uploads/lesson_zips/`
- Extracted content: `uploads/lessons/{lessonId}/`
- Must be accessible from web server

## Important Notes

1. **CORS Configuration**: If React runs on different port, ensure CORS is enabled
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/lesson_file")
public class ApiLessonFileController { ... }
```

2. **File Size Limits**: Configure in `application.properties`
```properties
spring.servlet.multipart.max-file-size=500MB
spring.servlet.multipart.max-request-size=500MB
```

3. **ZIP Extraction**: Handles nested folders, strips parent folder

4. **File Paths**: Relative paths stored in DB, full URLs constructed on frontend

## Common Issues & Solutions

### Issue: 404 Not Found on ZIP
- **Cause**: File not properly uploaded to `uploads/` directory
- **Solution**: Check `uploads/` directory permissions and existence

### Issue: CORS Error
- **Cause**: Backend doesn't allow requests from frontend
- **Solution**: Add `@CrossOrigin` annotation to controller

### Issue: ZIP not extracted
- **Cause**: Invalid ZIP structure or permissions
- **Solution**: Ensure ZIP is valid and `uploads/` is writable

### Issue: Large file timeout
- **Cause**: File size too large, network timeout
- **Solution**: Increase timeout in axios config and server config

## Testing the Integration

### 1. Start backend
```bash
mvn spring-boot:run
```

### 2. Start frontend
```bash
npm start
```

### 3. Test upload
- Navigate to InstructorLessonPage
- Click "Upload Lesson Content (ZIP)"
- Select a ZIP file with `index.html`
- Check console for success message

### 4. Verify
- Check `uploads/lessons/{lessonId}/` directory
- Open lesson content in browser
- Verify CSS/JS loaded correctly

## Next Steps

1. **Add progress indicator** for large file uploads
2. **Support multiple file uploads** (not just ZIP)
3. **Add file preview** before upload
4. **Implement file management** (delete, replace files)
5. **Add storage quota** per lesson/course
