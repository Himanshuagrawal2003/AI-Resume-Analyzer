import { motion } from "framer-motion";
import { UploadCloud, Cpu, FileCheck } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: UploadCloud,
      title: "Upload Your Resume",
      description: "Simply drop your PDF into our secure engine. It's instantly prepared for deep semantic parsing."
    },
    {
      icon: Cpu,
      title: "AI Engine Analyzes",
      description: "Our Gemini-powered engine mimics top-tier ATS software to extract skills and evaluate formatting."
    },
    {
      icon: FileCheck,
      title: "Get Actionable Insights",
      description: "Receive a comprehensive score along with specific, section-by-section advice on what to fix."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">How it works</h2>
          <p className="text-lg text-slate-600">Three simple steps to significantly boost your employer callback rate.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative mt-16 md:mt-0">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[48px] left-[16%] right-[16%] h-1 bg-gradient-to-r from-blue-50 via-indigo-100 to-blue-50 z-0 rounded-full"></div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                key={i} 
                className="relative z-10 text-center flex flex-col items-center group"
              >
                {/* Huge Step Number Background */}
                <div className="absolute -top-10 md:-top-16 left-1/2 -translate-x-1/2 text-[120px] md:text-[160px] font-black text-slate-50 -z-10 leading-none select-none transition-transform duration-500 group-hover:scale-110 group-hover:text-blue-50/50">
                  {i + 1}
                </div>

                <div className="w-24 h-24 bg-white border-4 border-slate-50 shadow-xl shadow-blue-900/5 rounded-full flex items-center justify-center text-blue-600 mb-8 relative transition-transform duration-300 group-hover:-translate-y-2">
                  <div className="absolute inset-0 rounded-full bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Icon className="w-10 h-10 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  
                  {/* Small connection dot logic (don't show on last item) */}
                  {i !== steps.length - 1 && (
                    <div className="hidden md:flex absolute -right-[calc(50vw/3-70px)] lg:-right-[calc((1280px-48px)/3/2-24px)] top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-200 rounded-full border-4 border-white z-20"></div>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 transition-colors duration-300 group-hover:text-blue-700">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;