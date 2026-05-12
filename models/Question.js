var mongoose = require("mongoose");

var QuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    unique: true,
  },
  optionA: {
    type: String,
    required: true,
  },
  optionB: {
    type: String,
    required: true,
  },
  optionC: {
    type: String,
    required: true,
  },
  imageUrl: String,
  subject: String,
  topic: String,
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Medium",
  },
  isBankQuestion: {
    type: Boolean,
    default: false,
  },
  question_code:{
    type: String,
    default: "BANK",
  },
  Answer: {
    type: String,
    enum: ["optionA", "optionB", "optionC"],
    required: true,
  },
});

module.exports = mongoose.model("Question", QuestionSchema);
