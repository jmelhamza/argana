const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  section: {
    type: String,
    enum: ['store', 'hero', 'about', 'team', 'footer', 'contact', 'trust'],
    required: true
  },
  key: { type: String, required: true },
  value: {
    en: mongoose.Schema.Types.Mixed,
    ar: mongoose.Schema.Types.Mixed
  }
}, { timestamps: true });

contentSchema.index({ section: 1, key: 1 }, { unique: true });

module.exports = mongoose.model('Content', contentSchema);
