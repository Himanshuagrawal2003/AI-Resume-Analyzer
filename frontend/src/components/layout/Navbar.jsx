import { Sparkles, Loader2, UploadCloud, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import axios from "axios";

function Navbar({ isDashboard = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const handleNavClick = (e, targetId) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/${targetId}`;
    } else {
      e.preventDefault();
      const element = document.querySelector(targetId);
      if (element) {
        // Calculate exact position minus fixed nav height (80px)
        const y = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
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
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/resume/upload`, formData, {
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
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-md shadow-blue-500/20">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <Link to="/" className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight hover:opacity-80 transition-opacity">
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

        <div className="flex items-center gap-2 sm:gap-4">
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
            className="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-full transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-blue-500/30 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                <span className="hidden sm:inline">Uploading...</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">{isDashboard ? "Upload New Resume" : "Analyze Resume"}</span>
                <span className="sm:hidden">{isDashboard ? "Upload" : "Analyze"}</span>
              </>
            )}
          </button>

          {!isDashboard && (
            <button
              className="md:hidden p-1.5 text-slate-600 hover:text-blue-600 focus:outline-none rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {!isDashboard && isMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-lg md:hidden">
          <div className="flex flex-col px-6 py-4 space-y-2 text-sm font-semibold text-slate-600">
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="block hover:text-blue-600 transition-colors py-2 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-3 rounded-lg">
              Features
            </a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="block hover:text-blue-600 transition-colors py-2 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-3 rounded-lg">
              How it Works
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar;