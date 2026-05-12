const express = require("express");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");
const ActivityLog = require("../models/ActivityLog");

router.get("/", isLoggedIn, isAdmin, async (req, res) => {
  const logs = await ActivityLog.find({}).sort({ createdAt: -1 }).limit(300);
  res.render("logs/index", { logs });
});

module.exports = router;
