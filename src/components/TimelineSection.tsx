'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Megaphone,
  UserPlus,
  FileText,
  Volume2,
  Vote,
  BarChart3,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { timelineMilestones } from '@/data/electionData';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  megaphone: <Megaphone className="w-5 h-5" />,
  userPlus: <UserPlus className="w-5 h-5" />,
  fileText: <FileText className="w-5 h-5" />,
  volume2: <Volume2 className="w-5 h-5" />,
  vote: <Vote className="w-5 h-5" />,
  barChart: <BarChart3 className="w-5 h-5" />,
};

const statusColors = {
  completed: { bg: 'rgba(34, 197, 94, 0.12)', border: '#22c55e', dot: '#22c55e' },
  upcoming: { bg: 'rgba(245, 158, 11, 0.12)', border: '#f59e0b', dot: '#f59e0b' },
  future: { bg: 'rgba(100, 116, 139, 0.08)', border: '#64748b', dot: '#64748b' },
};

export default function TimelineSection({ preview = false }: { preview?: boolean }) {
  const { t, region } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const milestones = preview ? timelineMilestones.slice(0, 3) : timelineMilestones;

  return (
    <section ref={ref} className="py-20 relative" id="timeline">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Election <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Follow the journey from election announcement to results day.
            Each milestone brings us closer to democracy in action.
          </p>
        </motion.div>

        {/* Region Specific Info */}
        {!preview && region !== 'National' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 p-6 glass-card border-l-4"
            style={{ borderLeftColor: 'var(--accent-saffron)', background: 'rgba(255, 107, 53, 0.05)' }}
          >
            <h3 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--accent-saffron)]" />
              Upcoming in {region}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Detailed polling dates for {region} will be announced by the ECI. Typically, voting in this state happens in Phase 2 or 3 of the general election. Check the official schedule for exact constituency-wise dates.
            </p>
          </motion.div>
        )}

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5"
            style={{
              background:
                'linear-gradient(to bottom, var(--accent-saffron), var(--accent-blue), var(--accent-green))',
            }}
          />

          {milestones.map((milestone, index) => {
            const colors = statusColors[milestone.status];
            const isExpanded = expandedId === milestone.id;

            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-16 sm:pl-20 mb-8 last:mb-0"
              >
                {/* Dot */}
                <div
                  className="absolute left-[18px] sm:left-[26px] top-6 w-4 h-4 rounded-full border-[3px] z-10"
                  style={{
                    borderColor: colors.dot,
                    background:
                      milestone.status === 'completed'
                        ? colors.dot
                        : 'var(--bg-primary)',
                    boxShadow: `0 0 12px ${colors.dot}40`,
                  }}
                />

                {/* Card */}
                <div
                  className="glass-card p-5 cursor-pointer"
                  style={{ borderColor: `${colors.border}30` }}
                  onClick={() =>
                    setExpandedId(isExpanded ? null : milestone.id)
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div
                        className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: colors.bg, color: colors.border }}
                      >
                        {iconMap[milestone.icon]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-semibold text-base">
                            {milestone.title}
                          </h3>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{
                              background: colors.bg,
                              color: colors.border,
                            }}
                          >
                            {milestone.status}
                          </span>
                        </div>
                        <p
                          className="text-xs mb-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {milestone.date}
                        </p>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown
                        className="w-5 h-5 flex-shrink-0"
                        style={{ color: 'var(--text-muted)' }}
                      />
                    </motion.div>
                  </div>

                  {/* Expanded details */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isExpanded ? 'auto' : 0,
                      opacity: isExpanded ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 pt-4 space-y-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                      {milestone.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ background: colors.dot }}
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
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
