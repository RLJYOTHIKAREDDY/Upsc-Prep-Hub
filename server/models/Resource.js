const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    url: {
      type: String,
      required: true,
      trim: true,
      // only allow http/https links (blocks javascript: links)
      match: [/^https?:\/\/.+/i, 'URL must start with http:// or https://'],
    },
    description: { type: String, default: '' },
    category: {
      type: String,
      enum: ['youtube', 'news', 'practice', 'guidance'],
      required: true,
    },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }, // optional
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);