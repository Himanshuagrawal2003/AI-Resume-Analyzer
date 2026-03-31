const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) return;
    const conn = await mongoose.connect(process.env.MONGODB_URI, { 
      serverSelectionTimeoutMS: 2000 // Timeout fast so app doesn't hang
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ MongoDB connection failed or not installed. The AI Analyzer will continue to run normally in stateless mode!`);
  }
};

module.exports = connectDB;
