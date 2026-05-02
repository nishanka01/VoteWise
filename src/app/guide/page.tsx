import GuideSection from '@/components/GuideSection';
import ChatBot from '@/components/ChatBot';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Voter Guide — VoteWise',
  description: 'Complete step-by-step guide for Indian voters. From registration to casting your vote — everything you need to know.',
};

export default function GuidePage() {
  return (
    <div className="bg-radial-glow min-h-screen">
      <div className="pt-8">
        <GuideSection />
      </div>
      <ChatBot />
    </div>
  );
}
