## Smart Exam Portal

# Version 4

1. Role Based Authentication
   1. Admin
   2. Student
2. Using passport-local
3. Created Courses
4. Only Admins can create, edit and delete courses
5. Basic Admin and students dashboard
6. Students can view list of available courses and register
7. Students can view list of the courses they registered
8. Once an admin deletes a course, it won't be available for students to see
9. Admin can view the list students that registered a particular;
10. Only Admin can view form and create exams and questions 
11. Admin can see the number of questions added as he/she adds a new question;
12. Admin cannot repeat same question
13. Admin can edit and delete both exams and questions
14. Once an exam id deleted, all associated questions are deleted from the database too.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file using `.env.example` as a guide:

```bash
PORT=3001
MONGO_URI=mongodb://127.0.0.1:27017/smart-exam-portal
SESSION_SECRET=change-this-secret
```

3. Start the app:

```bash
npm start
```

4. Open:

```text
http://localhost:3001
```

## Deployment Notes

Set these environment variables on Render, Railway, or your hosting provider:

- `PORT`
- `MONGO_URI`
- `SESSION_SECRET`

Use a MongoDB Atlas connection string for production.

## Added Features

- Student result saving
- One attempt per exam
- Admin results dashboard
- Student results dashboard
- Profile page
- Search/filter on tables and course catalog
- Safer environment-based configuration
- Analytics dashboard
- Printable result reports
- Printable pass certificates
- Exam scheduling windows
- Passing percentage and negative marking rules
- Shuffled answer options
- Bulk question CSV import
- Admin student creation and CSV import
- Activity logs
- Basic request rate limiting and security headers
- Forgot password with local demo OTP
- Notifications inbox
- Question bank with subject/topic/difficulty
- Question image URL support
- Result publishing control
- Course/user export CSV
- Attendance and proctoring-lite event tracking
- Admin student management
- API and final-year documentation pack in `docs/`
