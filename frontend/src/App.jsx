import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, Zap, Activity, Globe, Lock } from 'lucide-react';

const App = () => {
  const [target, setTarget] = useState('');
  const [logs, setLogs] = useState(["[SYSTEM] Ready for deployment..."]);
  const [isScanning, setIsScanning] = useState(false);
  const logEndRef = useRef(null);

  // Auto-scroll terminal ke bawah
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const addLog = (msg) => {
    const time = new Date().toLocaleTimeString().split(' ')[0];
    setLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  const handleScan = async () => {
    if (!target) return addLog("ERR: No target URL provided.");
    
    setIsScanning(true);
    addLog(`STARTING XSS AUDIT ON: ${target}`);
    
    try {
      // Simulasi koneksi ke backend Python
      const response = await fetch('http://localhost:5000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: target })
      });
      const data = await response.json();
      
      data.results.forEach((res, i) => {
        setTimeout(() => addLog(res), i * 500); // Efek mengetik
      });
    } catch (err) {
      addLog("CRITICAL_ERR: Backend service offline.");
    } finally {
      setTimeout(() => setIsScanning(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#00ff41] p-4 md:p-10 font-mono selection:bg-[#00ff41] selection:text-black">
      
      {/* Header Overlay */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8 border-b border-[#00ff41]/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShieldAlert size={32} className="animate-pulse" />
            <div className="absolute inset-0 blur-sm bg-[#00ff41]/50 rounded-full"></div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-[0.2em]">PENTEST_LAB v4.0</h1>
            <p className="text-[10px] text-white/50 tracking-widest uppercase">XSS Vulnerability Scanner Engine</p>
          </div>
        </div>
        <div className="hidden md:flex gap-6 text-[10px] tracking-tighter">
          <div className="flex flex-col items-end">
            <span className="text-white/30 text-right uppercase">Uptime</span>
            <span>99.9% SECURE</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white/30 text-right uppercase">System status</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-[#00ff41] rounded-full animate-ping"></div> OPERATIONAL</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-zinc-900/40 border border-[#00ff41]/30 p-6 rounded-lg backdrop-blur-xl shadow-[0_0_20px_rgba(0,255,65,0.05)]"
          >
            <label className="text-[10px] uppercase mb-4 block text-white/50">Target Configuration</label>
            <div className="relative mb-6">
              <Globe className="absolute left-3 top-3 text-[#00ff41]/50" size={18} />
              <input 
                type="text" 
                className="w-full bg-black/50 border border-[#00ff41]/20 rounded p-3 pl-10 focus:outline-none focus:border-[#00ff41] transition-all text-sm"
                placeholder="https://victim.com/search?q="
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </div>
            
            <button 
              onClick={handleScan}
              disabled={isScanning}
              className={`w-full py-4 font-bold flex items-center justify-center gap-2 transition-all group ${
                isScanning ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-[#00ff41] text-black hover:bg-white active:scale-95'
              }`}
            >
              {isScanning ? (
                <> <Activity className="animate-spin" /> SCANNING... </>
              ) : (
                <> <Zap size={20} className="group-hover:fill-current" /> EXECUTE AUDIT </>
              )}
            </button>
          </motion.div>

          <div className="p-4 border border-white/5 rounded italic text-[11px] text-white/40">
            Note: This tool is for educational purposes only. Unauthorized testing is illegal.
          </div>
        </div>

        {/* Right Column: Terminal Console */}
        <div className="lg:col-span-2 relative">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-black border border-[#00ff41]/20 h-[500px] rounded-lg overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="bg-[#00ff41]/10 px-4 py-2 border-b border-[#00ff41]/20 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Terminal size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Main_Console.log</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
              </div>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto scrollbar-hide text-[13px] space-y-2">
              <AnimatePresence>
                {logs.map((log, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={i} 
                    className={`flex gap-3 ${log.includes('VULNERABLE') ? 'text-red-500' : ''}`}
                  >
                    <span className="text-white/20 select-none">{i+1}</span>
                    <span className="opacity-80 leading-relaxed">{log}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={logEndRef} />
            </div>
            
            {/* Terminal Input Simulation */}
            <div className="p-3 bg-white/5 border-t border-white/5 flex items-center gap-3">
              <span className="text-[#00ff41] animate-pulse underline">_</span>
              <div className="h-px flex-1 bg-gradient-to-r from-[#00ff41]/20 to-transparent"></div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default App;