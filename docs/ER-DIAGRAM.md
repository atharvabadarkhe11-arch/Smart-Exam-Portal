# ER Diagram

Textual ER representation:

- Admin manages Course, Exam, Question, Student.
- Student registers for Course.
- Course has many Exam records.
- Exam has many Question records.
- Student submits one Result per Exam.
- Result stores selected answers and score.
- Attendance tracks Student, Course, Exam, status, and suspicious events.
- Notification belongs to Admin or Student.
- ActivityLog records write actions.
