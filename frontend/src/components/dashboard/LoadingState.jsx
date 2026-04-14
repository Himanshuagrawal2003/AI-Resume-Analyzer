import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, CircleDashed, Loader2 } from 'lucide-react';

const steps = [
  "Parsing your resume",
  "Analyzing your experience",
  "Extracting your skills",
  "Generating recommendations"
];

function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length ? prev + 1 : prev));
    }, 1000); // Progress every second
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-6 lg:gap-8 items-start">
      
      {/* Left Sidebar Map - Skeleton */}
      <div className="w-full lg:w-80 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm opacity-50 flex flex-col items-center">
        <div className="w-32 h-6 bg-slate-200 rounded-md mb-8 animate-pulse"></div>
        
        {/* Skeleton Guage */}
        <div className="relative w-40 h-20 overflow-hidden mb-4">
           <div className="w-40 h-40 border-[20px] border-slate-200 rounded-full animate-pulse"></div>
        </div>
        <div className="w-16 h-4 bg-slate-200 rounded-md mb-12 animate-pulse"></div>

        {/* Skeleton List */}
        <div className="w-full space-y-6 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex justify-between items-center w-full">
              <div className="w-24 h-4 bg-slate-200 rounded-md animate-pulse"></div>
              <div className="w-10 h-6 bg-slate-200 rounded-full animate-pulse"></div>
            </div>
          ))}
        </div>

        {/* Skeleton Button */}
        <div className="w-full h-12 bg-slate-200 rounded-xl animate-pulse"></div>
      </div>

      {/* Right Main Panel - Active Pipeline Checklist */}
      <div className="flex-1 w-full bg-[#EEF2F9] rounded-3xl p-10 md:p-14 border border-slate-200">
        <div className="max-w-md">
          <div className="space-y-8">
            {steps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isActive = index === currentStep;

              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex-shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-indigo-500" />
                    ) : isActive ? (
                      <div className="relative w-6 h-6 flex items-center justify-center">
                        <CircleDashed className="w-6 h-6 text-indigo-400 animate-spin absolute" />
                      </div>
                    ) : (
                      <CircleDashed className="w-6 h-6 text-slate-300" />
                    )}
                  </div>
                  <span className={`text-xl font-medium ${isCompleted ? 'text-slate-800' : isActive ? 'text-slate-800' : 'text-slate-400'}`}>
                    {step}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {currentStep >= steps.length && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-slate-200 flex items-center gap-3 text-slate-600 shadow-sm"
            >
              <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
              <span className="font-semibold text-sm">Applying AI models to generate final score...</span>
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
}

export default LoadingState;
