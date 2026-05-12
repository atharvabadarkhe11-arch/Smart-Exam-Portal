const mongoose = require("mongoose");

const ExamSchema = new mongoose.Schema({
questions: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
    }
],
instruction1:{
    type: String
},
instruction2:{
    type: String
},
instruction3:{
    type: String
},
instruction4:{
    type: String
},
instruction5:{
    type: String
},
duration_hours:{
    type: String,
    enum: ["0", "1", "2", "3"],
    required: true,
},
duration_minutes:{
    type: String,
    enum: ["0", "15", "30", "45"],
    required: true,
},
exam_code:{
    type: Number,
    required: true
},
startAt: {
    type: Date
},
endAt: {
    type: Date
},
passPercentage: {
    type: Number,
    default: 40,
},
negativeMarking: {
    type: Number,
    default: 0,
},
shuffleOptions: {
    type: Boolean,
    default: true,
},
resultPublished: {
    type: Boolean,
    default: true,
},
questionLimit: {
    type: Number,
    default: 0,
},
easyCount: {
    type: Number,
    default: 0,
},
mediumCount: {
    type: Number,
    default: 0,
},
hardCount: {
    type: Number,
    default: 0,
}
});

module.exports = mongoose.model('Exam', ExamSchema)
