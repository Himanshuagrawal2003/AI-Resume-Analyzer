import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Navbar isDashboard={true} />
      
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg mx-auto"
        >
          {/* Icon */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 sm:w-32 sm:h-32 bg-blue-100/50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
          >
            <FileQuestion className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600" />
          </motion.div>

          {/* 404 Text */}
          <h1 className="text-7xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4 tracking-tight drop-shadow-sm">
            404
          </h1>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">
            Page not found
          </h2>
          
          <p className="text-base sm:text-lg text-slate-500 mb-10 leading-relaxed px-4">
            Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          {/* Home Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-blue-500/30"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default NotFound;
