# API and Route Documentation

## Public

- `GET /` welcome page
- `GET /logins` login role selector
- `GET /signup` student registration
- `GET /password/forgot` password reset request

## Student

- `GET /dashboard`
- `GET /courses`
- `POST /courses/:id/add`
- `GET /exam/:courseId/:examId/exam`
- `POST /exam/:courseId/:examId/submit`
- `POST /exam/:courseId/:examId/proctor`
- `GET /results/my`
- `GET /results/:id`
- `GET /notifications`

## Admin

- `GET /students`
- `POST /students`
- `GET /bank`
- `POST /bank`
- `GET /results`
- `GET /results/analytics`
- `GET /attendance`
- `GET /logs`
- `GET /exports/students`
- `GET /exports/courses`
- `GET /exports/results`
