import React from "react";
import { motion } from "framer-motion";
import { Loader2, Mic, Upload, BookOpen, Timer, XCircle } from "lucide-react";

const StudyEngine = ({ 
  notes, 
  setNotes, 
  handleGenerate, 
  loading, 
  error, 
  isGlow, 
  wordCount, 
  readTime 
}) => {
  return (
    <div className="lg:col-span-5 space-y-8">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`glass-panel p-8 rounded-[2rem] ai-glow ${isGlow ? 'ai-glow-active' : ''}`}
      >
        <div className="flex justify-between items-center mb-6">
          <span className="label-elite">Study Engine v3.0</span>
          <span className="flex items-center gap-2 text-[0.7rem] text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" /> AI READY
          </span>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste raw data here to begin transformation..."
          className="w-full h-64 bg-transparent text-slate-200 text-lg leading-relaxed placeholder:text-slate-700 outline-none resize-none no-border"
        />

        {notes.trim() && (
          <div className="flex gap-4 mt-2 mb-4">
            <span className="text-[0.65rem] text-slate-600 flex items-center gap-1">
              <BookOpen size={10} /> {wordCount} words
            </span>
            <span className="text-[0.65rem] text-slate-600 flex items-center gap-1">
              <Timer size={10} /> ~{readTime} min read
            </span>
          </div>
        )}

        <div className="mt-4 flex gap-4">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`flex-1 py-5 rounded-2xl flex items-center justify-center gap-2 font-display font-bold text-white transition-all shadow-2xl ${
              loading 
              ? "bg-slate-800 scale-[0.98] opacity-50" 
              : "bg-gradient-to-br from-primary to-secondary hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:-translate-y-0.5 active:scale-[0.98]"
            }`}
          >
            {loading ? <Loader2 className="animate-spin" /> : "TRANSFORM NOW"}
          </button>
          
          <button 
            title="Voice Input (Coming Soon)"
            className="p-5 glass-panel-elevated rounded-2xl text-slate-400 hover:text-primary transition-all"
          >
            <Mic size={24} />
          </button>
        </div>
        
        {error && <p className="mt-4 text-red-400 text-xs flex items-center gap-2"><XCircle size={14} /> {error}</p>}
      </motion.div>

      <div className="p-8 glass-panel rounded-[2rem] border-dashed border-2 border-white/5 flex flex-col items-center justify-center text-center opacity-70 group hover:opacity-100 transition-all cursor-not-allowed">
        <Upload className="text-slate-600 mb-4 group-hover:text-primary transition-colors" />
        <h4 className="text-slate-400 font-bold text-sm">Automated PDF Parsing</h4>
        <p className="text-slate-600 text-[0.7rem] mt-2 italic px-8">Upload large documents for batch revision. (Coming in v3.1)</p>
      </div>
    </div>
  );
};

export default StudyEngine;
