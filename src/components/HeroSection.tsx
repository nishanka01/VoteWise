'use client';

import { motion } from 'framer-motion';
import { Vote, ArrowRight, Calendar, Sparkles, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { indianStates } from '@/data/electionData';

export default function HeroSection() {
  const { t, region, setRegion } = useLanguage();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'var(--accent-saffron)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: 'var(--accent-blue)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
          style={{ background: 'var(--accent-green)' }}
        />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 right-[15%] opacity-20"
        animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Vote className="w-16 h-16 text-[var(--accent-saffron)]" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-[10%] opacity-15"
        animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Calendar className="w-12 h-12 text-[var(--accent-blue)]" />
      </motion.div>
      <motion.div
        className="absolute top-40 left-[20%] opacity-15"
        animate={{ y: [5, -15, 5], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <Sparkles className="w-10 h-10 text-[var(--accent-green)]" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)] animate-pulse" />
          <span className="text-sm font-medium" style={{ color: 'var(--accent-blue)' }}>
            {t.hero.badge}
          </span>
        </motion.div>

        {/* Region Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6 flex justify-center"
        >
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl border bg-white/5" style={{ borderColor: 'var(--border-subtle)' }}>
            <MapPin className="w-4 h-4" style={{ color: 'var(--accent-saffron)' }} />
            <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Region:</span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="bg-transparent text-sm font-bold outline-none cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              {indianStates.map((s) => (
                <option key={s} value={s} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          {t.hero.title}{' '}
          <span className="gradient-text">{t.hero.titleAccent}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/guide">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center gap-2 text-base"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
          <Link href="/quiz">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center gap-2 text-base"
            >
              <Sparkles className="w-4 h-4" />
              {t.hero.ctaSecondary}
            </motion.button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <div
              className="w-5 h-8 rounded-full border flex justify-center pt-1.5"
              style={{ borderColor: 'var(--text-muted)' }}
            >
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 rounded-full"
                style={{ background: 'var(--text-muted)' }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
