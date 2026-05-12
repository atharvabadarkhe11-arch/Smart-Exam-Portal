const express = require("express");
const router = express.Router();
const { isLoggedIn, isAdmin, isStudent } = require("../auth/auth");
const Result = require("../models/Result");

router.get("/", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const results = await Result.find({})
      .populate("student")
      .populate("course")
      .populate("exam")
      .sort({ submittedAt: -1 });
    res.render("results/index", { results });
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Unable to load results");
    res.redirect("/dashboard");
  }
});

router.get("/my", isLoggedIn, isStudent, async (req, res) => {
  try {
    const results = await Result.find({ student: req.user._id })
      .populate("course")
      .populate("exam")
      .sort({ submittedAt: -1 });
    res.render("results/my", { results: results.filter((result) => !result.exam || result.exam.resultPublished) });
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Unable to load your results");
    res.redirect("/dashboard");
  }
});

router.get("/analytics", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const results = await Result.find({}).populate("course").populate("exam").populate("student");
    const total = results.length;
    const passed = results.filter((result) => result.passed).length;
    const average = total
      ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / total)
      : 0;
    const byCourseMap = {};
    results.forEach((result) => {
      const name = result.course ? result.course.coursename : "Unknown";
      byCourseMap[name] = byCourseMap[name] || { name, total: 0, average: 0 };
      byCourseMap[name].total += 1;
      byCourseMap[name].average += result.percentage;
    });
    const byCourse = Object.values(byCourseMap).map((item) => ({
      ...item,
      average: Math.round(item.average / item.total),
    }));
    const topStudents = results
      .slice()
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5);
    res.render("results/analytics", { total, passed, average, byCourse, topStudents });
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Unable to load analytics");
    res.redirect("/dashboard");
  }
});

router.get("/:id/certificate", isLoggedIn, async (req, res) => {
  try {
    const result = await Result.findById(req.params.id).populate("student").populate("course").populate("exam");
    if (!result || !result.passed) {
      req.flash("error_msg", "Certificate is only available for passed results");
      return res.redirect("/dashboard");
    }
    const isOwner = req.user.userType === "student" && String(result.student._id) === String(req.user._id);
    if (isOwner && result.exam && !result.exam.resultPublished) {
      req.flash("error_msg", "This result has not been published yet");
      return res.redirect("/dashboard");
    }
    if (req.user.userType !== "admin" && !isOwner) {
      req.flash("error_msg", "You cannot view that certificate");
      return res.redirect("/dashboard");
    }
    res.render("results/certificate", { result });
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Unable to load certificate");
    res.redirect("/dashboard");
  }
});

router.get("/:id", isLoggedIn, async (req, res) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate("student")
      .populate("course")
      .populate("exam")
      .populate("answers.question");

    if (!result) {
      req.flash("error_msg", "Result not found");
      return res.redirect("/dashboard");
    }

    const isOwner = req.user.userType === "student" && String(result.student._id) === String(req.user._id);
    if (req.user.userType !== "admin" && !isOwner) {
      req.flash("error_msg", "You cannot view that result");
      return res.redirect("/dashboard");
    }

    res.render("results/show", { result });
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Unable to load result");
    res.redirect("/dashboard");
  }
});

module.exports = router;
