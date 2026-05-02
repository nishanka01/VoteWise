'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, Menu, X, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/timeline', label: t.nav.timeline },
    { href: '/guide', label: t.nav.guide },
    { href: '/quiz', label: t.nav.quiz },
  ];

  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Vote className="w-7 h-7 text-[var(--accent-saffron)]" />
            </motion.div>
            <span className="font-display text-lg font-bold gradient-text">
              VoteWise
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-200"
                  style={{
                    color: isActive
                      ? 'var(--text-primary)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--accent-saffron), var(--accent-blue))',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA & Language Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="p-2 rounded-lg hover:bg-white/5 transition-all border border-transparent hover:border-white/10 flex items-center gap-2 text-sm font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Languages className="w-4 h-4" />
              {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <Link href="/guide" className="btn-primary text-sm !py-2 !px-5">
              {t.nav.guide}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
            style={{
              background: 'rgba(10, 14, 26, 0.95)',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      color: isActive
                        ? 'var(--text-primary)'
                        : 'var(--text-secondary)',
                      background: isActive
                        ? 'rgba(59, 130, 246, 0.1)'
                        : 'transparent',
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setLanguage(language === 'en' ? 'hi' : 'en');
                    setIsMobileOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all"
                  style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.04)' }}
                >
                  <Languages className="w-4 h-4" />
                  {language === 'en' ? 'हिन्दी में बदलें' : 'Switch to English'}
                </button>
                <Link
                  href="/guide"
                  onClick={() => setIsMobileOpen(false)}
                  className="btn-primary block text-center text-sm !py-2.5"
                >
                  {t.nav.guide}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
