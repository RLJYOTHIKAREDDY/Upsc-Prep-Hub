const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: {
    type: [String],
    validate: [(v) => v.length >= 2 && v.length <= 6, 'Each question needs 2 to 6 options'],
  },
  correctIndex: { type: Number, required: true, min: 0 },
  explanation: { type: String, default: '' },
});

questionSchema.pre('validate', function () {
  if (this.options && this.correctIndex >= this.options.length) {
    this.invalidate('correctIndex', 'correctIndex must point to a valid option');
  }
});

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: ['quiz', 'mock', 'previous-paper'], default: 'quiz' },
    // 'all' = covers all subjects together, 'subject' = belongs to one subject
    scope: { type: String, enum: ['all', 'subject'], default: 'all' },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    year: { type: Number },
    durationMinutes: { type: Number, default: 30, min: 1 },
    negativeMarking: { type: Number, default: 0, min: 0 },
    questions: {
      type: [questionSchema],
      validate: [(v) => v.length > 0, 'Add at least one question'],
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

quizSchema.pre('validate', function () {
  if (this.type === 'previous-paper') this.scope = 'all'; // papers are always all-subject
  if (this.scope === 'subject' && !this.subject) {
    this.invalidate('subject', 'Choose a subject for a subject-wise test');
  }
  if (this.scope === 'all') this.subject = undefined;
});

module.exports = mongoose.model('Quiz', quizSchema);