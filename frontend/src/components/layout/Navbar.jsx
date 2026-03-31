import { Sparkles, Loader2, UploadCloud } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";

function Navbar({ isDashboard = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleNavClick = (e, targetId) => {
    if (location.pathname !== '/') {
      window.location.href = `/${targetId}`;
    } else {
      e.preventDefault();
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleNavUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await axios.post('http://localhost:5000/api/resume/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        navigate('/score', { state: { resumeData: response.data.data } });
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload resume. Please try again.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Reset input
      }
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-md shadow-blue-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <Link to="/" className="text-xl font-extrabold text-slate-800 tracking-tight hover:opacity-80 transition-opacity">
            ResumeAI
          </Link>
        </div>

        {!isDashboard && (
          <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600 items-center">
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="hover:text-blue-600 transition-colors relative group py-2">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full rounded-full"></span>
            </a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-blue-600 transition-colors relative group py-2">
              How it Works
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full rounded-full"></span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-4">
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleNavUpload}
            className="hidden"
            accept=".pdf,.doc,.docx"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="px-6 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-full transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-blue-500/30 transform hover:-translate-y-0.5 flex items-center justify-center min-w-[140px] gap-2 disabled:opacity-70 disabled:pointer-events-none"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-4 h-4" />
                <span>{isDashboard ? "Upload New Resume" : "Analyze Resume"}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar;