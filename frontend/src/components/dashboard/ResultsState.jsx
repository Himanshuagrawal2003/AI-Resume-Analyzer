import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ChevronDown, ChevronUp, MapPin, Target, Zap, AlertTriangle, Briefcase, Code } from 'lucide-react';

function ResultsState({ results }) {
  const [expandedCats, setExpandedCats] = useState({ CONTENT: true });

  const toggleCat = (catName) => {
    setExpandedCats(prev => ({ ...prev, [catName]: !prev[catName] }));
  };

  const handleDownloadReport = () => {
    const today = new Date().toISOString().split('T')[0];
    
    let htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Arial', sans-serif; color: #333; line-height: 1.6; max-width: 800px; margin: 0 auto; }
          h1 { color: #1E3A8A; text-align: center; border-bottom: 2px solid #E5E7EB; padding-bottom: 10px; }
          h2 { color: #2563EB; margin-top: 30px; border-bottom: 1px solid #E5E7EB; padding-bottom: 5px; }
          h3 { color: #4B5563; margin-top: 20px; text-transform: uppercase; }
          .score-box { background: #EEF2FF; padding: 15px; border-radius: 8px; text-align: center; font-size: 18px; font-weight: bold; margin: 20px 0; border: 1px solid #C7D2FE; }
          .issue-card { background: #FEF2F2; padding: 10px 15px; border-left: 4px solid #EF4444; margin-bottom: 15px; }
          .issue-title { font-weight: bold; color: #B91C1C; margin: 0 0 5px 0; }
          .issue-desc { margin: 0; font-size: 14px; }
          ul { margin-top: 5px; }
        </style>
      </head>
      <body>
        <h1>RESUME AI ANALYSIS REPORT</h1>
        <p style="text-align: center; color: #6B7280; font-size: 12px;">Generated on: ${today}</p>
        
        <div class="score-box">
          <span style="color: #6B7280;">ATS MATCH SCORE:</span> <span style="color: #1D4ED8; font-size: 24px;">${results.score}/100</span><br>
          <span style="font-size: 14px; font-weight: normal; color: #EF4444;">${results.issuesCount} Issues Found</span>
        </div>

        <h2>core competencies & market predictions</h2>
        
        <p><b>Detected Skills:</b> ${results.detectedSkills?.length ? results.detectedSkills.join(', ') : 'None detected'}</p>
        
        <p><b>Top Job Matches:</b></p>
        <ul>
          ${results.jobRecommendations?.length ? results.jobRecommendations.map(j => `<li>${j}</li>`).join('') : '<li>None predicted</li>'}
        </ul>

        <p><b>Missing Industry Skills:</b> <span style="color: #EF4444;">${results.skillGapAnalysis?.missing?.join(', ') || 'None'}</span></p>
        <p><b>Recruiter Advice:</b> <i>"${results.skillGapAnalysis?.advice || 'N/A'}"</i></p>

        <h2>detailed actionable feedback</h2>
    `;
    
    if (results.categories) {
      results.categories.forEach(cat => {
        const catIssues = cat.issues?.filter(i => i.hasIssue);
        if (catIssues && catIssues.length > 0) {
          htmlContent += `<h3>${cat.name}</h3>`;
          catIssues.forEach(i => {
            htmlContent += `
              <div class="issue-card">
                <p class="issue-title">⚠️ ${i.name}</p>
                <p class="issue-desc">${i.description || 'Review this section for formatting issues.'}</p>
              </div>
            `;
          });
        }
      });
    }

    if (results.issuesCount === 0) {
      htmlContent += `<p style="color: #10B981; font-weight: bold; text-align: center; margin-top: 40px;">✅ No structural or content issues found! Your resume is perfectly optimized.</p>`;
    }

    htmlContent += `</body></html>`;

    // Trigger download as .doc using application/msword type
    const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ResumeAI_Report_${today}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!results) return null;

  return (
    <div className="w-full flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
      
      {/* Left Sidebar (ATS Score & Categories) */}
      <div className="w-full lg:w-80 lg:sticky lg:top-28 bg-white rounded-3xl p-5 md:p-6 border border-slate-200 shadow-sm flex flex-col shrink-0 z-10">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-xl font-medium text-slate-700 mb-4">ATS Match Score</h2>
          
          <div className="relative w-40 h-20 overflow-hidden mx-auto mb-2">
            {/* SVG Score Gauge */}
            <svg viewBox="0 0 200 100" className="w-full h-full drop-shadow-md">
              <path d="M 20 90 A 70 70 0 0 1 180 90" fill="none" stroke="#E2E8F0" strokeWidth="20" strokeLinecap="round" />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: results.score / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                d="M 20 90 A 70 70 0 0 1 180 90" 
                fill="none" 
                stroke="#F59E0B"
                strokeWidth="20" 
                strokeLinecap="round" 
                strokeDasharray="219.911" 
              />
            </svg>
            <div className="absolute bottom-4 w-full flex justify-center text-3xl font-bold text-amber-500">
              {results.score}<span className="text-lg text-amber-300">/100</span>
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium">{results.issuesCount} Issues</p>
        </div>

        {/* Categories List */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
          {results.categories?.map((cat, idx) => (
            <div key={idx} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
              <div 
                className="flex justify-between items-center cursor-pointer group"
                onClick={() => toggleCat(cat.name)}
              >
                <span className="text-xs font-bold text-slate-500 tracking-wider hover:text-slate-800 transition-colors uppercase">
                  {cat.name}
                </span>
                <div className="flex items-center gap-2">
                  <div className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    cat.score === 100 ? 'bg-green-100 text-green-700' :
                    cat.score ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {cat.score ? `${cat.score}%` : '??%'}
                  </div>
                  {expandedCats[cat.name] ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>
              
              {/* Sub-issues dropdown */}
              {expandedCats[cat.name] && cat.issues && cat.issues.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 space-y-3"
                >
                  {cat.issues.map((issue, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        {issue.hasIssue ? (
                          <X className="w-4 h-4 text-red-500 stroke-[3]" />
                        ) : (
                          <Check className="w-4 h-4 text-green-500 stroke-[3]" />
                        )}
                        <span className="text-sm font-medium text-slate-700">{issue.name}</span>
                      </div>
                      <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        issue.hasIssue ? 'border border-slate-200 text-slate-500' : 'bg-green-100 border border-green-200 text-green-600'
                      }`}>
                        {issue.hasIssue ? '1 Issue' : 'No issues'}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <button 
          onClick={handleDownloadReport}
          className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
        >
          Download Full Report
          <MapPin className="w-4 h-4" />
        </button>
      </div>

      {/* Right Main Panel (AI Pipeline Extracted Data) */}
      <div className="flex-1 w-full flex flex-col gap-6">
        
        {/* Core Analysis Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Detected Skills */}
          <div className="bg-white rounded-3xl p-5 md:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Code className="w-5 h-5"/>
              </div>
              <h3 className="text-lg font-bold text-slate-800">Skill Detection</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {results.detectedSkills?.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200">
                  {skill}
                </span>
              ))}
              {(!results.detectedSkills || results.detectedSkills.length === 0) && (
                <p className="text-slate-500 text-sm">No specific technical skills detected.</p>
              )}
            </div>
          </div>

          {/* Job Recommendations */}
          <div className="bg-white rounded-3xl p-5 md:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Briefcase className="w-5 h-5"/>
              </div>
              <h3 className="text-lg font-bold text-slate-800">Job Recommendations</h3>
            </div>
            <div className="space-y-3">
              {results.jobRecommendations?.map((job, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-purple-50/50 border border-purple-100 rounded-xl transition-transform hover:-translate-y-0.5 cursor-pointer">
                  <Target className="w-4 h-4 text-purple-600 shrink-0"/>
                  <span className="font-semibold text-slate-800 text-sm">{job}</span>
                </div>
              ))}
              {(!results.jobRecommendations || results.jobRecommendations.length === 0) && (
                <p className="text-slate-500 text-sm">Cannot predict suitable job roles from this text.</p>
              )}
            </div>
          </div>
        </div>

        {/* Skill Gap Analysis Full Width */}
        <div className="bg-white rounded-3xl p-5 md:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
          {/* Decorative warning accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-3xl rounded-full"></div>

          <div className="flex items-center gap-3 mb-6 relative">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5"/>
            </div>
            <h3 className="text-lg font-bold text-slate-800">Skill Gap Analysis</h3>
          </div>
          
          <div className="mb-6 relative">
            <p className="text-slate-600 font-medium mb-3 text-sm">Industry-standard skills missing from your resume:</p>
            <div className="flex flex-wrap gap-2">
              {results.skillGapAnalysis?.missing?.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-rose-50/80 text-rose-700 text-xs font-bold uppercase tracking-wider rounded-lg border border-rose-100 flex items-center gap-1.5">
                  <X className="w-3 h-3 stroke-[3]"/> {skill}
                </span>
              ))}
              {(!results.skillGapAnalysis?.missing || results.skillGapAnalysis.missing.length === 0) && (
                <p className="text-emerald-600 font-medium text-sm flex items-center gap-2">
                  <Check className="w-4 h-4"/> Your skill coverage looks exceptionally strong.
                </p>
              )}
            </div>
          </div>

          <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100/60 flex gap-4 relative">
            <Zap className="w-6 h-6 text-amber-500 shrink-0 mt-0.5"/>
            <div>
              <h4 className="font-bold text-amber-900 mb-1">Recruiter Advice</h4>
              <p className="text-amber-800/90 text-sm leading-relaxed font-medium">
                {results.skillGapAnalysis?.advice || "Ensure your resume clearly quantifies impact and displays modern industry technologies to bridge any potential gaps."}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Feedback Panel (Category Issues) */}
        <div className="bg-white rounded-3xl p-5 md:p-8 border border-slate-200 shadow-sm mt-2">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold text-slate-800">Actionable Feedback</h3>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">{results.issuesCount} Issues</span>
          </div>

          <div className="space-y-6">
            {results.categories?.filter(c => c.issues && c.issues.some(i => i.hasIssue)).map((cat, idx) => (
              <div key={idx} className="border-l-2 border-slate-200 pl-4 py-1">
                <h4 className="text-sm font-bold text-slate-400 tracking-wider uppercase mb-4">{cat.name}</h4>
                <div className="space-y-4">
                  {cat.issues.filter(i => i.hasIssue).map((issue, i) => (
                    <div key={i} className="bg-slate-50/50 rounded-xl p-4 border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <X className="w-4 h-4 text-red-500 stroke-[3]" />
                        <h5 className="font-semibold text-slate-800">{issue.name}</h5>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed ml-6">
                        {issue.description || "Review this section of your resume to ensure it meets industry standards."}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            {/* Empty state if no issues */}
            {results.issuesCount === 0 && (
              <div className="p-6 text-center bg-emerald-50 rounded-2xl border border-emerald-100">
                <Check className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
                <h4 className="font-bold text-emerald-800 mb-1">Perfect Score!</h4>
                <p className="text-emerald-700 text-sm">We couldn't find any structural or content issues with your resume.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default ResultsState;
