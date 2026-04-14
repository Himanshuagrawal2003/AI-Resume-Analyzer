import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileType, CheckCircle, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ResumeUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file');
        return;
      }

      setError(null);
      setIsUploading(true);
      const formData = new FormData();
      formData.append('resume', file);

      try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/resume/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        if (response.data.success) {
          navigate('/score', { state: { resumeData: response.data.data } });
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Error uploading file');
      } finally {
        setIsUploading(false);
      }
    }
  }, [navigate]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: isUploading
  });

  return (
    <div className="w-full max-w-xl mx-auto">
      <div 
        {...getRootProps()} 
        className={`group relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 backdrop-blur-sm
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50/50 scale-105 shadow-xl shadow-blue-500/10' 
            : 'border-slate-300/50 bg-white/40 hover:bg-white/60 hover:border-blue-400 hover:shadow-lg'
          }
          ${isUploading ? 'opacity-80 pointer-events-none' : 'cursor-pointer'}
        `}
      >
        <div className="p-10 md:p-12 text-center flex flex-col items-center flex-1 w-full justify-center relative z-10">
          <input {...getInputProps()} />
          
          <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mb-6 md:mb-8 transition-all duration-500
            ${isDragActive ? 'bg-blue-600 scale-110 shadow-lg shadow-blue-500/30' : 'bg-white shadow-xl shadow-slate-200/50 group-hover:scale-110 group-hover:bg-blue-50'}
          `}>
             {isUploading ? (
               <Loader2 className="w-10 h-10 md:w-12 md:h-12 text-blue-600 animate-spin" />
             ) : isDragActive ? (
               <Upload className="w-10 h-10 md:w-12 md:h-12 text-white" />
             ) : (
               <FileType className="w-10 h-10 md:w-12 md:h-12 text-blue-600" />
             )}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 md:mb-3 tracking-tight">
            {isUploading ? "Uploading Resume..." : isDragActive ? "Drop Resume Here" : "Upload your resume"}
          </h3>
          
          <p className="text-base md:text-lg text-slate-500 font-medium max-w-xs leading-relaxed">
            {isUploading 
              ? "Please wait while we securely process your document."
              : "Drag & drop your PDF here, or click to browse files."
            }
          </p>

          {!isUploading && (
            <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-slate-100/80 rounded-full">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">PDF ONLY. MAX 5MB</span>
            </div>
          )}
        </div>
      </div>
      
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-center">
          <p className="text-sm font-semibold text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;
