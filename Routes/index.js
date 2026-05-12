const  express = require("express"),
       { isLoggedIn, isAdmin, isStudent } = require("../auth/auth"),
       Students = require('../models/Students'),
       Course = require('../models/Courses'),
       Result = require('../models/Result');
var router = express.Router();
 

router.get("/", (req, res) => {
  res.render("welcome");
});
router.get("/logins", (req, res) => {
  res.render("index");
});

router.get("/dashboard", isLoggedIn,  (req, res) => {
  if(req.user.userType == 'admin'){
    Students.find({}, (err, users)=>{
      Course.find({}, (err, course) => {
        if (err) {
          console.log(err);
        } else {
          Result.find({}, (err, results) => {
            if (err) {
              console.log(err);
              results = [];
            }
            res.render('admindash', {users, course, results})
          });
        }
      });
    })
  }else if(req.user.userType == 'student'){
    Result.find({ student: req.user._id }, (err, results) => {
      if (err) {
        console.log(err);
        results = [];
      }
      res.render('studentdash', { results })
    });
  }
  
});


module.exports = router;
