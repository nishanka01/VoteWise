'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Building, Monitor, MapPin } from 'lucide-react';
import { statsData } from '@/data/electionData';
import { useLanguage } from '@/context/LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  users: <Users className="w-6 h-6" />,
  building: <Building className="w-6 h-6" />,
  monitor: <Monitor className="w-6 h-6" />,
  mapPin: <MapPin className="w-6 h-6" />,
};

function AnimatedNumber({ value, suffix }: { value: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const target = parseInt(value, 10);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-bold gradient-text">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-6 text-center group"
            >
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  color: 'var(--accent-blue)',
                }}
              >
                {iconMap[stat.icon]}
              </div>
              <div className="mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {stat.icon === 'users' ? t.stats.voters : 
                 stat.icon === 'building' ? t.stats.stations :
                 stat.icon === 'monitor' ? t.stats.evms :
                 stat.icon === 'mapPin' ? t.stats.constituencies : stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
