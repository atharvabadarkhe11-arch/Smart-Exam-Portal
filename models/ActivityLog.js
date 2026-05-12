const mongoose = require("mongoose");

const ActivityLogSchema = new mongoose.Schema({
  userId: String,
  userType: String,
  action: {
    type: String,
    required: true,
  },
  detail: String,
  ip: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("ActivityLog", ActivityLogSchema);
