import { motion } from "framer-motion";
import { Search, BarChart3, FileText, Zap, Shield, Target } from "lucide-react";

function Features() {
  const features = [
    {
      icon: Search,
      title: "Deep Keyword Analysis",
      description: "Our AI scans your resume against millions of data points to ensure you have the exact keywords recruiters are looking for."
    },
    {
      icon: BarChart3,
      title: "ATS Compatibility Score",
      description: "Find out exactly how an Applicant Tracking System sees your resume with an accurate, actionable 1-100 score."
    },
    {
      icon: Target,
      title: "Precision Tailoring",
      description: "Get pinpoint recommendations on which sections to expand, what action verbs to use, and how to quantify your impact."
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "No more waiting days for human reviews. Get a comprehensive, enterprise-grade analysis in under 5 seconds."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is strictly confidential. We analyze your document in memory and do not store your personal information."
    },
    {
      icon: FileText,
      title: "Format Validation",
      description: "Ensure your layout, margins, and section headings pass the strict parsing rules of major ATS software like Workday and Taleo."
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/50 text-blue-700 text-sm font-semibold mb-4 border border-blue-200/50">
            <Zap className="w-4 h-4 fill-current"/> Cutting edge capabilities
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">get hired</span></h2>
          <p className="text-lg text-slate-600">Powerful AI features designed specifically to bypass robot filters and impress human recruiters.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i} 
                className="group p-8 bg-white border border-slate-200 hover:border-blue-200 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-slate-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 shadow-sm border border-slate-100 group-hover:border-blue-600">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {f.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;