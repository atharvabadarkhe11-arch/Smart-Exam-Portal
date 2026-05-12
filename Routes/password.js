const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const Admin = require("../models/Admin");
const Students = require("../models/Students");

function makeOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

router.get("/forgot", (req, res) => {
  res.render("password/forgot");
});

router.post("/forgot", async (req, res) => {
  const { email, userType } = req.body;
  const Model = userType === "admin" ? Admin : Students;
  const user = await Model.findOne({ email });
  if (!user) {
    req.flash("error_msg", "No account found for that email");
    return res.redirect("/password/forgot");
  }
  const otp = makeOtp();
  user.resetOtp = otp;
  user.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();
  res.render("password/reset", { email, userType, demoOtp: otp });
});

router.post("/reset", async (req, res) => {
  const { email, userType, otp, password, password2 } = req.body;
  if (password !== password2 || !password || password.length < 6) {
    req.flash("error_msg", "Passwords must match and be at least 6 characters");
    return res.render("password/reset", { email, userType, demoOtp: otp });
  }
  const Model = userType === "admin" ? Admin : Students;
  const user = await Model.findOne({ email, resetOtp: otp, resetOtpExpires: { $gt: new Date() } });
  if (!user) {
    req.flash("error_msg", "Invalid or expired OTP");
    return res.redirect("/password/forgot");
  }
  user.password = await bcrypt.hash(password, 10);
  user.resetOtp = undefined;
  user.resetOtpExpires = undefined;
  await user.save();
  req.flash("success_msg", "Password reset successful. Please log in.");
  res.redirect("/logins");
});

module.exports = router;
