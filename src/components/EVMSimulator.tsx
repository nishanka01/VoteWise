'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, AlertCircle } from 'lucide-react';

const candidates = [
  { id: 1, name: 'Candidate A', symbol: '☀️' },
  { id: 2, name: 'Candidate B', symbol: '🐘' },
  { id: 3, name: 'Candidate C', symbol: '🌸' },
  { id: 4, name: 'Candidate D', symbol: '🚲' },
  { id: 5, name: 'NOTA', symbol: '🚫' },
];

export default function EVMSimulator() {
  const [step, setStep] = useState<'idle' | 'voting' | 'verifying' | 'done'>('idle');
  const [selected, setSelected] = useState<number | null>(null);
  const [showVVPAT, setShowVVPAT] = useState(false);

  const handleVote = (id: number) => {
    if (step !== 'idle') return;
    setSelected(id);
    setStep('voting');

    // Simulate the 'beep' and VVPAT process
    setTimeout(() => {
      setStep('verifying');
      setShowVVPAT(true);
    }, 800);

    // VVPAT slip visible for 7 seconds as per ECI rules
    setTimeout(() => {
      setShowVVPAT(false);
      setStep('done');
    }, 4000); // 4 seconds for demo speed
  };

  const reset = () => {
    setStep('idle');
    setSelected(null);
    setShowVVPAT(false);
  };

  return (
    <div className="glass-card p-6 sm:p-8 overflow-hidden relative">
      <div className="text-center mb-8">
        <h3 className="font-display text-xl font-bold mb-2">Virtual EVM Simulator</h3>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Practice the voting process. Your vote is secret and this is for educational purposes only.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Ballot Unit */}
        <div className="bg-[#e2e8f0]/10 p-4 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ballot Unit</span>
            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${step === 'idle' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-slate-700'}`} />
              <span className="text-[10px] font-bold" style={{ color: step === 'idle' ? 'var(--accent-green)' : 'var(--text-muted)' }}>READY</span>
            </div>
          </div>

          <div className="space-y-2">
            {candidates.map((c) => (
              <div key={c.id} className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/5">
                <div className="w-6 text-xs font-bold text-center text-slate-500">{c.id}</div>
                <div className="flex-1 text-sm font-medium">{c.name}</div>
                <div className="text-lg">{c.symbol}</div>
                <button
                  onClick={() => handleVote(c.id)}
                  disabled={step !== 'idle'}
                  className={`w-10 h-8 rounded flex items-center justify-center transition-all ${
                    selected === c.id 
                      ? 'bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]' 
                      : step === 'idle' 
                        ? 'bg-blue-600 hover:bg-blue-500 active:scale-95' 
                        : 'bg-slate-700'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full border-2 border-white/30" />
                </button>
                <div className={`w-3 h-3 rounded-full transition-colors ${selected === c.id ? 'bg-red-500 animate-pulse' : 'bg-slate-800'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* VVPAT Unit */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#e2e8f0]/10 p-4 rounded-2xl border border-white/10 flex-1 flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-2">VVPAT Unit</span>
            <div className="flex-1 bg-black/40 rounded-xl border-4 border-slate-800 relative overflow-hidden flex items-center justify-center p-4">
              <AnimatePresence>
                {showVVPAT && selected && (
                  <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 200, opacity: 0 }}
                    className="bg-white p-4 w-32 h-44 shadow-2xl flex flex-col items-center justify-between"
                  >
                    <div className="w-full border-b border-dashed border-slate-300 pb-1 mb-2">
                      <p className="text-[8px] text-center font-bold text-slate-400 uppercase">ECI - VVPAT SLIP</p>
                    </div>
                    <div className="text-2xl mb-1">{candidates.find(c => c.id === selected)?.symbol}</div>
                    <div className="text-[10px] font-bold text-black text-center mb-1">
                      {candidates.find(c => c.id === selected)?.name}
                    </div>
                    <div className="text-[8px] text-slate-500 text-center">
                      Serial: {selected}<br />
                      {new Date().toLocaleDateString()}<br />
                      {new Date().toLocaleTimeString()}
                    </div>
                    <div className="w-full h-4 bg-slate-100 mt-2 flex items-center justify-center">
                      <div className="w-full h-0.5 border-t border-dashed border-slate-300" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {!showVVPAT && (
                <div className="text-center">
                  <p className="text-[10px] font-medium text-slate-600">Verification Window</p>
                  <p className="text-[8px] text-slate-700 mt-1">Slip will appear here after voting</p>
                </div>
              )}
            </div>
          </div>

          {/* Status Display */}
          <div className="glass-card p-4 flex flex-col justify-center gap-2">
            <div className="flex items-center gap-2">
              {step === 'idle' && <Info className="w-4 h-4 text-blue-400" />}
              {step === 'voting' && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-t-transparent border-blue-400 rounded-full" />}
              {step === 'verifying' && <AlertCircle className="w-4 h-4 text-amber-400" />}
              {step === 'done' && <Check className="w-4 h-4 text-green-400" />}
              <span className="text-xs font-bold uppercase tracking-wider">
                {step === 'idle' && 'Select a candidate'}
                {step === 'voting' && 'Processing...'}
                {step === 'verifying' && 'Verify on VVPAT'}
                {step === 'done' && 'Vote Cast Successfully'}
              </span>
            </div>
            {step === 'done' && (
              <button onClick={reset} className="text-[10px] text-blue-400 hover:underline text-left">
                Try again
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Audio Simulation (Visual) */}
      {step === 'voting' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center z-50 bg-red-500/5"
        >
          <div className="font-display text-4xl font-black text-red-500 opacity-20 tracking-[1em]">BEEP!</div>
        </motion.div>
      )}
    </div>
  );
}
