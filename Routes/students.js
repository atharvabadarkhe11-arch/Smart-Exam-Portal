const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");
const Students = require("../models/Students");

router.get("/", isLoggedIn, isAdmin, async (req, res) => {
  const students = await Students.find({}).sort({ name: 1 });
  res.render("students/index", { students });
});

router.post("/", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { name, email, password, studentClass, age, gender } = req.body;
    if (!name || !email || !password || !studentClass || !gender) {
      req.flash("error_msg", "Please fill in all required student fields");
      return res.redirect("/students");
    }
    const exists = await Students.findOne({ email });
    if (exists) {
      req.flash("error_msg", "Student email already exists");
      return res.redirect("/students");
    }
    const hash = await bcrypt.hash(password, 10);
    await Students.create({
      name,
      email,
      password: hash,
      class: studentClass,
      age,
      gender,
    });
    req.flash("success_msg", "Student created");
    res.redirect("/students");
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Could not create student");
    res.redirect("/students");
  }
});

router.post("/bulk", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const rows = (req.body.csvStudents || "")
      .split(/\r?\n/)
      .map((row) => row.trim())
      .filter(Boolean);
    let created = 0;
    for (const row of rows) {
      const [name, email, password, studentClass, age, gender] = row.split(",").map((item) => item && item.trim());
      if (!name || !email || !password || !studentClass || !gender) continue;
      const exists = await Students.findOne({ email });
      if (exists) continue;
      const hash = await bcrypt.hash(password, 10);
      await Students.create({ name, email, password: hash, class: studentClass, age, gender });
      created += 1;
    }
    req.flash("success_msg", `${created} student${created === 1 ? "" : "s"} imported`);
    res.redirect("/students");
  } catch (err) {
    console.log(err);
    req.flash("error_msg", "Student import failed");
    res.redirect("/students");
  }
});

module.exports = router;
