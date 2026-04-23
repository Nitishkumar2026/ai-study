import React from "react";
import { Zap, User } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full max-w-7xl px-8 py-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-secondary/20 rounded-xl glass-panel tonal-border">
          <Zap className="text-secondary w-6 h-6" />
        </div>
        <h1 className="text-2xl font-display font-bold tracking-tight text-white mb-0">
          Lumines<span className="text-primary italic">cent</span>
        </h1>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
        <a href="#" className="hover:text-white transition-colors">Library</a>
        <a href="#" className="hover:text-white transition-colors">Insights</a>
        <a href="#" className="hover:text-white transition-colors">Enterprise</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden sm:flex items-center gap-2 p-2 px-4 glass-panel-elevated rounded-full label-elite hover:bg-white/10 transition-all">
          <User size={14} /> Profile
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
