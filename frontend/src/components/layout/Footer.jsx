import { Sparkles, Twitter, Linkedin, Github } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-extrabold text-slate-900 tracking-tight">ResumeAI</span>
                        </div>
                        <p className="text-slate-500 leading-relaxed max-w-sm mb-6 font-medium">
                            Empowering job seekers with cutting-edge AI analysis. Beat the ATS, optimize your content, and land your dream job faster.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-100"><Twitter className="w-4 h-4" /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-100"><Linkedin className="w-4 h-4" /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-slate-100"><Github className="w-4 h-4" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Product</h4>
                        <ul className="space-y-4 text-sm font-medium text-slate-500">
                            <li><a href="#features" className="hover:text-blue-600 transition-colors">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a></li>
                            <li><Link to="/" className="hover:text-blue-600 transition-colors">ATS Scanner</Link></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm font-medium text-slate-500">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm font-medium text-slate-400">
                        © {new Date().getFullYear()} ResumeAI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                        Made By Himanshu for job seekers
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;