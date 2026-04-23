import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { jsPDF } from "jspdf";
import { 
  Sparkles, 
  ListChecks, 
  Loader2, 
  CheckCircle2, 
  XCircle,
  Trash2,
  Copy,
  Download,
  RotateCcw,
  Award,
  BrainCircuit,
  MessageSquareQuote,
  Check,
  Layout,
  Network,
  Map
} from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import StudyEngine from "./components/StudyEngine";
import MindMap from "./components/MindMap";
import Roadmap from "./components/Roadmap";

const API_URL = `${window.location.protocol}//${window.location.hostname}:3000/api/generate`;

function App() {
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("summary");
  const [isGlow, setIsGlow] = useState(false);

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Flashcard State
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Copy State
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("study_history_elite");
      if (saved) setHistory(JSON.parse(saved));
    } catch (err) {
      console.error("Failed to parse history:", err);
      setHistory([]);
    }
  }, []);

  const saveToHistory = (data) => {
    if (!data || !data.summary) return;
    
    const entry = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      preview: (data.summary || "").substring(0, 40) + "...",
      full: data
    };
    const newHistory = [entry, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem("study_history_elite", JSON.stringify(newHistory));
  };

  const handleGenerate = async () => {
    if (!notes.trim()) {
      setError("Please paste some notes first!");
      return;
    }
    setLoading(true);
    setIsGlow(true);
    setError("");
    setResult(null);
    setSelectedAnswers({});
    setShowQuizResults(false);
    setQuizScore(0);
    setCurrentFlashcard(0);
    setIsFlipped(false);

    try {
      const response = await axios.post(API_URL, { notes });
      const data = response.data;
      
      if (data && data.summary && data.key_points) {
        setResult(data);
        saveToHistory(data);
      } else {
        setError("AI returned incomplete data. Please try again.");
      }
    } catch (err) {
      setError("Engine offline. Verify Groq API Key and internet connection.");
      console.error("Generator Error:", err);
    } finally {
      setLoading(false);
      setIsGlow(false);
    }
  };

  // Quiz Logic
  const handleQuizAnswer = (questionIndex, option) => {
    if (showQuizResults) return;
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: option }));
  };

  const submitQuiz = () => {
    if (!result?.quiz) return;
    let score = 0;
    result.quiz.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) score++;
    });
    setQuizScore(score);
    setShowQuizResults(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowQuizResults(false);
    setQuizScore(0);
  };

  // Copy Logic
  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Clipboard failed");
    }
  };

  // PDF Logic
  const downloadPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Luminescent - AI Study Pack", 20, 20);
    
    doc.setFontSize(16);
    doc.text("Summary", 20, 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const splitSummary = doc.splitTextToSize(result.summary, 170);
    doc.text(splitSummary, 20, 50);

    doc.addPage();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Key Points", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    result.key_points?.forEach((p, i) => {
      const lines = doc.splitTextToSize(`${i+1}. ${p}`, 170);
      doc.text(lines, 20, 30 + (i * 12));
    });

    if (result.roadmap) {
      doc.addPage();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("Mastery Roadmap", 20, 20);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      result.roadmap.forEach((step, i) => {
        doc.setFont("helvetica", "bold");
        doc.text(`Step ${i+1}: ${step.step}`, 20, 35 + (i * 25));
        doc.setFont("helvetica", "normal");
        const sLines = doc.splitTextToSize(step.description, 165);
        doc.text(sLines, 20, 42 + (i * 25));
      });
    }

    doc.save("Luminescent_Study_Pack.pdf");
  };

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const tabs = [
    { id: "summary", label: "SUMMARY", icon: Sparkles },
    { id: "key_points", label: "KEY POINTS", icon: ListChecks },
    { id: "mind_map", label: "MIND MAP", icon: Network },
    { id: "roadmap", label: "ROADMAP", icon: Map },
    { id: "quiz", label: "QUIZ", icon: BrainCircuit },
    { id: "flashcards", label: "FLASHCARDS", icon: RotateCcw },
    { id: "interview", label: "INTERVIEW", icon: MessageSquareQuote },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Navbar />

      <main className="w-full max-w-7xl px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <StudyEngine 
          notes={notes}
          setNotes={setNotes}
          handleGenerate={handleGenerate}
          loading={loading}
          error={error}
          isGlow={isGlow}
          wordCount={wordCount}
          readTime={readTime}
        />

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !loading ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-[600px] flex flex-col items-center justify-center space-y-8"
              >
                <div className="relative">
                  <Layout className="w-32 h-32 text-slate-800" />
                  <motion.div 
                    animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-slate-800 rounded-full" 
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-display font-bold text-slate-700">Waiting for Data</h3>
                  <p className="text-slate-800 max-w-xs mx-auto mt-2">The AI knowledge pack will generate here once you begin.</p>
                </div>
              </motion.div>
            ) : loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-[600px] flex flex-col items-center justify-center space-y-8"
              >
                 <div className="p-10 bg-primary/10 rounded-full animate-pulse">
                    <Loader2 className="w-16 h-16 text-primary animate-spin" />
                 </div>
                 <div className="text-center">
                    <h3 className="text-2xl font-display font-bold text-primary italic uppercase tracking-widest">Generating Insights</h3>
                    <p className="text-slate-500 mt-2">Groq Engine is processing your notes...</p>
                 </div>
              </motion.div>
            ) : result ? (
              <motion.div 
                key="content"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex gap-2 p-1.5 glass-panel rounded-2xl flex-wrap">
                    {tabs.map((tab) => {
                      const hasData = result[tab.id] || (tab.id === 'summary' && result.summary);
                      if (!hasData) return null;
                      
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-4 py-3 rounded-xl text-[0.65rem] font-bold label-elite transition-all flex items-center gap-1.5 ${
                            activeTab === tab.id 
                            ? "bg-primary text-white shadow-xl" 
                            : "text-slate-500 hover:text-slate-200"
                          }`}
                        >
                          <tab.icon size={12} /> {tab.label}
                        </button>
                      );
                    })}
                  </div>
                  
                  <div className="flex gap-2">
                    <button onClick={() => handleCopy(result?.summary)} className="p-3 glass-panel-elevated rounded-xl text-slate-400 hover:text-primary hover:bg-primary/20 transition-all" title="Copy Summary">
                      {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                    </button>
                    <button onClick={downloadPDF} className="p-3 glass-panel-elevated rounded-xl text-primary hover:bg-primary/20 transition-all" title="Download PDF">
                      <Download size={18} />
                    </button>
                  </div>
                </div>

                <div className="glass-panel p-10 rounded-[3rem] min-h-[500px] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -z-1" />
                  
                  {activeTab === "summary" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="flex items-center gap-3">
                        <Sparkles className="text-primary" />
                        <h2 className="text-3xl font-display font-bold text-white mb-0">Core Extraction</h2>
                      </div>
                      <p className="text-slate-300 text-xl leading-relaxed font-light">
                        {result?.summary}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "key_points" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h2 className="text-3xl font-display font-bold text-white">Systemic Insights</h2>
                      <div className="space-y-4">
                        {result?.key_points?.map((p, i) => (
                          <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-3xl glass-panel-elevated tonal-border flex gap-6 hover:translate-x-2 transition-transform cursor-default"
                          >
                            <span className="text-primary font-display font-black text-2xl opacity-40">0{i+1}</span>
                            <p className="text-slate-200 text-lg">{p}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "mind_map" && <MindMap chart={result.mind_map} />}
                  {activeTab === "roadmap" && <Roadmap roadmap={result.roadmap} />}

                  {activeTab === "quiz" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      <div className="flex items-center justify-between">
                        <h2 className="text-3xl font-display font-bold text-white">Active Recall</h2>
                        {showQuizResults && (
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel-elevated">
                              <Award className={`${quizScore >= (result?.quiz?.length || 0) / 2 ? 'text-green-400' : 'text-red-400'}`} size={20} />
                              <span className="text-white font-bold text-lg">{quizScore}/{result?.quiz?.length || 0}</span>
                            </div>
                            <button onClick={resetQuiz} className="p-2 px-4 glass-panel-elevated rounded-xl text-primary hover:bg-primary/20 transition-all text-xs font-bold flex items-center gap-1">
                              <RotateCcw size={14} /> RETRY
                            </button>
                          </div>
                        )}
                      </div>

                      {showQuizResults && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                          className={`p-6 rounded-2xl text-center ${
                            quizScore >= (result?.quiz?.length || 0) ? 'bg-green-500/10 border border-green-500/20' 
                            : quizScore >= (result?.quiz?.length || 0) / 2 ? 'bg-yellow-500/10 border border-yellow-500/20'
                            : 'bg-red-500/10 border border-red-500/20'
                          }`}
                        >
                          <p className="text-2xl font-bold font-display text-white">
                            {quizScore >= (result?.quiz?.length || 0) ? "🏆 Perfect Score!" 
                            : quizScore >= (result?.quiz?.length || 0) / 2 ? "👍 Good Job!" 
                            : "📚 Keep Studying!"}
                          </p>
                        </motion.div>
                      )}

                      {result?.quiz?.map((q, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="space-y-4">
                          <p className="text-white text-lg font-semibold opacity-90">{i+1}. {q.question}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q?.options?.map((opt, oi) => {
                              const isSelected = selectedAnswers[i] === opt;
                              const isCorrect = opt === q.answer;
                              let btnClass = "p-4 rounded-2xl glass-panel-elevated text-left text-slate-300 hover:text-white hover:bg-primary/10 transition-all text-sm font-medium cursor-pointer";
                              if (showQuizResults) {
                                if (isCorrect) btnClass = "p-4 rounded-2xl text-left text-sm font-medium bg-green-500/20 border border-green-500/30 text-green-200";
                                else if (isSelected) btnClass = "p-4 rounded-2xl text-left text-sm font-medium bg-red-500/20 border border-red-500/30 text-red-200";
                                else btnClass = "p-4 rounded-2xl glass-panel-elevated text-left text-slate-500 text-sm font-medium opacity-50";
                              } else if (isSelected) btnClass = "p-4 rounded-2xl text-left text-sm font-medium bg-primary/20 border border-primary/30 text-white";
                              
                              return (
                                <button key={oi} onClick={() => handleQuizAnswer(i, opt)} className={btnClass}>
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      ))}

                      {!showQuizResults && (
                        <button onClick={submitQuiz} disabled={Object.keys(selectedAnswers).length < (result?.quiz?.length || 0)}
                          className="w-full py-4 rounded-2xl font-bold font-display text-white bg-gradient-to-r from-green-500 to-emerald-600 transition-all"
                        >
                          SUBMIT ANSWERS
                        </button>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "flashcards" && result?.flashcards && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      <div className="flex items-center justify-between">
                        <h2 className="text-3xl font-display font-bold text-white">Flashcards</h2>
                        <span className="text-slate-500 text-sm font-bold">{currentFlashcard + 1} / {result.flashcards.length}</span>
                      </div>
                      <div onClick={() => setIsFlipped(!isFlipped)} className="cursor-pointer perspective-[1000px] h-[300px]">
                        <motion.div animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.6, type: "spring" }} className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
                          <div className="absolute inset-0 glass-panel-elevated rounded-[2rem] p-10 flex flex-col items-center justify-center text-center backface-hidden" style={{ backfaceVisibility: "hidden" }}>
                            <p className="text-white text-2xl font-bold font-display">{result.flashcards[currentFlashcard]?.front}</p>
                          </div>
                          <div className="absolute inset-0 glass-panel-elevated rounded-[2rem] p-10 flex flex-col items-center justify-center text-center bg-primary/5" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                            <p className="text-slate-200 text-xl">{result.flashcards[currentFlashcard]?.back}</p>
                          </div>
                        </motion.div>
                      </div>
                      <div className="flex justify-center gap-4">
                        <button onClick={() => { setCurrentFlashcard(Math.max(0, currentFlashcard - 1)); setIsFlipped(false); }} disabled={currentFlashcard === 0} className="px-8 py-3 glass-panel-elevated rounded-xl text-slate-300 font-bold disabled:opacity-30">← Previous</button>
                        <button onClick={() => { setCurrentFlashcard(Math.min(result.flashcards.length - 1, currentFlashcard + 1)); setIsFlipped(false); }} disabled={currentFlashcard === result.flashcards.length - 1} className="px-8 py-3 glass-panel-elevated rounded-xl text-white font-bold disabled:opacity-30">Next →</button>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "interview" && result?.interview_questions && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h2 className="text-3xl font-display font-bold text-white">Interview Prep</h2>
                      {result.interview_questions.map((iq, i) => (
                        <div key={i} className="glass-panel-elevated p-6 rounded-2xl space-y-4 tonal-border">
                          <div className="flex justify-between items-start gap-4">
                            <p className="text-white text-lg font-semibold">{i+1}. {iq.question}</p>
                            <span className="px-3 py-1 rounded-full text-[0.6rem] font-bold uppercase bg-primary/10 text-primary">{iq.difficulty}</span>
                          </div>
                          <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/20">
                            <p className="text-slate-300 text-sm">{iq.ideal_answer}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4 scrollbar-hidden mt-8">
            <div className="flex gap-4">
              {history.map(item => (
                <div key={item.id} onClick={() => {setResult(item.full); setActiveTab("summary"); setSelectedAnswers({}); setShowQuizResults(false);}} className="min-w-[200px] glass-panel p-4 rounded-2xl tonal-border opacity-50 hover:opacity-100 transition-all cursor-pointer">
                  <p className="text-[0.65rem] text-slate-500 mb-1">{item.timestamp}</p>
                  <p className="text-[0.7rem] text-slate-200 truncate">{item.preview}</p>
                </div>
              ))}
            </div>
            {history.length > 0 && (
              <button onClick={() => {setHistory([]); localStorage.removeItem("study_history_elite")}} className="p-3 glass-panel-elevated rounded-xl text-red-500 hover:bg-red-500/10 transition-all">
                <Trash2 size={18} />
              </button>
            )}
          </div>

        </div>
      </main>

      <footer className="mt-24 py-12 text-slate-700 text-[0.7rem] label-elite text-center border-t border-white/5 w-full blur-[0.5px]">
        Autonomous Study Platform // Engine v3.0 // Groq Powered // Secure Production Link
      </footer>
    </div>
  );
}

export default App;
