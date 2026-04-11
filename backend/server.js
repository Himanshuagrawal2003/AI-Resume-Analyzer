const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Connect to Database
const connectDB = require('./config/db');
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const resumeRoutes = require('./routes/resumeRoutes');

// API Routes
app.use('/api/resume', resumeRoutes);

// Base Route
app.get('/', (req, res) => {
  res.send('AI Resume Analyzer API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
