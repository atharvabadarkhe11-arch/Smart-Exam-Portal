const { actionErrorHandler } = require("admin-bro");

const express = require("express"),
  router = express.Router(),
  { isAdmin, isLoggedIn, isStudent } = require("../auth/auth"),
  Exam = require("../models/Exam"),
  Course = require("../models/Courses"),
  Question = require("../models/Question"),
  Result = require("../models/Result"),
  Attendance = require("../models/Attendance"),
  Notification = require("../models/Notification"),
  Students = require("../models/Students");

// CREATE ROUTE - show form to create new exam
router.get("/:id/new", isLoggedIn, isAdmin, (req, res) => {
  Course.findById(req.params.id).then((course) => {
    res.render("exam/new", { course });
  });
});

// Handle create exam
router.post("/:id/new", isLoggedIn, isAdmin, (req, res) => {
  Course.findById(req.params.id).then((course) => {
    const {
      exam_code,
      instruction1,
      instruction2,
      instruction3,
      instruction4,
      instruction5,
      duration_hours,
      duration_minutes,
      startAt,
      endAt,
      passPercentage,
      negativeMarking,
      shuffleOptions,
      resultPublished,
      questionLimit,
      easyCount,
      mediumCount,
      hardCount,
    } = req.body;
    let errors = [];
    //check required field
    if (!exam_code || !duration_hours || !duration_minutes) {
      errors.push({ msg: "Please fill in required fields" });
    }
    if (errors.length > 0) {
      res.render("exam/new", {
        errors,
        course,
        exam_code,
        instruction1,
        instruction2,
        instruction3,
        instruction4,
        instruction5,
        duration_hours,
        duration_minutes,
        startAt,
        endAt,
        passPercentage,
        negativeMarking,
        shuffleOptions,
        resultPublished,
        questionLimit,
        easyCount,
        mediumCount,
        hardCount,
      });
    } else {
      Exam.findOne({ exam_code: exam_code }, (err, exam) => {
        if (exam) {
          errors.push({
            msg: `An exam with the exam code ${exam.exam_code} exist`,
          });
          res.render("exam/new", {
            errors,
            course,
            exam_code,
            instruction1,
            instruction2,
            instruction3,
            instruction4,
            instruction5,
            duration_hours,
            duration_minutes,
            startAt,
            endAt,
            passPercentage,
            negativeMarking,
            shuffleOptions,
            resultPublished,
            questionLimit,
            easyCount,
            mediumCount,
            hardCount,
          });
        } else {
          const newExam = new Exam({
            exam_code,
            instruction1,
            instruction2,
            instruction3,
            instruction4,
            instruction5,
            duration_hours,
            duration_minutes,
            startAt: startAt || undefined,
            endAt: endAt || undefined,
            passPercentage: passPercentage || 40,
            negativeMarking: negativeMarking || 0,
            shuffleOptions: shuffleOptions === "on",
            resultPublished: resultPublished === "on",
            questionLimit: questionLimit || 0,
            easyCount: easyCount || 0,
            mediumCount: mediumCount || 0,
            hardCount: hardCount || 0,
          });
          newExam.save((err, savedExam) => {
            if (err) throw err;
            course.exams.push(savedExam);
            course.save((err, course) => {
              Exam.find({}, (err, exams) => {
                if (exams.length == 1) {
                  req.flash(
                    "success_msg",
                    `Exam added successfully, ${course.coursename}  now has ${exams.length} exam`
                  );
                } else {
                  req.flash(
                    "success_msg",
                    `Exam added successfully, ${course.coursename}  now has ${exams.length} exams`
                  );
                }
                res.redirect(`/courses/${req.params.id}`);
              });
            });
          });
        }
      });
    }
  });
});

//UPDATE ROUTE - Show form to edit exam
router.get("/:Cid/:Eid/edit", isLoggedIn, isAdmin, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    if (err) throw err;
    Exam.findById(req.params.Eid, (err, exam) => {
      if (err) {
        res.redirect(`/exam/${req.params.id}`);
      } else {
        res.render("exam/edit", { exam, course });
      }
    });
  });
});

// HANDLE UPDATE ROUTE
router.put("/:Cid/:Eid/edit", isLoggedIn, isAdmin, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    if (err) throw err;
    const updateData = {
      ...req.body,
      startAt: req.body.startAt || undefined,
      endAt: req.body.endAt || undefined,
      shuffleOptions: req.body.shuffleOptions === "on",
      resultPublished: req.body.resultPublished === "on",
    };
    Exam.findByIdAndUpdate(req.params.Eid, updateData, (err, exam) => {
      if (err) {
        req.flash("error_msg", err);
        res.redirect(`/exam/${req.params.Cid}/${req.params.Eid}/edit`);
      } else {
        const {
          exam_code,
          instruction1,
          instruction2,
          instruction3,
          instruction4,
          instruction5,
          duration_hours,
          duration_minutes,
          startAt,
          endAt,
          passPercentage,
          negativeMarking,
          shuffleOptions,
          resultPublished,
          questionLimit,
          easyCount,
          mediumCount,
          hardCount,
        } = req.body;
        let errors = [];
        //check required field
        if (!exam_code || !duration_hours || !duration_minutes) {
          errors.push({ msg: "Please fill in all fields" });
        }
        if (errors.length > 0) {
          res.render("exam/edit", {
            errors,
            course,
            exam,
            exam_code,
            instruction1,
            instruction2,
            instruction3,
            instruction4,
            instruction5,
            duration_hours,
            duration_minutes,
            startAt,
            endAt,
            passPercentage,
            negativeMarking,
            shuffleOptions,
            resultPublished,
            questionLimit,
            easyCount,
            mediumCount,
            hardCount,
          });
        } else {
          req.flash("success_msg", `Update Successfull`);
          res.redirect(`/exam/${req.params.Cid}/${req.params.Eid}`);
        }
      }
    });
  });
});

// SHOW ROUTE- show a specific exam
router.get("/:Cid/:Eid", isLoggedIn, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    if (err) throw err;
    Exam.findById(req.params.Eid)
      .populate("questions")
      .exec((err, exam) => {
        if (err) throw err;
        res.render("exam/show", { exam, course });
      });
  });
});

// DELETE ROUTE- delete a specific exam
router.delete("/:Cid/:Eid", isLoggedIn, isAdmin, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    if (err) throw err;
    Exam.findByIdAndRemove(req.params.Eid, (err, deleted) => {
      if (err) throw err;
      Question.deleteMany(
        { question_code: deleted.exam_code },
        (err, deletedQuestion) => {
          Result.deleteMany({ exam: req.params.Eid }, () => {});
          req.flash("success_msg", `${deleted.exam_code} deleted`);
          res.redirect(`/courses/${req.params.Cid}`);
        }
      );
    });
  });
});

// GET Route - get page to dispay exam for students to take
router.get("/:Cid/:Eid/exam", isLoggedIn, isStudent, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    if (err) throw err;
    Exam.findById(req.params.Eid)
      .populate("questions")
      .exec(async (err, exam) => {
        if (err) throw err;
        const result = await Result.findOne({
          student: req.user._id,
          exam: req.params.Eid,
        })
          .populate("course")
          .populate("exam");
        if (result) {
          return res.render("results/show", { result });
        }
        const now = new Date();
        if (exam.startAt && now < exam.startAt) {
          req.flash("error_msg", "This exam has not started yet.");
          return res.redirect(`/courses/${req.params.Cid}`);
        }
        if (exam.endAt && now > exam.endAt) {
          req.flash("error_msg", "This exam has ended.");
          return res.redirect(`/courses/${req.params.Cid}`);
        }
        req.session.examStarts = req.session.examStarts || {};
        req.session.examStarts[req.params.Eid] = Date.now();
        await Attendance.findOneAndUpdate(
          { student: req.user._id, exam: req.params.Eid },
          { student: req.user._id, course: req.params.Cid, exam: req.params.Eid, status: "started", startedAt: new Date() },
          { upsert: true, setDefaultsOnInsert: true }
        );
        res.render("exam/takeExam", { course, exam });
      });
  });
});
router.get("/:Cid/:Eid/exam/exam", isLoggedIn, isStudent, (req, res) => {
  Course.findById(req.params.Cid, (err, course) => {
    Exam.findById(req.params.Eid)
      .populate("questions")
      .exec((err, exam) => {
        if (err) throw err;
        let pool = exam.questions.slice();
        const blueprint = [
          ["Easy", Number(exam.easyCount || 0)],
          ["Medium", Number(exam.mediumCount || 0)],
          ["Hard", Number(exam.hardCount || 0)],
        ];
        if (blueprint.some((item) => item[1] > 0)) {
          pool = [];
          blueprint.forEach(([difficulty, count]) => {
            pool = pool.concat(
              exam.questions
                .filter((question) => question.difficulty === difficulty)
                .sort(() => Math.random() - 0.5)
                .slice(0, count)
            );
          });
        } else if (Number(exam.questionLimit || 0) > 0) {
          pool = pool.sort(() => Math.random() - 0.5).slice(0, Number(exam.questionLimit));
        }
        const questions = pool
          .map((question) => ({
            _id: question._id,
            question: question.question,
            optionA: question.optionA,
            optionB: question.optionB,
            optionC: question.optionC,
            imageUrl: question.imageUrl,
            difficulty: question.difficulty,
            shuffleOptions: exam.shuffleOptions,
          }))
          .sort(() => Math.random() - 0.5);
        res.json(questions);
      });
  });
});

router.post("/:Cid/:Eid/proctor", isLoggedIn, isStudent, async (req, res) => {
  try {
    const eventType = String(req.body.eventType || "unknown").slice(0, 80);
    await Attendance.findOneAndUpdate(
      { student: req.user._id, exam: req.params.Eid },
      {
        $inc: { suspiciousCount: 1 },
        $push: { events: { type: eventType, createdAt: new Date() } },
      }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
});

router.post("/:Cid/:Eid/submit", isLoggedIn, isStudent, async (req, res) => {
  try {
    const existing = await Result.findOne({
      student: req.user._id,
      exam: req.params.Eid,
    });
    if (existing) {
      return res.status(409).json({ message: "You have already submitted this exam." });
    }

    const exam = await Exam.findById(req.params.Eid).populate("questions");
    if (!exam) {
      return res.status(404).json({ message: "Exam not found." });
    }

    const startedAt = req.session.examStarts && req.session.examStarts[req.params.Eid];
    const allowedMs =
      ((Number(exam.duration_hours) * 60 + Number(exam.duration_minutes)) * 60 || exam.questions.length * 30) *
        1000 +
      30000;
    if (startedAt && Date.now() - startedAt > allowedMs) {
      return res.status(400).json({ message: "Exam time has expired." });
    }

    const submittedAnswers = req.body.answers || {};
    let score = 0;
    const answers = exam.questions.map((question) => {
      const selectedAnswer = submittedAnswers[String(question._id)] || "";
      const isCorrect = selectedAnswer === question.Answer;
      if (isCorrect) score += 1;
      if (!isCorrect && selectedAnswer) score -= Number(exam.negativeMarking || 0);
      return {
        question: question._id,
        selectedAnswer,
        correctAnswer: question.Answer,
        isCorrect,
      };
    });

    const totalQuestions = exam.questions.length;
    if (score < 0) score = 0;
    const percentage = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
    const passed = percentage >= Number(exam.passPercentage || 40);
    const result = await Result.create({
      student: req.user._id,
      course: req.params.Cid,
      exam: req.params.Eid,
      score,
      totalQuestions,
      percentage,
      passed,
      passPercentage: exam.passPercentage || 40,
      answers,
    });
    await Attendance.findOneAndUpdate(
      { student: req.user._id, exam: req.params.Eid },
      { status: "submitted", submittedAt: new Date() }
    );
    await Notification.create({
      recipient: req.user._id,
      recipientModel: "Student",
      title: "Exam submitted",
      message: `Your result for exam ${exam.exam_code} has been saved.`,
    });
    if (req.session.examStarts) {
      delete req.session.examStarts[req.params.Eid];
    }

    res.json({ redirectUrl: `/results/${result._id}` });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Could not submit result." });
  }
});
module.exports = router;
