import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { TypeAnimation } from 'react-type-animation';
import { fadeIn, staggerContainer } from "../../utils/animations";
import ResumeUpload from "../analyzer/ResumeUpload";

function HeroSection() {
    const navigate = useNavigate();

    const handleUploadSuccess = (data) => {
        navigate('/score', { state: { resumeData: data } });
    };

    return (
        <section className="relative flex items-center min-h-[90vh] pt-28 pb-8 px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="text-center lg:text-left">
                    <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-6 leading-tight text-slate-900">
                        Beat the ATS and land your <br className="hidden lg:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            dream job</span>
                    </motion.h1>

                    <motion.p variants={fadeIn} className="text-base sm:text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0">
                        Upload your resume for a free, instant AI analysis. We'll score it against rigorous ATS standards, extract your core skills, and give you actionable feedback to improve.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative w-full max-w-lg mx-auto lg:max-w-none"
                >
                    {/* Background Ambient Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100/50 to-indigo-100/50 rounded-full blur-3xl -z-10 pointer-events-none"></div>

                    <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-indigo-900/10 border border-white p-2 relative z-10">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-b-full"></div>
                        <div className="bg-slate-50/80 rounded-[1.5rem] border border-slate-100 p-4 sm:p-6 lg:p-8">
                            <ResumeUpload onUploadSuccess={handleUploadSuccess} />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}

export default HeroSection