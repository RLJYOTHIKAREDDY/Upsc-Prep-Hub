const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    quizTitle: String, // saved copy, so history survives if the quiz is deleted
    quizType: String,
    score: Number,
    total: Number,
    correct: Number,
    wrong: Number,
    skipped: Number,
    timeTaken: Number, // seconds
    answers: [{ selected: { type: Number, default: null }, isCorrect: Boolean }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Result', resultSchema);