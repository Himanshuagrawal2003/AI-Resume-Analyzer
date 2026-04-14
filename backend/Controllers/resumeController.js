const multer = require('multer');
const rawPdfParse = require('pdf-parse');
const pdfParse = typeof rawPdfParse === 'function' ? rawPdfParse : (rawPdfParse.default || rawPdfParse.PDFParse || rawPdfParse);
const fs = require('fs');
const path = require('path');
const Groq = require('groq-sdk');
const Resume = require('../models/Resume');

const mongoose = require('mongoose');

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../uploads/');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

exports.uploadMiddleware = upload.single('resume');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded or invalid file format' });
    }

    // Read file and parse PDF
    const dataBuffer = fs.readFileSync(req.file.path);
    const data = await pdfParse(dataBuffer);

    let dbId = null;
    
    // Save to MongoDB ONLY if database is connected
    try {
      if (mongoose.connection.readyState === 1) {
        const newResume = await Resume.create({
          filename: req.file.filename,
          originalName: req.file.originalname,
          extractedText: data.text
        });
        dbId = newResume._id;
      }
    } catch (dbErr) {
      console.warn("DB Save skipped: ", dbErr.message);
    }
    
    res.status(200).json({
      success: true,
      message: 'Resume uploaded and processed successfully',
      data: {
        id: dbId,
        filename: req.file.filename,
        path: req.file.path,
        text_preview: data.text.substring(0, 200) + '...', // Just a preview for now
        extracted_text: data.text,
        metadata: data.info
      }
    });

  } catch (error) {
    console.error('Error parsing PDF:', error);
    res.status(500).json({ success: false, message: `Server error processing the PDF document: ${error.message || error}` });
  }
};

exports.analyzeResume = async (req, res) => {
  try {
    const { text, resumeId } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, message: 'No resume text provided for analysis' });
    }

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here' || process.env.GROQ_API_KEY.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'GROQ_API_KEY is missing or invalid in backend/.env file. Please add your actual Groq API key to continue.',
        // Send fake data fallback so UI doesn't break if they want to test without key immediately
        fakeFallback: true
      });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const prompt = `You are an expert ATS (Applicant Tracking System) and senior technical recruiter. 
Analyze the provided resume text and grade it out of 100. 
Identify specific issues in content, formatting, sections, and tailoring.
Return the result strictly as a valid JSON object matching this exact structure:
{
  "score": number (0-100),
  "issuesCount": number (total issues found),
  "detectedSkills": ["array", "of", "detected", "skills"],
  "skillGapAnalysis": {
    "missing": ["list", "of", "important", "missing", "industry", "skills"],
    "advice": "one short, actionable sentence on how to bridge the gap"
  },
  "jobRecommendations": ["Top Job Match 1", "Top Job Match 2", "Top Job Match 3"],
  "categories": [
    {
      "name": "CONTENT",
      "score": number (0-100 for this category),
      "status": "success" | "warning" | "danger",
      "issues": [
        { 
          "name": "short issue name (e.g. ATS Parse Rate, Quantifying Impact)", 
          "hasIssue": boolean (true if problematic, false if good),
          "description": "If hasIssue is true, write 1-2 detailed sentences explaining exactly what is wrong and how to fix it."
        }
      ]
    },
    {
      "name": "SECTIONS",
      "score": number,
      "status": "success" | "warning" | "danger",
      "issues": []
    },
    {
      "name": "ATS ESSENTIALS",
      "score": number,
      "status": "success" | "warning" | "danger",
      "issues": []
    },
    {
      "name": "TAILORING",
      "score": number,
      "status": "success" | "warning" | "danger",
      "issues": []
    }
  ]
}

Resume Text:
${text}
`;

    const response = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.3-70b-versatile',
        response_format: { type: 'json_object' }
    });

    const aiText = response.choices[0]?.message?.content; 
    const aiJson = JSON.parse(aiText);

    // Update the database record ONLY if MongoDB is connected and we have a valid ID
    if (resumeId && mongoose.connection.readyState === 1) {
      try {
        await Resume.findByIdAndUpdate(resumeId, { aiAnalysis: aiJson });
      } catch (dbErr) {}
    }

    res.status(200).json({
      success: true,
      message: 'Resume analyzed successfully',
      data: aiJson
    });

  } catch (error) {
    console.error('Error analyzing resume with Groq:', error);
    
    // Check for Groq Rate Limit Exhausted
    if (error.status === 429 || (error.message && error.message.includes('429'))) {
      return res.status(429).json({ 
        success: false, 
        message: "Groq API Rate Limit hit. Please wait a few moments and try analyzing again." 
      });
    }

    let cleanMessage = error.message || 'Server error during AI analysis';
    
    // Sometimes Google's SDK throws a parsed JSON string as the message
    try {
      if (cleanMessage.startsWith('{') && cleanMessage.includes('"error"')) {
        const parsedError = JSON.parse(cleanMessage);
        if (parsedError.error && parsedError.error.message) {
          cleanMessage = parsedError.error.message;
        }
      }
    } catch (e) {
      // ignore JSON parse errors
    }

    if (error.status === 503 || cleanMessage.includes('503')) {
      return res.status(503).json({
        success: false,
        message: "The AI model is currently experiencing high demand and is busy. Please try again in a few moments."
      });
    }

    res.status(500).json({ success: false, message: cleanMessage });
  }
};
