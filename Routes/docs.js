const express = require("express");
const path = require("path");
const router = express.Router();
const { isLoggedIn, isAdmin } = require("../auth/auth");

router.get("/", isLoggedIn, isAdmin, (req, res) => {
  res.render("docs/index");
});

router.get("/:file", isLoggedIn, isAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, "..", "docs", req.params.file));
});

module.exports = router;
