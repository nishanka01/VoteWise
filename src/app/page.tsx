import HeroSection from '@/components/HeroSection';
import StatsCounter from '@/components/StatsCounter';
import TimelineSection from '@/components/TimelineSection';
import GuideSection from '@/components/GuideSection';
import VotingMethodsCard from '@/components/VotingMethodsCard';
import ChecklistGenerator from '@/components/ChecklistGenerator';
import ChatBot from '@/components/ChatBot';
import Link from 'next/link';
import { ArrowRight, Brain } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-radial-glow">
      <HeroSection />
      <StatsCounter />
      <TimelineSection preview />

      {/* CTA to full timeline */}
      <div className="text-center pb-12">
        <Link href="/timeline" className="btn-secondary inline-flex items-center gap-2">
          View Full Timeline <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <VotingMethodsCard />
      <GuideSection preview />

      {/* CTA to full guide */}
      <div className="text-center pb-12">
        <Link href="/guide" className="btn-secondary inline-flex items-center gap-2">
          Complete Voter Guide <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <ChecklistGenerator />

      {/* Quiz CTA Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="glass-card p-8 sm:p-12 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10" style={{ background: 'var(--accent-purple)' }} />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl opacity-10" style={{ background: 'var(--accent-saffron)' }} />

            <div className="relative z-10">
              <Brain className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--accent-purple)' }} />
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Test Your <span className="gradient-text">Election IQ</span>
              </h2>
              <p className="text-base mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
                Think you know the Indian election process? Take our 10-question quiz
                and find out how election-ready you really are!
              </p>
              <Link href="/quiz" className="btn-primary inline-flex items-center gap-2 text-base">
                Start the Quiz <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ChatBot />
    </div>
  );
}
