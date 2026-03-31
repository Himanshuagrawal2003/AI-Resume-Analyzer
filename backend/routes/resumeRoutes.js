const express = require('express');
const router = express.Router();
const { uploadResume, uploadMiddleware, analyzeResume } = require('../Controllers/resumeController');

// POST /api/resume/upload
router.post('/upload', uploadMiddleware, uploadResume);

// POST /api/resume/analyze
router.post('/analyze', analyzeResume);

module.exports = router;
