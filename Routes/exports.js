const express = require("express");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");
const Students = require("../models/Students");
const Course = require("../models/Courses");
const Result = require("../models/Result");

function sendCsv(res, filename, rows) {
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.send(rows.map((row) => row.map((cell) => `"${String(cell || "").replace(/"/g, '""')}"`).join(",")).join("\n"));
}

router.get("/students", isLoggedIn, isAdmin, async (req, res) => {
  const students = await Students.find({});
  sendCsv(res, "students.csv", [
    ["Name", "Email", "Class", "Age", "Gender"],
    ...students.map((s) => [s.name, s.email, s.class, s.age, s.gender]),
  ]);
});

router.get("/courses", isLoggedIn, isAdmin, async (req, res) => {
  const courses = await Course.find({});
  sendCsv(res, "courses.csv", [
    ["Course ID", "Course Name", "Registered Students"],
    ...courses.map((c) => [c.courseid, c.coursename, c.registered_students.length]),
  ]);
});

router.get("/results", isLoggedIn, isAdmin, async (req, res) => {
  const results = await Result.find({}).populate("student").populate("course").populate("exam");
  sendCsv(res, "results.csv", [
    ["Student", "Course", "Exam", "Score", "Total", "Percentage", "Status"],
    ...results.map((r) => [
      r.student && r.student.name,
      r.course && r.course.coursename,
      r.exam && r.exam.exam_code,
      r.score,
      r.totalQuestions,
      r.percentage,
      r.passed ? "Passed" : "Failed",
    ]),
  ]);
});

module.exports = router;
