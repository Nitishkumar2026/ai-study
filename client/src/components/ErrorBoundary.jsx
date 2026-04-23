import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Critical Runtime Error:", error, errorInfo);
  }

  handleReset = () => {
    localStorage.removeItem("study_history_elite");
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0E1A] flex flex-col items-center justify-center p-8 text-center">
          <div className="glass-panel p-12 rounded-[3rem] max-w-lg space-y-8 tonal-border shadow-2xl">
            <div className="flex justify-center">
              <div className="p-6 bg-red-500/10 rounded-full">
                <AlertTriangle className="text-red-500 w-16 h-16" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-3xl font-display font-bold text-white mb-0 uppercase tracking-tighter">
                System Safeguard Triggered
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed">
                A runtime exception was intercepted. To prevent a blank screen, the safety layer has paused execution. This is usually caused by corrupted history data.
              </p>
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <button
                onClick={() => window.location.reload()}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/80 transition-all shadow-xl"
              >
                <RefreshCcw size={18} /> ATTEMPT RECOVERY
              </button>
              
              <button
                onClick={this.handleReset}
                className="w-full py-4 glass-panel-elevated text-red-400 font-bold rounded-2xl text-xs uppercase tracking-widest hover:bg-red-500/10 transition-all"
              >
                Wipe Local History & Reset
              </button>
            </div>

            <div className="text-[0.6rem] text-slate-800 font-mono text-left bg-black/20 p-4 rounded-xl overflow-hidden">
              ERROR: {this.state.error?.message || "Unknown segmentation fault"}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
