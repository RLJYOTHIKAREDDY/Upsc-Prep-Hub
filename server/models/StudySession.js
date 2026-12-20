const mongoose = require('mongoose');

const studySessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }, // YYYY-MM-DD, student's local day
    seconds: { type: Number, required: true, min: 60, max: 43200 }, // 1 minute to 12 hours
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  },
  { timestamps: true }
);

studySessionSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('StudySession', studySessionSchema);