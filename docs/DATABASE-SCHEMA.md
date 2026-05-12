# Database Schema

Collections:

- `admins`
- `students`
- `courses`
- `exams`
- `questions`
- `results`
- `attendances`
- `notifications`
- `activitylogs`

Important relationships:

- Course references registered students and exams.
- Exam references questions.
- Result references student, course, exam, and answer details.
- Attendance references student, course, and exam.
