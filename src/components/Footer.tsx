import { Vote, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        borderColor: 'var(--border-subtle)',
        background: 'rgba(10, 14, 26, 0.6)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & tagline */}
          <div className="flex items-center gap-2">
            <Vote className="w-5 h-5 text-[var(--accent-saffron)]" />
            <span className="font-display font-bold gradient-text">
              VoteWise
            </span>
            <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>
              — Your Election Education Assistant
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/timeline" className="hover:text-white transition-colors">Timeline</Link>
            <Link href="/guide" className="hover:text-white transition-colors">Guide</Link>
            <Link href="/quiz" className="hover:text-white transition-colors">Quiz</Link>
          </div>

          {/* Disclaimer */}
          <div
            className="flex items-center gap-1 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[var(--accent-rose)] fill-[var(--accent-rose)]" />
            <span>for democracy</span>
          </div>
        </div>

        <div
          className="mt-6 pt-6 text-center text-xs"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <p>
            ⚖️ This is a non-partisan educational tool. Information is sourced from the Election Commission of India.
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} VoteWise — Hackathon Project
          </p>
        </div>
      </div>
    </footer>
  );
}
