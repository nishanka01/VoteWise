'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck, ClipboardList, CreditCard, MapPin,
  FolderOpen, CheckSquare, PartyPopper, ChevronDown, Lightbulb,
} from 'lucide-react';
import { guideSteps } from '@/data/electionData';
import EVMSimulator from './EVMSimulator';

const iconMap: Record<string, React.ReactNode> = {
  shieldCheck: <ShieldCheck className="w-5 h-5" />,
  clipboardList: <ClipboardList className="w-5 h-5" />,
  creditCard: <CreditCard className="w-5 h-5" />,
  mapPin: <MapPin className="w-5 h-5" />,
  folderOpen: <FolderOpen className="w-5 h-5" />,
  checkSquare: <CheckSquare className="w-5 h-5" />,
  partyPopper: <PartyPopper className="w-5 h-5" />,
};

export default function GuideSection({ preview = false }: { preview?: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const steps = preview ? guideSteps.slice(0, 3) : guideSteps;
  const progress = (completedSteps.size / guideSteps.length) * 100;

  const toggleComplete = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  return (
    <section ref={ref} className="py-20 relative" id="guide">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Voter&apos;s <span className="gradient-text">Step-by-Step Guide</span></h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>Your complete walkthrough to becoming a confident voter.</p>
        </motion.div>

        {!preview && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="glass-card p-4 mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Your Progress</span>
              <span className="text-sm font-bold gradient-text">{completedSteps.size}/{guideSteps.length} steps</span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, var(--accent-saffron), var(--accent-blue), var(--accent-green))' }} initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
            </div>
          </motion.div>
        )}

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isExpanded = expandedId === step.id;
            const isCompleted = completedSteps.has(step.id);
            return (
              <motion.div key={step.id} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }}>
                <div className="glass-card p-5 cursor-pointer" style={{ borderColor: isCompleted ? 'rgba(34,197,94,0.3)' : undefined }} onClick={() => setExpandedId(isExpanded ? null : step.id)}>
                  <div className="flex items-start gap-4">
                    <button onClick={(e) => toggleComplete(step.id, e)} className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all" style={{ background: isCompleted ? 'rgba(34,197,94,0.15)' : 'rgba(59,130,246,0.1)', color: isCompleted ? 'var(--accent-green)' : 'var(--accent-blue)' }}>
                      {isCompleted ? '✓' : step.id}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ color: 'var(--accent-blue)' }}>{iconMap[step.icon]}</span>
                        <h3 className="font-semibold text-base" style={{ textDecoration: isCompleted ? 'line-through' : 'none', opacity: isCompleted ? 0.6 : 1 }}>{step.title}</h3>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{step.description}</p>
                    </div>
                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
                    </motion.div>
                  </div>

                  <motion.div initial={false} animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="mt-4 pt-4 space-y-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                      <ul className="space-y-2">
                        {step.details.map((d, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: 'var(--accent-blue)' }} />{d}
                          </li>
                        ))}
                      </ul>
                      {step.proTips.length > 0 && (
                        <div className="rounded-xl p-4" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="w-4 h-4" style={{ color: 'var(--accent-amber)' }} />
                            <span className="text-sm font-semibold" style={{ color: 'var(--accent-amber)' }}>Pro Tips</span>
                          </div>
                          {step.proTips.map((t, i) => <p key={i} className="text-sm" style={{ color: 'var(--text-secondary)' }}>💡 {t}</p>)}
                        </div>
                      )}

                      {/* EVM Simulator Integration */}
                      {step.id === 6 && (
                        <div className="mt-6 pt-6 border-t border-dashed border-white/10">
                          <p className="text-sm font-bold mb-4 flex items-center gap-2">
                            <CheckSquare className="w-4 h-4 text-[var(--accent-saffron)]" />
                            Interactive Practice
                          </p>
                          <EVMSimulator />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
