import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Search, 
  Sparkles, 
  Copy, 
  RotateCcw, 
  Check, 
  Smile,
  ShieldCheck,
  ChevronRight,
  Info,
  XCircle,
  HelpCircle
} from 'lucide-react';

export default function App() {
  // Query parameters state
  const [targetMatric, setTargetMatric] = useState('');
  const [targetName, setTargetName] = useState('');
  const [forcedGrade, setForcedGrade] = useState('');

  // Form states
  const [matricInput, setMatricInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  // App flow states: 'input' | 'processing' | 'result' | 'prank'
  const [stage, setStage] = useState<'input' | 'processing' | 'result' | 'prank'>('input');
  
  // Decided result states
  const [resultName, setResultName] = useState('');
  const [resultGrade, setResultGrade] = useState('F');
  
  // Creator panel states
  const [showCreator, setShowCreator] = useState(false);
  const [creatorName, setCreatorName] = useState('');
  const [creatorMatric, setCreatorMatric] = useState('');
  const [creatorGrade, setCreatorGrade] = useState('F');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  // Parse URL search parameters on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('m') || '';
    const n = params.get('n') || '';
    const g = params.get('g') || '';

    if (m) setTargetMatric(m.trim());
    if (n) setResultName(n.trim());
    if (g) setForcedGrade(g.toUpperCase());
  }, []);

  // Handle automatic transition from 'result' to 'prank' after 1.5 seconds
  useEffect(() => {
    if (stage !== 'result') return;

    const timer = setTimeout(() => {
      setStage('prank');
    }, 1500);

    return () => clearTimeout(timer);
  }, [stage]);

  // Generate a random grade
  const getRandomGrade = (): string => {
    const grades = ['A', 'B', 'C', 'D', 'E', 'F'];
    // Higher chances for F and A for peak shock value
    const weighted = ['A', 'A', 'B', 'C', 'D', 'F', 'F', 'F'];
    return weighted[Math.floor(Math.random() * weighted.length)];
  };

  const handleStartChecker = (e: FormEvent) => {
    e.preventDefault();
    if (!matricInput.trim()) return;
    
    setStage('processing');

    // Simulate a brief secure search
    setTimeout(() => {
      const enteredMatricClean = matricInput.trim();
      const isTargetMatched = targetMatric && enteredMatricClean.toLowerCase() === targetMatric.toLowerCase();

      let finalName = '';
      let finalGrade = '';

      if (isTargetMatched) {
        finalName = resultName || nameInput.trim() || 'Distinguished Student';
        finalGrade = forcedGrade || getRandomGrade();
      } else {
        finalName = nameInput.trim() || 'Distinguished Student';
        finalGrade = getRandomGrade();
      }

      setResultName(finalName);
      setResultGrade(finalGrade);
      setStage('result');
    }, 1200);
  };

  const handleReset = () => {
    setMatricInput('');
    setNameInput('');
    setStage('input');
  };

  const handleGenerateLink = (e: FormEvent) => {
    e.preventDefault();
    if (!creatorMatric.trim()) return;

    const baseUrl = window.location.origin + window.location.pathname;
    const queryParams = new URLSearchParams();
    queryParams.set('m', creatorMatric.trim());
    if (creatorName.trim()) queryParams.set('n', creatorName.trim());
    queryParams.set('g', creatorGrade);

    const finalUrl = `${baseUrl}?${queryParams.toString()}`;
    setGeneratedLink(finalUrl);
    setCopied(false);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getRemarks = (grade: string) => {
    switch (grade) {
      case 'A': return { text: 'DISTINCTION', color: 'text-emerald-400' };
      case 'B': return { text: 'VERY GOOD', color: 'text-blue-400' };
      case 'C': return { text: 'GOOD', color: 'text-teal-400' };
      case 'D': return { text: 'PASS', color: 'text-amber-400' };
      case 'E': return { text: 'PASS', color: 'text-orange-400' };
      default: return { text: 'FAIL', color: 'text-red-500' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans relative overflow-x-hidden selection:bg-blue-500 selection:text-white">
      
      {/* Background radial glowing gradients (Frosted Glass mood) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/15 rounded-full blur-[130px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/15 rounded-full blur-[130px]"></div>
        <div className="absolute top-[25%] right-[10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[110px]"></div>
      </div>

      {/* Clean compact header */}
      <header id="ui-header" className="border-b border-white/10 bg-white/[0.02] backdrop-blur-md sticky top-0 z-40 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl text-white shadow-lg">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm md:text-base font-extrabold tracking-tight text-white">
                University of Ibadan
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                Academics & Transcript Network
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-[10px] bg-white/5 border border-white/10 rounded-full px-3 py-1 text-slate-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="hidden xs:inline">PORTAL ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-2xl w-full mx-auto px-4 py-12 flex flex-col items-center justify-center relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: INPUT FORM */}
          {stage === 'input' && (
            <motion.div
              key="input-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="w-full space-y-6 text-center"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase text-blue-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Semester Results v4.2
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                  PHY 102 Results
                </h2>
                <p className="text-slate-400 text-sm max-w-md mx-auto">
                  Department of Physics • First Semester Examination
                </p>
              </div>

              {/* Minimal Frosted Input Box */}
              <div className="bg-white/[0.07] backdrop-blur-2xl border border-white/20 rounded-[2rem] p-6 md:p-10 shadow-2xl relative overflow-hidden text-left">
                <div className="absolute -right-20 -top-20 opacity-[0.03] pointer-events-none">
                  <svg width="400" height="400" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
                  </svg>
                </div>

                <form onSubmit={handleStartChecker} className="space-y-5 relative z-10">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold tracking-widest text-slate-300 uppercase">
                      Matriculation Number
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 256682"
                      value={matricInput}
                      onChange={(e) => setMatricInput(e.target.value)}
                      className="block w-full py-3.5 px-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/10 transition-all font-mono tracking-widest uppercase text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold tracking-widest text-slate-300 uppercase flex items-center justify-between">
                      <span>Full Name</span>
                      <span className="text-[10px] text-slate-500 font-normal">Optional</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter name (optional)"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="block w-full py-3.5 px-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/10 transition-all text-base"
                    />
                  </div>

                  <button
                    id="submit-checker"
                    type="submit"
                    className="w-full mt-4 py-4 rounded-xl bg-white text-slate-950 font-black uppercase tracking-widest text-xs hover:bg-slate-100 shadow-xl shadow-white/5 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Search className="h-4 w-4" />
                    <span>Check PHY 102 Result</span>
                  </button>
                </form>
              </div>

              {/* Prank button link */}
              <div className="pt-2">
                <button
                  onClick={() => setShowCreator(!showCreator)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-all font-medium cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                  <span>Want to prank a friend? Set specific grade</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: PROCESSING (SPINNER) */}
          {stage === 'processing' && (
            <motion.div
              key="processing-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full max-w-sm bg-white/[0.07] backdrop-blur-2xl border border-white/20 rounded-[2rem] p-10 shadow-2xl text-center space-y-6"
            >
              <div className="relative inline-flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-white/5 h-16 w-16"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent animate-spin h-16 w-16"></div>
                <GraduationCap className="h-6 w-6 text-blue-400 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  Contacting UI Transcript Host
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Matric: <span className="text-blue-400">{matricInput.toUpperCase()}</span>
                </p>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: QUICK DISPLAY OF RESULT (1.5 SECONDS TRANSITION) */}
          {stage === 'result' && (
            <motion.div
              key="result-state"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md"
            >
              <div className="bg-white/[0.08] backdrop-blur-2xl border border-white/20 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden text-center">
                
                <div className="w-full flex justify-between items-start mb-6 pb-4 border-b border-white/15">
                  <div className="space-y-0.5 text-left">
                    <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Identification</p>
                    <p className="text-sm font-mono font-bold text-white uppercase">{matricInput}</p>
                  </div>
                  <div className="text-right space-y-0.5">
                    <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Course Code</p>
                    <p className="text-sm font-bold text-blue-400">PHY 102</p>
                  </div>
                </div>

                <div className="flex flex-col items-center py-4">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-3">
                    Computation Status: Finalized
                  </p>
                  
                  {/* Majestic giant glassmorphic grade letter */}
                  <div className="relative flex items-center justify-center my-2">
                    <div className="absolute w-44 h-44 bg-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="text-[120px] font-black leading-none bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent drop-shadow-2xl relative z-10 font-sans tracking-tight">
                      {resultGrade}
                    </div>
                  </div>

                  <div className="mt-4 px-5 py-1 bg-white/15 border border-white/10 rounded-full text-[10px] font-bold tracking-widest text-white/70 uppercase">
                    {getRemarks(resultGrade).text}
                  </div>
                </div>

                {/* Micro timing indicator */}
                <div className="mt-6 flex items-center justify-center gap-1.5 text-slate-500 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Rendering official grade document...</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 4: THE GOTCHA PRANK REVEAL */}
          {stage === 'prank' && (
            <motion.div
              key="prank-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="w-full max-w-md"
            >
              <div className="bg-orange-500/10 backdrop-blur-2xl border border-orange-500/30 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden text-center space-y-6">
                
                {/* Gotcha Spark Banner */}
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-slate-950 text-3xl font-black shadow-lg shadow-orange-500/30 animate-bounce">
                    !
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tight italic bg-gradient-to-b from-white to-orange-200 bg-clip-text text-transparent uppercase">
                    Gotcha!!!
                  </h2>
                  <p className="text-orange-200/90 text-sm font-semibold">
                    Relax! Your PHY 102 grade is completely safe!
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs md:text-sm text-slate-300 leading-relaxed font-mono">
                  This is a 100% simulated prank portal. 
                  Your physics grade was completely randomized!
                  <div className="mt-3 text-[11px] text-slate-400 pt-3 border-t border-white/5">
                    Matric Entered: <strong className="text-orange-400 uppercase">{matricInput}</strong> • Assigned: <strong className="text-orange-400">{resultGrade}</strong>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="flex flex-col gap-3 pt-2">
                  <button
                    onClick={handleReset}
                    className="w-full py-4 rounded-xl bg-white text-slate-950 font-black uppercase tracking-widest text-xs hover:bg-slate-100 transition-all cursor-pointer shadow-md"
                  >
                    Check Another Matric No
                  </button>

                  <button
                    onClick={() => {
                      setShowCreator(true);
                      setCreatorMatric(matricInput);
                    }}
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs tracking-wider uppercase transition-all cursor-pointer"
                  >
                    🤫 Setup a Custom Prank Link!
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* COMPACT EXPANDABLE PRANK LINK CUSTOMIZER */}
        <AnimatePresence>
          {showCreator && (
            <motion.div
              id="creator-section"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full mt-8 overflow-hidden"
            >
              <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 space-y-5 shadow-2xl relative">
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={() => setShowCreator(false)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-1 text-left pr-6">
                  <span className="text-[10px] font-bold text-blue-400 tracking-wider font-mono uppercase">
                    Prank Customizer Mode
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Setup a customized result link 😈
                  </h3>
                  <p className="text-xs text-slate-400">
                    Generate a link that forces a specific grade for your friend when they input their matric number!
                  </p>
                </div>

                <form onSubmit={handleGenerateLink} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                        Friend&apos;s Matric Number *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 256682"
                        value={creatorMatric}
                        onChange={(e) => setCreatorMatric(e.target.value)}
                        className="block w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                        Friend&apos;s Name (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Adebayo"
                        value={creatorName}
                        onChange={(e) => setCreatorName(e.target.value)}
                        className="block w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Forced Grade
                    </label>
                    <select
                      value={creatorGrade}
                      onChange={(e) => setCreatorGrade(e.target.value)}
                      className="block w-full py-2.5 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none"
                      style={{ backgroundColor: '#0f172a' }}
                    >
                      <option value="A">Grade A (Mind-blowing Shock)</option>
                      <option value="B">Grade B (Great performance)</option>
                      <option value="C">Grade C (Slightly satisfactory)</option>
                      <option value="D">Grade D (Pass)</option>
                      <option value="E">Grade E (Barely passed)</option>
                      <option value="F">Grade F (Heartbreaking Fail) 💀</option>
                    </select>
                  </div>

                  <button
                    id="generate-link-btn"
                    type="submit"
                    className="w-full py-3 rounded-xl bg-white text-slate-950 font-black uppercase tracking-wider text-xs hover:bg-slate-100 cursor-pointer transition-all active:scale-[0.99]"
                  >
                    Generate Custom Link
                  </button>
                </form>

                {generatedLink && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2 pt-4 border-t border-white/10 text-left"
                  >
                    <p className="text-[10px] text-slate-400 font-mono">
                      Send this link to your friend. When they enter the matric number above, the forced grade will display:
                    </p>
                    <div className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-xl p-2 pl-3">
                      <input
                        type="text"
                        readOnly
                        value={generatedLink}
                        className="bg-transparent text-slate-300 text-xs w-full focus:outline-none font-mono select-all truncate"
                      />
                      <button
                        onClick={() => copyToClipboard(generatedLink)}
                        className="bg-white text-slate-950 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-all text-xs font-bold shrink-0 flex items-center space-x-1 cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Portal Footer */}
      <footer id="ui-footer" className="border-t border-white/10 bg-white/[0.01] backdrop-blur-md py-6 px-4 mt-12 text-center text-[10px] font-mono text-slate-500 space-y-1 relative z-10">
        <p>© {new Date().getFullYear()} University of Ibadan Academics Registry.</p>
        <p className="text-slate-600">This is an entertainment prank application. No actual grades are stored or pulled.</p>
      </footer>
    </div>
  );
}
