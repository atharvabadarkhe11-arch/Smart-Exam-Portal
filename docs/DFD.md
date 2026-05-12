# Data Flow Diagram

## Level 0

User interacts with Smart Exam Portal. The portal validates requests, stores data in MongoDB, and renders role-specific pages.

## Level 1

- Authentication process validates credentials.
- Course process manages course records and enrollment.
- Exam process manages schedules, questions, attempt rules, and submissions.
- Result process calculates score and generates reports.
- Monitoring process stores attendance, proctoring events, and activity logs.
