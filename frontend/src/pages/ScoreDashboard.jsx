import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import { useLocation, Navigate } from 'react-router-dom';
import LoadingState from '../components/dashboard/LoadingState';
import ResultsState from '../components/dashboard/ResultsState';
import axios from 'axios';

function ScoreDashboard() {
  const location = useLocation();
  const resumeData = location.state?.resumeData; 

  const [isLoading, setIsLoading] = useState(true);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if(!resumeData || !resumeData.extracted_text) return;
    
    // Instantly switch back to Loading state for seamless consecuitive uploads
    setIsLoading(true);
    setAnalysisResults(null);
    setError(null);

    // Call our new analyze endpoint
    const fetchAnalysis = async () => {
      try {
        const response = await axios.post('http://localhost:5000/api/resume/analyze', {
          text: resumeData.extracted_text,
          resumeId: resumeData.id
        });

        if (response.data.success) {
          // Delay just slightly so the user sees the cool loading animation even if Gemini is fast
          setTimeout(() => {
            setAnalysisResults(response.data.data);
            setIsLoading(false);
          }, 3000);
        }
      } catch (err) {
        console.error(err);
        
        if (err.response?.data?.fakeFallback) {
          setTimeout(() => {
             setAnalysisResults({
              score: 67,
              issuesCount: 3,
              detectedSkills: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS", "Git"],
              skillGapAnalysis: {
                missing: ["TypeScript", "Node.js", "Jest/Testing", "Docker"],
                advice: "Consider highlighting full-stack capabilities and testing frameworks to qualify for Senior roles."
              },
              jobRecommendations: ["Frontend Developer", "React Engineer", "UI Developer"],
              categories: [
                {
                  name: "CONTENT", score: 60, status: 'warning', issues: [
                    { name: "ATS Parse Rate", hasIssue: false, description: "Your resume text was easily readable by standard tracking systems." },
                    { name: "Quantifying Impact", hasIssue: true, description: "Most of your bullet points lack measurable metrics. Add numbers, percentages, or dollar amounts to demonstrate the true scale of your achievements." },
                    { name: "Repetition", hasIssue: true, description: "You used the action verb 'Managed' 6 times. Try varying your vocabulary with words like 'Orchestrated', 'Directed', or 'Spearheaded' to keep the recruiter engaged." },
                    { name: "Action Verbs", hasIssue: true, description: "Some bullet points start with weak phrases like 'Responsible for'. Always start with a strong action verb." }
                  ]
                },
                { name: "SECTIONS", score: 100, status: 'success', issues: [] },
                { name: "ATS ESSENTIALS", score: 83, status: 'warning', issues: [] },
                { name: "TAILORING", score: null, status: 'unknown', issues: [] }
              ]
            });
            setIsLoading(false);
            // Notify user about API Key
            alert("No API Key found! Showing mock data. Please add GEMINI_API_KEY to backend/.env");
          }, 3500);
        } else {
           setError(err.response?.data?.message || "Failed to analyze resume");
           setIsLoading(false);
        }
      }
    };

    fetchAnalysis();

  }, [resumeData]);

  if (!resumeData) {
    // If user goes to /score directly without uploading
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col font-sans">
      <Navbar isDashboard={true} />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex-1 flex justify-center w-full max-w-7xl mx-auto">
        {isLoading ? (
          <LoadingState />
        ) : error ? (
           <div className="text-center mt-20">
             <h2 className="text-2xl text-red-600 font-bold mb-4">Analysis Failed</h2>
             <p className="text-slate-600">{error}</p>
             <button onClick={() => window.location.href='/'} className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-full shadow-lg font-medium hover:bg-blue-700 transition-colors">Start Over</button>
           </div>
        ) : (
          <ResultsState results={analysisResults} fileData={resumeData} />
        )}
      </div>
    </div>
  );
}

export default ScoreDashboard;
