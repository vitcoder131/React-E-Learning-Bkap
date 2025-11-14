# digital-library-frontend

Frontend scaffold for Digital Library (handoff-ready).

## How to run

1. Install dependencies
```bash
npm install
```

2. Start dev server
```bash
npm start
```

3. By default, API base: http://localhost:8080/api
You can override by setting REACT_APP_API_URL env variable.

## Notes for backend team
- Endpoints expected:
  - GET /api/courses
  - GET /api/courses/{id}
  - POST /api/courses
  - GET /api/users
  - POST /api/users/register
  - POST /api/users/login
  - GET /api/lessons
  - GET /api/lessons/course/{courseId}
  - POST /api/lessons/upload
