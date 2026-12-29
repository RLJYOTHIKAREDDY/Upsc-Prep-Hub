const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    url: {
      type: String,
      required: true,
      trim: true,
      match: [/^https?:\/\/.+/i, 'URL must start with http:// or https://'],
    },
    description: { type: String, default: '' },
    category: { type: String, enum: ['youtube', 'news', 'reference'], required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }, // empty = useful for all subjects
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);