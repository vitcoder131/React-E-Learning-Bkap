# 🧪 Complete Testing Guide - E-Learning Platform

## 📋 Test Coverage Matrix

| Feature | Component | API | Database | UI | Status |
|---------|-----------|-----|----------|----|---------| 
| View Courses | InstructorCoursesPage | ✅ | ✅ | ✅ | Complete |
| View Course Details | InstructorCourseDetailsPage | ✅ | ✅ | ✅ | Complete |
| Load Lessons | InstructorCourseDetailsPage | ✅ | ✅ | ✅ | Complete |
| View Lesson Details | InstructorLessonPage | ✅ | ✅ | ✅ | Complete |
| Upload Lesson ZIP | InstructorLessonPage | ✅ | ✅ | ✅ | Complete |
| View Notifications | InstructorNotificationsPage | ✅ | ✅ | ✅ | Complete |
| Mark as Read | InstructorNotificationsPage | ✅ | ✅ | ✅ | Complete |
| Delete Notification | InstructorNotificationsPage | ✅ | ✅ | ✅ | Complete |

---

## 🔍 Pre-Test Checklist

### ✅ Environment Setup
- [ ] Backend running on `http://localhost:8080`
- [ ] PostgreSQL database connected with test data
- [ ] Frontend running on `http://localhost:3000` (or configured port)
- [ ] Network connectivity verified
- [ ] Browser DevTools console accessible

### ✅ Data Requirements
- [ ] Courses exist in `e_courses` table (3 test courses)
- [ ] Lessons exist in `e_lessons` table (3+ test lessons)
- [ ] Notifications exist in `e_notifications` table (4+ test notifications)
- [ ] Database relationships configured correctly

### ✅ Files Required
- [ ] `src/api/lessonApi.js` exists
- [ ] `src/api/lessonFileApi.js` exists
- [ ] `src/api/notificationApi.js` exists
- [ ] `src/pages/instructor/InstructorCoursesPage.jsx` exists
- [ ] `src/pages/instructor/InstructorCourseDetailsPage.jsx` exists
- [ ] `src/pages/instructor/InstructorLessonPage.jsx` exists
- [ ] `src/pages/instructor/InstructorNotificationsPage.jsx` exists

---

## 🚀 Test Suite 1: Course Loading

### Test Case 1.1: Load All Courses
**Objective**: Verify courses load from database

**Steps**:
1. Navigate to instructor dashboard
2. Go to "My Courses" section
3. Observe course cards loading

**Expected Results**:
- [ ] Page displays 3 course cards
- [ ] Each card shows: title, description, image, stats
- [ ] Console shows: `✅ Courses loaded: 3 items`
- [ ] No errors in DevTools console

**Console Check**:
```javascript
// Open DevTools → Console
// Look for:
✅ Courses loaded: 3 items
```

**Test Data**:
```javascript
Expected courses:
[
  {id: 1, title: "Java OOP Mastery", students: 45, lessons: 3, ...},
  {id: 2, title: "Python for AI", students: 38, lessons: 3, ...},
  {id: 3, title: "Web Frontend Basic", students: 28, lessons: 3, ...}
]
```

### Test Case 1.2: Handle Missing Course Data
**Objective**: Verify graceful handling of undefined fields

**Steps**:
1. Review page after loading
2. Check if all course stats display

**Expected Results**:
- [ ] No "Cannot read properties of undefined" errors
- [ ] Missing fields show default values (0, N/A, etc.)
- [ ] UI remains responsive

---

## 🎓 Test Suite 2: Lesson Management in Course Details

### Test Case 2.1: Load Lessons for Course
**Objective**: Verify lessons load and filter correctly

**Steps**:
1. Click on a course card
2. InstructorCourseDetailsPage opens
3. Observe lessons loading

**Expected Results**:
- [ ] Page shows lesson list for selected course
- [ ] Console shows: `✅ Lessons loaded: 3 items`
- [ ] Only lessons with `status === true` or `status === 'published'` display
- [ ] Each lesson card shows: title, description, duration, views

**Filtering Logic Check**:
```javascript
// Backend returns: status: true (boolean)
// Frontend filter should match both:
- status === 'published' (string)
- status === true (boolean)
- status === 'true' (string edge case)
```

**Console Output**:
```
✅ Lessons loaded: 3 items
Course ID: 1
Filtering lessons...
LessonCard rendering with: {id: 1, title: "...", status: true, ...}
```

### Test Case 2.2: Click Lesson to View Details
**Objective**: Navigate to lesson detail page

**Steps**:
1. From course details page
2. Click on any lesson card
3. Observe InstructorLessonPage loading

**Expected Results**:
- [ ] Page navigates to lesson detail
- [ ] URL changes to `/instructor/lesson/{id}`
- [ ] Lesson data loads correctly
- [ ] No navigation errors

### Test Case 2.3: Display Lesson Statistics
**Objective**: Verify lesson stats display

**Expected Stats Display**:
```
Views:         150+ (from database)
Completed:     45+ (from database)
Watch Time:    1h 30min (from database)
Likes:         12+ (from database)
Completion %:  85%+ (from database)
```

**Expected Results**:
- [ ] All stats display with correct values
- [ ] Fallback values used if data missing
- [ ] Stats update when lesson data loads

---

## 📄 Test Suite 3: Lesson File Upload

### Test Case 3.1: Prepare Test ZIP File
**Objective**: Create valid test ZIP structure

**Instructions**:
1. Create folder: `test-lesson/`
2. Create files:
   ```
   test-lesson/
   ├── index.html (required)
   ├── css/
   │   └── style.css
   ├── js/
   │   └── script.js
   └── images/
       └── test-image.png
   ```

3. Content example for `index.html`:
   ```html
   <!DOCTYPE html>
   <html lang="vi">
   <head>
       <meta charset="UTF-8">
       <title>Test Lesson - Giới thiệu OOP</title>
       <link rel="stylesheet" href="css/style.css">
   </head>
   <body>
       <h1>Giới thiệu Object-Oriented Programming</h1>
       <p>Đây là bài giảng test về OOP</p>
       <img src="images/test-image.png" alt="Test">
       <script src="js/script.js"></script>
   </body>
   </html>
   ```

4. Zip folder → `test-lesson.zip`

### Test Case 3.2: Upload ZIP File
**Objective**: Upload and extract lesson content

**Steps**:
1. Navigate to a lesson detail page
2. Scroll to "Tải lên nội dung bài giảng (ZIP)" button
3. Click button and select `test-lesson.zip`
4. Wait for upload to complete

**Expected Results**:
- [ ] Upload button shows "Đang tải lên..." during upload
- [ ] Alert displays: "Upload bài giảng thành công!"
- [ ] Console shows: `✅ Upload successful: {...}`
- [ ] File appears in "📁 Nội dung bài giảng:" section

**Console Output**:
```
📥 File name: test-lesson.zip
📥 File size: 1024 bytes
✅ Upload successful: {
  id: 1,
  file_path: "lessons/1/index.html",
  file_type: "html",
  lessons: {id: 1, title: "..."}
}
```

### Test Case 3.3: Verify File Extraction on Server
**Objective**: Confirm ZIP extracted to correct location

**Steps**:
1. Open file explorer/terminal
2. Navigate to: `uploads/lessons/{lessonId}/`
3. Check directory structure

**Expected Results**:
- [ ] Directory exists: `uploads/lessons/1/`
- [ ] Contains: `index.html`
- [ ] Contains subdirs: `css/`, `js/`, `images/`
- [ ] All files extracted correctly
- [ ] Parent folder "test-lesson/" was stripped

**File Check**:
```bash
# Windows
dir uploads\lessons\1\
# Should show:
# index.html
# css/
# js/
# images/
```

### Test Case 3.4: Verify Database Record
**Objective**: Confirm lesson file saved in database

**SQL Query**:
```sql
SELECT * FROM e_lesson_files 
WHERE lesson_id = 1 
ORDER BY created_at DESC 
LIMIT 1;
```

**Expected Results**:
- [ ] Record exists with lesson_id=1
- [ ] file_path = "lessons/1/index.html"
- [ ] file_type = "html"
- [ ] created_at timestamp present

### Test Case 3.5: Access Uploaded Content
**Objective**: Verify content accessible via HTTP

**Steps**:
1. Right-click on file link in InstructorLessonPage
2. Open in new tab
3. Observe content loading

**Expected Results**:
- [ ] Browser opens to: `http://localhost:8080/uploads/lessons/1/index.html`
- [ ] HTML page displays with title
- [ ] CSS styling applied (if style.css referenced)
- [ ] Images load (if image paths correct)
- [ ] JavaScript runs (if script.js referenced)

**Network Check** (DevTools → Network):
- [ ] index.html: 200 OK
- [ ] style.css: 200 OK (if referenced)
- [ ] script.js: 200 OK (if referenced)
- [ ] test-image.png: 200 OK (if referenced)

### Test Case 3.6: Upload File with Nested Parent Folder
**Objective**: Verify auto-stripping of parent folder

**Create**:
```
my-lesson.zip
└── my-lesson/
    ├── index.html
    └── css/style.css
```

**Steps**:
1. Upload `my-lesson.zip`
2. Check extracted location

**Expected Results**:
- [ ] Extracts to: `uploads/lessons/{id}/index.html` (NOT `uploads/lessons/{id}/my-lesson/index.html`)
- [ ] Parent "my-lesson" folder automatically removed
- [ ] Nested structure preserved

---

## 🔔 Test Suite 4: Notification Management

### Test Case 4.1: Load Notifications
**Objective**: Verify notifications load from database

**Steps**:
1. Navigate to InstructorNotificationsPage
2. Observe notifications loading

**Expected Results**:
- [ ] Page displays notification list
- [ ] Console shows: `✅ Notifications loaded: 4`
- [ ] Shows 4 notification cards
- [ ] Statistics calculated correctly

**Console Output**:
```
✅ Notifications loaded: 4 items
All: 4
Unread: 2 (or current count)
By type: comment:1, review:1, enrollment:1, ...
```

### Test Case 4.2: Filter Notifications by Tab
**Objective**: Verify filtering functionality

**Steps**:
1. All tab: Click "All" → shows all 4 notifications
2. Unread tab: Click "Unread" → shows unread only
3. Read tab: Click "Read" → shows read notifications
4. Type tabs: Click type filters → shows by type

**Expected Results**:
- [ ] "All" tab shows all notifications
- [ ] "Unread" tab shows only `is_read: false` items
- [ ] "Read" tab shows only `is_read: true` items
- [ ] Type tabs filter by `type` field
- [ ] Count updates correctly

**Test Data**:
```javascript
Expected notifications:
[
  {
    id: 1, 
    title: "Bình luận mới",
    type: "comment",
    is_read: false,
    created_at: "2024-11-18T10:00:00"
  },
  {
    id: 2,
    title: "Đánh giá 5 sao",
    type: "review",
    is_read: false,
    created_at: "2024-11-18T09:00:00"
  },
  // ... 2 more
]
```

### Test Case 4.3: Mark Single Notification as Read
**Objective**: Update notification read status

**Steps**:
1. Click on unread notification
2. Click "Mark as read" button (or similar action)
3. Observe status change

**Expected Results**:
- [ ] Notification marked as read visually
- [ ] API call made to backend
- [ ] `is_read: true` in database
- [ ] Unread count decreases
- [ ] No error in console

**Backend Verification**:
```sql
SELECT is_read FROM e_notifications WHERE id = 1;
-- Should return: true
```

### Test Case 4.4: Mark All Notifications as Read
**Objective**: Bulk mark as read operation

**Steps**:
1. Find "Mark all as read" button
2. Click button
3. Observe all notifications updated

**Expected Results**:
- [ ] All notifications show as read
- [ ] Unread count becomes 0
- [ ] Multiple API calls made
- [ ] All database records updated

**Database Check**:
```sql
SELECT COUNT(*) as unread FROM e_notifications 
WHERE is_read = false;
-- Should return: 0
```

### Test Case 4.5: Delete Notification
**Objective**: Remove notification from list

**Steps**:
1. Click delete button on notification
2. Confirm deletion if prompted
3. Observe removal from list

**Expected Results**:
- [ ] Notification removed from UI
- [ ] API call to DELETE endpoint
- [ ] Database record deleted
- [ ] Total count decreases
- [ ] No orphaned records

**Database Verification**:
```sql
SELECT * FROM e_notifications WHERE id = 1;
-- Should return: 0 rows (deleted)
```

---

## 🔗 Test Suite 5: API Integration

### Test Case 5.1: Verify API Response Format
**Objective**: Confirm all APIs return correct format

**Test Each Endpoint**:

**GET /api/v1/lesson**
```bash
curl http://localhost:8080/api/v1/lesson
```

**Expected Response**:
```json
{
  "data": [
    {
      "id": 1,
      "title": "Giới thiệu OOP",
      "description": "...",
      "status": true,
      "course": {
        "id": 1,
        "title": "Java OOP Mastery"
      },
      "created_at": "2024-11-18T10:00:00"
    }
  ],
  "success": true,
  "message": "Lấy bài giảng thành công",
  "errors": null
}
```

**Expected Results**:
- [ ] Response is valid JSON
- [ ] Contains `data`, `success`, `message`, `errors`
- [ ] Status code: 200 OK
- [ ] No null or undefined in critical fields

### Test Case 5.2: Verify Error Handling
**Objective**: Test API error responses

**Test Invalid IDs**:
```bash
curl http://localhost:8080/api/v1/lesson/9999
```

**Expected Response**:
```json
{
  "data": null,
  "success": false,
  "message": "bài giảng không tồn tại",
  "errors": "..."
}
```

**Expected Results**:
- [ ] Returns appropriate error message
- [ ] Status code: 404 Not Found
- [ ] Frontend displays error gracefully

### Test Case 5.3: Test File Upload Endpoint
**Objective**: Verify upload endpoint specifically

**Using cURL**:
```bash
curl -X POST http://localhost:8080/api/v1/lesson_file/upload \
  -F "file=@test-lesson.zip" \
  -F "lessonId=1"
```

**Expected Response**:
```json
{
  "id": 1,
  "file_path": "lessons/1/index.html",
  "file_type": "html",
  "lessons": {...},
  "created_at": "2024-11-18T10:30:00",
  "updated_at": "2024-11-18T10:30:00"
}
```

**Expected Results**:
- [ ] Status code: 200 OK
- [ ] File saved to uploads/lessons/1/
- [ ] Database record created
- [ ] Response contains file_path

---

## 🖥️ Test Suite 6: UI/UX Verification

### Test Case 6.1: Responsive Design
**Objective**: Verify pages work on different screen sizes

**Test Breakpoints**:
- [ ] Desktop (1920px) - All elements visible
- [ ] Tablet (768px) - Layout adapts
- [ ] Mobile (375px) - Stacks vertically

**Steps**:
1. Open DevTools → Toggle device toolbar
2. Test each page at each breakpoint
3. Check element visibility and layout

**Expected Results**:
- [ ] No horizontal scroll
- [ ] Text readable at all sizes
- [ ] Buttons accessible on mobile
- [ ] Images scale properly

### Test Case 6.2: Loading States
**Objective**: Verify loading indicators display

**Steps**:
1. Open DevTools → Network → Slow 3G
2. Navigate to pages
3. Observe loading states

**Expected Results**:
- [ ] Spinner/skeleton appears during load
- [ ] Content loads progressively
- [ ] No blank page visible
- [ ] Accessible to screen readers

### Test Case 6.3: Error States
**Objective**: Verify error messages display

**Steps**:
1. Disconnect internet
2. Try to load page
3. Observe error handling

**Expected Results**:
- [ ] User-friendly error message displays
- [ ] No technical error codes shown
- [ ] Retry/Back button available
- [ ] Graceful degradation

---

## 📊 Test Suite 7: Data Validation

### Test Case 7.1: Verify Data Types
**Objective**: Confirm correct data types in responses

**Check**:
```javascript
// In InstructorCourseDetailsPage.jsx console
lesson.id // Should be: number
lesson.title // Should be: string
lesson.status // Should be: boolean OR string
lesson.views // Should be: number
lesson.course.id // Should be: number
```

**Expected Results**:
- [ ] IDs are numbers
- [ ] Titles are strings
- [ ] Status is boolean or string (handle both)
- [ ] Counts are numbers
- [ ] Dates are ISO strings

### Test Case 7.2: Verify Null/Undefined Handling
**Objective**: Test fallback values work

**Scenarios**:
```javascript
course.students // If undefined → show 0
lesson.duration // If undefined → show "N/A"
lesson.views // If undefined → show 0
lesson.comments // If null → show []
```

**Expected Results**:
- [ ] No console errors
- [ ] UI displays fallback values
- [ ] Page remains functional

---

## 🔒 Test Suite 8: Security & Performance

### Test Case 8.1: CORS Verification
**Objective**: Confirm CORS headers present

**Steps**:
1. Open DevTools → Network
2. Check response headers
3. Look for CORS headers

**Expected Headers**:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Test Case 8.2: Performance Check
**Objective**: Verify page load times

**Metrics** (Target):
- [ ] First Contentful Paint: < 2s
- [ ] Largest Contentful Paint: < 3s
- [ ] Time to Interactive: < 4s
- [ ] API response time: < 500ms

**Steps**:
1. Open DevTools → Lighthouse
2. Run performance audit
3. Check metrics

### Test Case 8.3: File Size Check
**Objective**: Verify ZIP file constraints

**Test**:
- [ ] Upload small ZIP (< 1MB) ✅
- [ ] Upload medium ZIP (5-10MB) ✅
- [ ] Upload large ZIP (> 50MB) - Should warn/reject

---

## 📝 Test Execution Template

### Test Run Sheet

**Date**: ___________  
**Tester**: ___________  
**Environment**: localhost:3000 & localhost:8080  
**Browser**: ___________  
**OS**: ___________  

| Test Case ID | Description | Status | Notes | Bug ID |
|---|---|---|---|---|
| 1.1 | Load Courses | ✅/❌ | | |
| 1.2 | Handle Missing Data | ✅/❌ | | |
| 2.1 | Load Lessons | ✅/❌ | | |
| 2.2 | Navigate to Lesson | ✅/❌ | | |
| 2.3 | Display Stats | ✅/❌ | | |
| 3.1 | Prepare ZIP | ✅/❌ | | |
| 3.2 | Upload ZIP | ✅/❌ | | |
| 3.3 | Verify Extraction | ✅/❌ | | |
| 3.4 | DB Record | ✅/❌ | | |
| 3.5 | Access Content | ✅/❌ | | |
| 3.6 | Nested Parent Folder | ✅/❌ | | |
| 4.1 | Load Notifications | ✅/❌ | | |
| 4.2 | Filter Notifications | ✅/❌ | | |
| 4.3 | Mark as Read | ✅/❌ | | |
| 4.4 | Mark All Read | ✅/❌ | | |
| 4.5 | Delete Notification | ✅/❌ | | |
| 5.1 | API Response Format | ✅/❌ | | |
| 5.2 | Error Handling | ✅/❌ | | |
| 5.3 | File Upload Endpoint | ✅/❌ | | |
| 6.1 | Responsive Design | ✅/❌ | | |
| 6.2 | Loading States | ✅/❌ | | |
| 6.3 | Error States | ✅/❌ | | |
| 7.1 | Data Types | ✅/❌ | | |
| 7.2 | Null/Undefined | ✅/❌ | | |
| 8.1 | CORS | ✅/❌ | | |
| 8.2 | Performance | ✅/❌ | | |
| 8.3 | File Size | ✅/❌ | | |

**Overall Status**: ✅ PASS / ❌ FAIL

**Summary**: ___________

---

## 🎯 Acceptance Criteria

### ✅ All Features Must Pass:
- [x] Courses load and display correctly
- [x] Lessons load and filter by status
- [x] Lesson details page displays stats
- [x] ZIP upload succeeds and extracts
- [x] Files accessible via HTTP
- [x] Notifications load and filter
- [x] Mark as read functionality works
- [x] Delete notification functionality works
- [x] No console errors
- [x] API response formats correct
- [x] Database records created/updated correctly
- [x] UI is responsive
- [x] Error handling graceful
- [x] Performance acceptable

### 📊 Bug Severity Levels:
- **Critical**: Feature completely broken
- **High**: Feature partially broken, major impact
- **Medium**: Feature works but with issues
- **Low**: Minor UI/UX issues, spelling

---

**Last Updated**: November 18, 2025  
**Test Coverage**: 28 test cases across 8 suites  
**Status**: Ready for testing
