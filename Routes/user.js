const express = require("express"),
       router = express.Router(),
       {isAdmin, isLoggedIn} = require('../auth/auth'),
       passport = require('passport');
//models
var Admin = require("../models/Admin");
var Students = require("../models/Students");

router.get("/login", (req, res) => {
  var usertype = req.query.usertype;
  res.render('login',{method: usertype})
});
router.post('/login/:method', (req,res,next)=>{
  var method = req.params.method;
  if(method == "admin"){
    passport.authenticate("local-login-admin", {
      successRedirect: "/dashboard",
      failureRedirect: "/login?usertype=admin",
      failureFlash: true,
    })(req, res, next);
  }else if(method == "student"){
    passport.authenticate("local-login-student", {
      successRedirect: "/dashboard",
      failureRedirect: "/login?usertype=student",
      failureFlash: true,
    })(req, res, next);
  }

})

router.get("/signup", (req, res) => {
  var usertype = req.query.usertype;
  res.render('signup'); // ✅ correct

 // res.render('/signup',{method: usertype})
});

router.get("/profile", isLoggedIn, (req, res) => {
  res.render("profile");
});

router.put("/profile", isLoggedIn, (req, res) => {
  const { name, email, age, gender, studentClass } = req.body;
  if (req.user.userType === "admin") {
    Admin.findByIdAndUpdate(req.user._id, { email }, { new: true }, (err) => {
      if (err) {
        req.flash("error_msg", "Profile update failed");
        return res.redirect("/profile");
      }
      req.flash("success_msg", "Profile updated");
      res.redirect("/profile");
    });
  } else {
    Students.findByIdAndUpdate(
      req.user._id,
      { name, email, age, gender, class: studentClass },
      { new: true },
      (err) => {
        if (err) {
          req.flash("error_msg", "Profile update failed");
          return res.redirect("/profile");
        }
        req.flash("success_msg", "Profile updated. Please log in again to refresh your session.");
        res.redirect("/profile");
      }
    );
  }
});

router.get("/logout", (req, res) => {
  req.logout();
  req.flash("success_msg", "You are logged out");
  res.redirect("/");
});

 
module.exports = router;
