const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    note: { type: mongoose.Schema.Types.ObjectId, ref: 'Note' }, // optional link
    remindOn: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);

reminderSchema.index({ user: 1, remindOn: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);