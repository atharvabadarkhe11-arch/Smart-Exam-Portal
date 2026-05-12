const express = require("express");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");
const Attendance = require("../models/Attendance");

router.get("/", isLoggedIn, isAdmin, async (req, res) => {
  const attendance = await Attendance.find({})
    .populate("student")
    .populate("course")
    .populate("exam")
    .sort({ startedAt: -1 });
  res.render("attendance/index", { attendance });
});

module.exports = router;
