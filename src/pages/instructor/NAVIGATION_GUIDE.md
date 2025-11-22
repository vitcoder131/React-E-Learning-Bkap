# Instructor Navigation Guide

This document explains the navigation flow between instructor pages.

## Navigation Setup

### Routes Required

Add these routes to your main routing configuration (e.g., `App.js` or routing setup file):

```jsx
import InstructorCoursesPage from './pages/instructor/InstructorCoursesPage';
import InstructorCourseDetailsPage from './pages/instructor/InstructorCourseDetailsPage';

// In your router configuration:
<Route path="/instructor/courses" element={<InstructorCoursesPage />} />
<Route path="/instructor/course/:id" element={<InstructorCourseDetailsPage />} />
<Route path="/instructor/course/create" element={<CreateCoursePage />} />
<Route path="/instructor/course/:id/edit" element={<EditCoursePage />} />
```

## Navigation Flow

### InstructorCoursesPage → InstructorCourseDetailsPage

**Trigger**: When user clicks "Xem" (View) button or course title on a course card

**Code Path**:
```jsx
// In InstructorCoursesPage.jsx
onView={() => handleNavigate('detail', course.id)}

// This calls:
const handleNavigate = (path, courseId = null) => {
  if (path === 'detail' && courseId) {
    navigate(`/instructor/course/${courseId}`);
  }
  // ...
};
```

**Destination**: `/instructor/course/:id`

**Result**: InstructorCourseDetailsPage loads with course details and lessons

### InstructorCourseDetailsPage → InstructorCoursesPage

**Trigger**: When user clicks "Quay lại danh sách khóa học" (Back to courses list) button

**Code Path**:
```jsx
// In InstructorCourseDetailsPage.jsx
const handleNavigate = (path, id = null) => {
  if (path === 'courses') {
    navigate('/instructor/courses');
  }
  // ...
};
```

**Destination**: `/instructor/courses`

## Available Navigation Actions

### InstructorCoursesPage

| Action | Navigation | Route |
|--------|-----------|-------|
| View Course Details | `handleNavigate('detail', courseId)` | `/instructor/course/:id` |
| Create New Course | `handleNavigate('create')` | `/instructor/course/create` |
| Edit Course | `handleNavigate('edit', courseId)` | `/instructor/course/:id/edit` |
| Delete Course | Removes from list (local state) | - |

### InstructorCourseDetailsPage

| Action | Navigation | Route |
|--------|-----------|-------|
| Back to Courses | `handleNavigate('courses')` | `/instructor/courses` |
| Edit Course | `handleNavigate('edit', courseId)` | `/instructor/course/:id/edit` |
| Create Lesson | `handleNavigate('create-lesson', courseId)` | `/instructor/course/:id/lesson/create` |
| View Lesson | `handleNavigate('lesson', lessonId)` | `/instructor/lesson/:id` |
| Edit Lesson | `handleNavigate('edit-lesson', lessonId)` | `/instructor/lesson/:id/edit` |
| Delete Lesson | Removes from list (local state) | - |

## How Course ID is Passed

### Method 1: URL Parameters (Recommended)
```jsx
// In InstructorCourseDetailsPage.jsx
const { id } = useParams(); // Extracts from URL: /instructor/course/:id
const actualCourseId = id || courseId; // Falls back to prop if no URL param
```

### Method 2: Component Props (Fallback)
```jsx
// If passed as prop:
<InstructorCourseDetailsPage courseId={123} />

// Component receives:
export default function InstructorCourseDetailsPage({ courseId, onNavigate }) {
  // Can use courseId directly
}
```

## Usage Example

### Complete Router Setup

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import InstructorCoursesPage from './pages/instructor/InstructorCoursesPage';
import InstructorCourseDetailsPage from './pages/instructor/InstructorCourseDetailsPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Instructor Routes */}
        <Route 
          path="/instructor/courses" 
          element={
            <ProtectedRoute 
              component={InstructorCoursesPage} 
              requiredRole="instructor" 
            />
          } 
        />
        <Route 
          path="/instructor/course/:id" 
          element={
            <ProtectedRoute 
              component={InstructorCourseDetailsPage} 
              requiredRole="instructor" 
            />
          } 
        />
      </Routes>
    </Router>
  );
}
```

## Navigation Hierarchy

```
InstructorCoursesPage (/instructor/courses)
├── View Course → InstructorCourseDetailsPage (/instructor/course/:id)
│   ├── Edit Course → EditCoursePage (/instructor/course/:id/edit)
│   ├── Create Lesson → CreateLessonPage (/instructor/course/:id/lesson/create)
│   ├── View Lesson → LessonPage (/instructor/lesson/:id)
│   │   └── Edit Lesson → EditLessonPage (/instructor/lesson/:id/edit)
│   └── Back → InstructorCoursesPage
├── Create Course → CreateCoursePage (/instructor/course/create)
└── Edit Course → EditCoursePage (/instructor/course/:id/edit)
```

## Key Features

### Smart Navigation with React Router
- Uses `useNavigate()` hook for programmatic navigation
- Uses `useParams()` hook to extract course ID from URL
- Supports both URL params and props for flexibility

### Fallback Handling
- If `useNavigate()` is not available, falls back to `onNavigate` prop
- Shows console logs for debugging if neither method works

### Type-Safe Path Names
```jsx
// Clear, readable path constants
const paths = {
  detail: 'detail',
  create: 'create',
  edit: 'edit',
  courses: 'courses',
  'create-lesson': 'create-lesson',
  'edit-lesson': 'edit-lesson',
  lesson: 'lesson'
};
```

## Testing Navigation

### 1. Test Course List to Details
```
1. Go to /instructor/courses
2. Click "Xem" button on any course
3. Should navigate to /instructor/course/{courseId}
4. URL should update and course details should load
```

### 2. Test Back Navigation
```
1. On course details page (/instructor/course/{id})
2. Click "Quay lại danh sách khóa học" button
3. Should navigate back to /instructor/courses
```

### 3. Test Create Course
```
1. On /instructor/courses
2. Click "Tạo khóa học" button
3. Should navigate to /instructor/course/create
```

## Common Issues & Solutions

### Issue: Course ID not loading in details page

**Solution**: Ensure the route parameter name matches:
```jsx
// In router:
<Route path="/instructor/course/:id" element={...} />

// In component:
const { id } = useParams(); // ✓ Must be 'id', not 'courseId'
```

### Issue: Navigation not working

**Solution**: Verify routes are defined before components:
```jsx
// ✓ Correct order
<Routes>
  <Route path="/instructor/courses" element={...} />
  <Route path="/instructor/course/:id" element={...} />
</Routes>

// ✗ Wrong order (general routes should come after specific)
<Route path="/:path" element={...} /> {/* This would match everything! */}
```

### Issue: Course data not updating when navigating

**Solution**: Component is loading correct data based on URL param, but ensure:
1. useEffect dependency includes `actualCourseId`
2. API calls are using the correct course ID
3. Mock data uses correct `actualCourseId`

## Next Steps

1. **Create the remaining pages**:
   - CreateCoursePage
   - EditCoursePage
   - CreateLessonPage
   - EditLessonPage
   - LessonPage

2. **Replace mock data with real API calls**:
   - Uncomment and implement API calls in useEffect
   - Replace placeholder axios calls with actual endpoints

3. **Add navigation to other instructor pages**:
   - InstructorNotificationsPage
   - InstructorTeachingschedulePage
   - InstructorLessonPage

4. **Test end-to-end navigation flow**:
   - Navigate between all pages
   - Verify data is correctly passed and loaded
   - Test on mobile and desktop views
