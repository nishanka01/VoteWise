'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Monitor, Mail, UserCheck } from 'lucide-react';
import { votingMethods } from '@/data/electionData';

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor className="w-6 h-6" />,
  mail: <Mail className="w-6 h-6" />,
  userCheck: <UserCheck className="w-6 h-6" />,
};

export default function VotingMethodsCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-20" id="methods">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Voting <span className="gradient-text">Methods</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Understand the different ways votes can be cast in Indian elections.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {votingMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-6 flex flex-col"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${method.color}15`, color: method.color }}
              >
                {iconMap[method.icon]}
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{method.title}</h3>
              <p className="text-sm mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>
                {method.description}
              </p>

              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  Process
                </p>
                <ol className="space-y-1.5">
                  {method.process.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <span className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5" style={{ background: `${method.color}15`, color: method.color }}>
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                  Eligibility
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{method.eligibility}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
