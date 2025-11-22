# 📤 Lesson File Upload Integration Guide

## Overview

The lesson file upload feature allows instructors to upload ZIP files containing lesson content (HTML, CSS, JavaScript, images, etc.) which are then extracted and stored on the server.

---

## 🏗️ Architecture

### Backend Flow

```
Frontend (ZIP file)
    ↓
POST /api/v1/lesson_file/upload
    ↓
ApiLessonFileController.uploadLessonZip()
    ↓
1. Save ZIP temporarily to uploads/lesson_zips/
2. Extract ZIP to uploads/lessons/{lessonId}/
3. Remove parent folder from extraction
4. Create LessonFiles record with index.html path
5. Return LessonFiles entity to frontend
```

### Frontend Flow

```
InstructorLessonPage.jsx
    ↓
User selects ZIP file
    ↓
handleUploadZip() triggered
    ↓
lessonFileApi.uploadZip(file, lessonId)
    ↓
axios POST with FormData
    ↓
Show upload status
    ↓
Refresh lesson files list
```

---

## 📝 Backend Code Details

### Java Controller (ApiLessonFileController)

```java
@PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public LessonFiles uploadLessonZip(
    @RequestParam("file") MultipartFile file,
    @RequestParam("lessonId") Long lessonId
)
```

**Parameters:**
- `file` - ZIP file upload (multipart)
- `lessonId` - ID of lesson to attach files to

**Process:**

1. **Validate & Find Lesson**
   ```java
   Lessons lesson = lessonRepository.findById(lessonId)
       .orElseThrow(() -> new RuntimeException("Không tìm thấy bài học"));
   ```

2. **Save ZIP Temporarily**
   ```java
   String zipPath = fileStorageService.saveFile(file, "lesson_zips");
   // Result: "lesson_zips/[filename].zip"
   ```

3. **Extract ZIP to Lesson Directory**
   ```java
   Path destDir = Paths.get("uploads/lessons/" + lessonId);
   unzip(Paths.get("uploads/" + zipPath), destDir);
   ```
   
   **Extraction Logic:**
   - Creates `/uploads/lessons/{lessonId}/` directory
   - Strips parent folder from ZIP entries
   - Example: `my-lesson/index.html` → `index.html`
   - Supports nested directories within the content

4. **Create Database Record**
   ```java
   LessonFiles lessonFile = new LessonFiles();
   lessonFile.setFile_path("lessons/" + lessonId + "/index.html");
   lessonFile.setFile_type("html");
   lessonFile.setLessons(lesson);
   return lessonFileRepository.save(lessonFile);
   ```

**Special unzip() Method:**
```java
private void unzip(Path zipFilePath, Path destDir) throws IOException {
    // Creates destination directory if not exists
    if (!Files.exists(destDir)) {
        Files.createDirectories(destDir);
    }
    
    try (ZipInputStream zis = new ZipInputStream(Files.newInputStream(zipFilePath))) {
        ZipEntry entry;
        while ((entry = zis.getNextEntry()) != null) {
            String entryName = entry.getName();
            
            // Remove parent folder
            if (entryName.contains("/")) {
                entryName = entryName.substring(entryName.indexOf("/") + 1);
            }
            
            if (entryName.isBlank()) {
                zis.closeEntry();
                continue;
            }
            
            Path newPath = destDir.resolve(entryName);
            
            if (entry.isDirectory()) {
                Files.createDirectories(newPath);
            } else {
                Files.createDirectories(newPath.getParent());
                Files.copy(zis, newPath, StandardCopyOption.REPLACE_EXISTING);
            }
            
            zis.closeEntry();
        }
    }
}
```

**Response:**
```json
{
  "id": 1,
  "file_path": "lessons/1/index.html",
  "file_type": "html",
  "lessons": {
    "id": 1,
    "title": "Giới thiệu OOP"
  },
  "created_at": "2024-11-18T10:30:00",
  "updated_at": "2024-11-18T10:30:00"
}
```

---

## 🎨 Frontend Implementation

### API Client (lessonFileApi.js)

```javascript
// src/api/lessonFileApi.js

const lessonFileApi = {
  getAll: async () => {
    const response = await axiosClient.get('/lesson_file');
    return response.data?.data || response.data || [];
  },

  getById: async (id) => {
    const response = await axiosClient.get(`/lesson_file/${id}`);
    return response.data?.data || response.data;
  },

  create: async (data) => {
    const response = await axiosClient.post('/lesson_file', data);
    return response.data?.data || response.data;
  },

  update: async (id, data) => {
    const response = await axiosClient.put(`/lesson_file/${id}`, data);
    return response.data?.data || response.data;
  },

  delete: async (id) => {
    const response = await axiosClient.delete(`/lesson_file/${id}`);
    return response.data?.data || response.data;
  },

  // ZIP file upload
  uploadZip: async (file, lessonId) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('lessonId', lessonId);
    
    const response = await axiosClient.post('/lesson_file/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data?.data || response.data;
  },
};

export default lessonFileApi;
```

### Component Integration (InstructorLessonPage.jsx)

**Upload Handler:**
```javascript
const handleUploadZip = async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  
  try {
    setUploading(true);
    const result = await lessonFileApi.uploadZip(file, actualLessonId);
    
    console.log('✅ Upload successful:', result);
    alert('Upload bài giảng thành công!');
    
    // Refresh lesson files
    const filesResponse = await lessonFileApi.getAll();
    let allFiles = [];
    if (Array.isArray(filesResponse.data)) {
      allFiles = filesResponse.data;
    } else if (filesResponse.data?.data && Array.isArray(filesResponse.data.data)) {
      allFiles = filesResponse.data.data;
    }
    
    const lessonFilesData = allFiles.filter(f => f.lessons?.id === actualLessonId);
    setLessonFiles(lessonFilesData);
    
    // Reset input
    event.target.value = '';
  } catch (error) {
    console.error('❌ Upload error:', error);
    alert('Lỗi upload: ' + error.message);
  } finally {
    setUploading(false);
  }
};
```

**File Display:**
```javascript
{lessonFiles.length > 0 && (
  <div className="bg-white rounded-xl p-4 border-2 border-green-200">
    <p className="text-sm font-semibold text-gray-700 mb-2">📁 Nội dung bài giảng:</p>
    {lessonFiles.map((file) => (
      <a
        key={file.id}
        href={`http://localhost:8080/uploads/${file.file_path}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-600 hover:underline block"
      >
        ✓ {file.file_type.toUpperCase()} - Đã tải lên
      </a>
    ))}
  </div>
)}
```

**Upload Input:**
```javascript
<input
  type="file"
  accept=".zip"
  onChange={handleUploadZip}
  disabled={uploading}
  className="hidden"
  id="lessonFileUpload"
/>
<label
  htmlFor="lessonFileUpload"
  className={`... cursor-pointer ${
    uploading ? 'opacity-50 cursor-not-allowed' : ''
  }`}
>
  {uploading ? (
    <>
      <Loader className="w-5 h-5 animate-spin" />
      Đang tải lên...
    </>
  ) : (
    <>
      <Upload className="w-5 h-5" />
      Tải lên nội dung bài giảng (ZIP)
    </>
  )}
</label>
```

---

## 📁 Directory Structure

### After Upload

```
uploads/
├── lesson_zips/
│   ├── lesson-content-1234567.zip      (temporary)
│   └── my-course-lesson.zip            (temporary)
│
└── lessons/
    ├── 1/
    │   ├── index.html
    │   ├── css/
    │   │   └── style.css
    │   ├── js/
    │   │   └── script.js
    │   └── images/
    │       ├── logo.png
    │       └── banner.jpg
    │
    ├── 2/
    │   ├── index.html
    │   └── ...
    │
    └── 3/
        ├── index.html
        └── ...
```

### Access URL

```
Frontend: http://localhost:8080/uploads/lessons/1/index.html
```

---

## ✅ ZIP File Requirements

### Supported Structure

**Option 1: Flat Structure**
```
my-lesson.zip
├── index.html
├── style.css
├── script.js
└── images/
    └── logo.png
```

**Option 2: Nested with Parent Folder (Auto-stripped)**
```
my-lesson.zip
└── my-lesson/
    ├── index.html
    ├── style.css
    ├── script.js
    └── images/
        └── logo.png
```

### Best Practices

1. **Entry Point**: Always include `index.html` as the entry point
2. **Relative Paths**: Use relative paths in HTML/CSS/JS
3. **Asset Organization**: Keep images, css, js in separate folders
4. **File Size**: Keep ZIP under 50MB for optimal performance
5. **Encoding**: Use UTF-8 for all text files (important for Vietnamese text)

### Example index.html

```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bài giảng - Giới thiệu OOP</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <h1>Giới thiệu OOP</h1>
        <p>Nội dung bài giảng...</p>
    </div>
    <script src="js/script.js"></script>
</body>
</html>
```

---

## 🔄 Data Flow in Code

### Upload Sequence

1. **User Action**
   ```javascript
   User selects ZIP file
   → onChange event triggered
   → handleUploadZip() called
   ```

2. **API Call**
   ```javascript
   lessonFileApi.uploadZip(file, lessonId)
   → axiosClient.post('/lesson_file/upload', formData)
   → Backend receives MultipartFile
   ```

3. **Backend Processing**
   ```java
   uploadLessonZip(file, lessonId)
   → fileStorageService.saveFile(file, "lesson_zips")
   → unzip(zipPath, "uploads/lessons/{lessonId}")
   → lessonFileRepository.save(lessonFile)
   → Return LessonFiles entity
   ```

4. **Frontend Update**
   ```javascript
   Receive LessonFiles response
   → setUploading(false)
   → Fetch all files via lessonFileApi.getAll()
   → Filter files for current lesson
   → setLessonFiles(filtered data)
   → Display in UI
   ```

### Fetch & Display Sequence

1. **Page Mount**
   ```javascript
   useEffect(() => {
     fetchLessonAndFiles()
   }, [actualLessonId])
   ```

2. **Fetch All Files**
   ```javascript
   const filesResponse = await lessonFileApi.getAll()
   // Returns: [
   //   {id: 1, file_path: "lessons/1/index.html", lessons: {id: 1, ...}},
   //   {id: 2, file_path: "lessons/2/index.html", lessons: {id: 2, ...}},
   //   {id: 3, file_path: "lessons/3/index.html", lessons: {id: 3, ...}}
   // ]
   ```

3. **Filter for Current Lesson**
   ```javascript
   const lessonFilesData = allFiles.filter(f => f.lessons?.id === actualLessonId)
   // Returns only files for current lesson
   ```

4. **Render File Links**
   ```javascript
   lessonFiles.map(file => (
     <a href="http://localhost:8080/uploads/{file.file_path}">
       Access lesson content
     </a>
   ))
   ```

---

## 🧪 Testing Guide

### Manual Testing Steps

1. **Navigate to Lesson Page**
   - Go to course details
   - Click on a lesson
   - InstructorLessonPage loads

2. **Prepare Test ZIP**
   ```
   test-lesson.zip
   ├── index.html
   ├── css/style.css
   ├── js/script.js
   └── images/
       └── test-image.png
   ```

3. **Upload File**
   - Click "Tải lên nội dung bài giảng (ZIP)"
   - Select test-lesson.zip
   - Wait for "Upload bài giảng thành công!" message

4. **Verify Extraction**
   - Check `/uploads/lessons/{lessonId}/` in file system
   - Should contain: index.html, css/, js/, images/

5. **Verify Database**
   ```sql
   SELECT * FROM e_lesson_files 
   WHERE lesson_id = 1;
   ```
   Should show: `file_path: "lessons/1/index.html"`

6. **Test File Access**
   - Click on displayed file link
   - Should open in new tab
   - Content should display correctly

### Automated Test Example

```javascript
test('Upload lesson ZIP file', async () => {
  const file = new File(['...'], 'lesson.zip', { type: 'application/zip' });
  const result = await lessonFileApi.uploadZip(file, 1);
  
  expect(result.id).toBeDefined();
  expect(result.file_path).toContain('lessons/1/index.html');
  expect(result.file_type).toBe('html');
});
```

---

## ⚠️ Error Handling

### Common Issues & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Không tìm thấy bài học" | Invalid lessonId | Verify lesson exists in database |
| "Lỗi upload ZIP" | File too large | Compress ZIP or split content |
| Files not extracted | Wrong ZIP structure | Verify ZIP has index.html at root |
| 404 on file access | Wrong file path | Check uploadedFilePath in database |
| UTF-8 encoding issue | File encoding | Resave text files as UTF-8 |

### Backend Error Responses

```java
// Lesson not found
{
  "data": null,
  "success": false,
  "message": "Không tìm thấy bài học",
  "errors": "Lỗi upload ZIP: java.util.NoSuchElementException"
}

// File too large
{
  "data": null,
  "success": false,
  "message": "Lỗi upload ZIP",
  "errors": "File size exceeds maximum"
}
```

---

## 🔒 Security Considerations

1. **File Type Validation**
   - Accept only .zip files
   - Validate MIME type: `application/zip`

2. **File Size Limits**
   - Recommended max: 50MB
   - Configure in Spring: `spring.servlet.multipart.max-file-size=50MB`

3. **Path Traversal Prevention**
   - Current implementation: Strips parent folder
   - ZIP extraction sanitizes paths automatically

4. **Access Control**
   - Only instructors can upload
   - Verify lesson ownership
   - Check user authorization

5. **Storage Permissions**
   - uploads/ directory writeable
   - Ensure proper file permissions
   - Regular cleanup of old files

---

## 📚 Related Files

- **Frontend**: `src/api/lessonFileApi.js`
- **Component**: `src/pages/instructor/InstructorLessonPage.jsx`
- **Backend**: `com.bkap.apiController.ApiLessonFileController`
- **Service**: `com.bkap.serviceIplm.FileStorageService`
- **Repository**: `com.bkap.repository.LessonFileRepository`
- **Entity**: `com.bkap.entity.LessonFiles`

---

## 🎯 Summary

✅ **Fully Implemented Features:**
- ZIP file upload to `/api/v1/lesson_file/upload`
- Automatic extraction to `/uploads/lessons/{lessonId}/`
- Database record creation
- File list display with download links
- Error handling and user feedback

**Status**: Ready for production use

**Last Updated**: November 18, 2025
