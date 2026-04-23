import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

const Roadmap = ({ roadmap }) => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-display font-bold text-white mb-0">Mastery Roadmap</h2>
      <div className="relative space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
        {roadmap?.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative pl-10"
          >
            <div className="absolute left-0 top-1 p-1 bg-slate-900 rounded-full z-10">
              <CheckCircle2 className="text-primary w-5 h-5" />
            </div>
            <div className="glass-panel-elevated p-6 rounded-2xl tonal-border space-y-3">
              <h3 className="text-xl font-bold text-white">Step {i+1}: {step.step}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              {step.resources && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {step.resources.map((res, ri) => (
                    <span key={ri} className="px-3 py-1 bg-primary/10 text-primary text-[0.6rem] font-bold rounded-full uppercase">
                      {res}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Roadmap;
