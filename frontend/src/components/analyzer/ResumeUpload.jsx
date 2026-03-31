import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ResumeUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError('');
    
    if (rejectedFiles.length > 0) {
      setError('Please upload a valid PDF file under 5MB.');
      return;
    }

    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      handleUpload(selectedFile);
    }
  }, []);

  const handleUpload = async (selectedFile) => {
    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('resume', selectedFile);

    try {
      const response = await axios.post('http://localhost:5000/api/resume/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setIsUploading(false);
      if (response.data.success) {
        if (onUploadSuccess) onUploadSuccess(response.data.data);
      }
    } catch (err) {
      console.error(err);
      setIsUploading(false);
      setError(err.response?.data?.message || 'Error uploading file. Please ensure backend is running.');
      setFile(null);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false
  });

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <AnimatePresence>
        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            {...getRootProps()}
            className={`
              relative flex flex-col items-center justify-center w-full h-48 sm:h-56 md:h-72 
              border-2 border-dashed rounded-2xl cursor-pointer 
              transition-all duration-200 ease-in-out
              ${isDragActive ? 'border-blue-600 bg-blue-50/50 border-solid' : 'border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50'}
              ${error ? 'border-red-400 bg-red-50' : ''}
            `}
          >
            <input {...getInputProps()} />
            
            <div className={`p-3 md:p-4 rounded-xl mb-3 md:mb-4 transition-colors ${isDragActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-500'}`}>
              <UploadCloud className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            
            <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1 text-center px-4">
              {isDragActive ? 'Drop to start analyzing' : 'Click or drag file to upload'}
            </h3>
            <p className="text-sm text-slate-500 mb-6 text-center">
              or click to browse from your computer
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <FileText className="w-4 h-4" />
              <span>Supports PDF only (Max 5MB)</span>
            </div>

            {error && (
              <div className="absolute bottom-4 flex items-center gap-2 text-red-500 text-sm font-medium">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center w-full p-8 border border-slate-200 rounded-2xl bg-white shadow-sm"
          >
            {isUploading ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
                <h3 className="text-lg font-semibold text-slate-800">Analyzing Resume...</h3>
                <p className="text-sm text-slate-500 mt-2">Extracting skills and evaluating ATS score</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Upload Complete!</h3>
                <p className="text-sm text-slate-500 mt-2 mb-6 text-center">
                  Successfully processed <span className="font-medium text-slate-700">{file.name}</span>
                </p>
                <button 
                  onClick={() => setFile(null)}
                  className="px-6 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                >
                  Upload Another Resume
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResumeUpload;
