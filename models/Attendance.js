const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
    required: true,
  },
  status: {
    type: String,
    enum: ["started", "submitted", "missed"],
    default: "started",
  },
  startedAt: {
    type: Date,
    default: Date.now,
  },
  submittedAt: Date,
  suspiciousCount: {
    type: Number,
    default: 0,
  },
  events: [
    {
      type: String,
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

AttendanceSchema.index({ student: 1, exam: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", AttendanceSchema);
