const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../auth/auth");
const Notification = require("../models/Notification");

router.get("/", isLoggedIn, async (req, res) => {
  const recipientModel = req.user.userType === "admin" ? "Admin" : "Student";
  const notifications = await Notification.find({
    recipient: req.user._id,
    recipientModel,
  }).sort({ createdAt: -1 });
  res.render("notifications/index", { notifications });
});

router.post("/:id/read", isLoggedIn, async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { read: true });
  res.redirect("/notifications");
});

module.exports = router;
