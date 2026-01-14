import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Shield, ArrowRight } from "lucide-react";

export default function Home({ lang }) {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-200/50 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto px-6 py-20 relative z-10"
      >
        <div className="text-center mb-20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-white font-black text-4xl mb-8 mx-auto shadow-2xl shadow-slate-900/20 rotate-6"
          >
            J
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight premium-gradient-text leading-[1.1]">
            Legal Intelligence<br />Redefined.
          </h1>
          <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed text-balance text-center">
            Empowering your practice with next-generation AI tools for contract creation and secure document redaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/screen/contract-creation" className="group">
            <motion.div
              whileHover={{ y: -8 }}
              className="glass-card h-full p-8 rounded-[2rem] flex flex-col items-start transition-all hover:bg-white/90 hover:border-indigo-200/50"
            >
              <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl shadow-slate-900/20">
                <FileText size={32} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Contract Creation</h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-8">Draft professional legal agreements in seconds with our AI-powered drafting wizard.</p>
              <div className="mt-auto flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                Initialize Workbench <ArrowRight size={18} />
              </div>
            </motion.div>
          </Link>

          <Link to="/screen/redaction" className="group">
            <motion.div
              whileHover={{ y: -8 }}
              className="glass-card h-full p-8 rounded-[2rem] flex flex-col items-start transition-all hover:bg-white/90 hover:border-slate-300"
            >
              <div className="w-16 h-16 bg-white border-2 border-slate-900 text-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield size={32} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Redaction Module</h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-8">Securely identify and mask PII (Personally Identifiable Information) with local processing.</p>
              <div className="mt-auto flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                Secure Document <ArrowRight size={18} />
              </div>
            </motion.div>
          </Link>
        </div>


        <div className="mt-24 pt-12 border-t border-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">JurisAI Systems v2.0</div>
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Global Ledger Active
            </div>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 italic font-medium">
            Confidential & Secure Legal Environment
          </div>
        </div>
      </motion.div>
    </div>
  );
}
