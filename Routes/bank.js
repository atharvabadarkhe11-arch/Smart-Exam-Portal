const express = require("express");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");
const Question = require("../models/Question");
const Exam = require("../models/Exam");

router.get("/", isLoggedIn, isAdmin, async (req, res) => {
  const questions = await Question.find({}).sort({ subject: 1, topic: 1 });
  const exams = await Exam.find({}).sort({ exam_code: 1 });
  res.render("bank/index", { questions, exams });
});

router.post("/", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { question, optionA, optionB, optionC, Answer, difficulty, subject, topic, imageUrl } = req.body;
    await Question.create({
      question,
      optionA,
      optionB,
      optionC,
      Answer,
      difficulty,
      subject,
      topic,
      imageUrl,
      isBankQuestion: true,
      question_code: "BANK",
    });
    req.flash("success_msg", "Question added to bank");
    res.redirect("/bank");
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Could not add question");
    res.redirect("/bank");
  }
});

router.post("/:questionId/attach", isLoggedIn, isAdmin, async (req, res) => {
  const exam = await Exam.findById(req.body.examId);
  if (!exam) {
    req.flash("error_msg", "Exam not found");
    return res.redirect("/bank");
  }
  if (!exam.questions.map(String).includes(String(req.params.questionId))) {
    exam.questions.push(req.params.questionId);
    await exam.save();
  }
  req.flash("success_msg", "Question attached to exam");
  res.redirect("/bank");
});

module.exports = router;
