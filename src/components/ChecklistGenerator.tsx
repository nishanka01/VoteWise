'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, CreditCard, MapPin, FolderOpen, Search, Calendar, CheckCircle, Circle } from 'lucide-react';
import { checklistItems } from '@/data/electionData';

const iconMap: Record<string, React.ReactNode> = {
  userPlus: <UserPlus className="w-4 h-4" />,
  creditCard: <CreditCard className="w-4 h-4" />,
  mapPin: <MapPin className="w-4 h-4" />,
  folderOpen: <FolderOpen className="w-4 h-4" />,
  search: <Search className="w-4 h-4" />,
  calendar: <Calendar className="w-4 h-4" />,
};

export default function ChecklistGenerator() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('votewise_checklist');
    if (saved) {
      try {
        setChecked(new Set(JSON.parse(saved)));
      } catch (e) {
        console.error('Failed to parse checklist data', e);
      }
    }
    setIsLoaded(true);
  }, []);

  const progress = Math.round((checked.size / checklistItems.length) * 100);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      // Save to localStorage
      localStorage.setItem('votewise_checklist', JSON.stringify(Array.from(s)));
      return s;
    });
  };

  if (!isLoaded) return null; // Prevent hydration mismatch

  return (
    <section className="py-20" id="checklist">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Voter Prep <span className="gradient-text">Checklist</span>
          </h2>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            Track your election day preparation. Check off each item as you complete it.
          </p>
        </div>

        <div className="glass-card p-6">
          {/* Progress header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              {checked.size} of {checklistItems.length} completed
            </span>
            <span className="text-sm font-bold gradient-text">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full mb-6" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, var(--accent-saffron), var(--accent-green))' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Items */}
          <div className="space-y-3">
            {checklistItems.map((item) => {
              const done = checked.has(item.id);
              return (
                <motion.button
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                  style={{
                    background: done ? 'rgba(34,197,94,0.06)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${done ? 'rgba(34,197,94,0.2)' : 'var(--border-subtle)'}`,
                  }}
                >
                  {done ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--accent-green)' }} />
                  ) : (
                    <Circle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
                  )}
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span style={{ color: done ? 'var(--accent-green)' : 'var(--accent-blue)' }}>
                      {iconMap[item.icon]}
                    </span>
                    <div>
                      <p className="text-sm font-medium" style={{ opacity: done ? 0.6 : 1, textDecoration: done ? 'line-through' : 'none' }}>
                        {item.label}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.description}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Completion message */}
          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl text-center"
              style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--accent-green)' }}>
                🎉 You&apos;re all set to vote! Democracy awaits you!
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
