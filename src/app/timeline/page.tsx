import TimelineSection from '@/components/TimelineSection';
import ChatBot from '@/components/ChatBot';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Election Timeline — VoteWise',
  description: 'Follow the complete election timeline from announcement to results. Understand each milestone in the Indian election process.',
};

export default function TimelinePage() {
  return (
    <div className="bg-radial-glow min-h-screen">
      <div className="pt-8">
        <TimelineSection />
      </div>
      <ChatBot />
    </div>
  );
}
