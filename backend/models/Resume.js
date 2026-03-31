const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalName: { type: String },
  extractedText: { type: String, required: true },
  aiAnalysis: { type: Object }, // Stores the strict JSON output from Gemini
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', resumeSchema);
