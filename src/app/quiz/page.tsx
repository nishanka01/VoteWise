import QuizSection from '@/components/QuizSection';
import ChatBot from '@/components/ChatBot';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Election Quiz — VoteWise',
  description: 'Test your knowledge of the Indian election process with our interactive 10-question quiz.',
};

export default function QuizPage() {
  return (
    <div className="bg-radial-glow min-h-screen">
      <div className="pt-8">
        <QuizSection />
      </div>
      <ChatBot />
    </div>
  );
}
