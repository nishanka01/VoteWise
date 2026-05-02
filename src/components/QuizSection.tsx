'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RotateCcw, ArrowRight, CheckCircle, XCircle, Share2 } from 'lucide-react';
import { quizQuestions } from '@/data/electionData';

export default function QuizSection() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persistence
  useEffect(() => {
    const savedHigh = localStorage.getItem('votewise_quiz_highscore');
    if (savedHigh) setHighScore(parseInt(savedHigh));

    const savedProgress = localStorage.getItem('votewise_quiz_progress');
    if (savedProgress) {
      try {
        const { currentQ: q, score: s, finished: f } = JSON.parse(savedProgress);
        setCurrentQ(q);
        setScore(s);
        setFinished(f);
      } catch (e) {
        console.error('Failed to load quiz progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save progress
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('votewise_quiz_progress', JSON.stringify({ currentQ, score, finished }));
      if (finished && score > highScore) {
        setHighScore(score);
        localStorage.setItem('votewise_quiz_highscore', score.toString());
      }
    }
  }, [currentQ, score, finished, isLoaded, highScore]);

  const q = quizQuestions[currentQ];
  const isCorrect = selected === q?.correctIndex;
  const total = quizQuestions.length;

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (currentQ < total - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setFinished(false);
  };

  const pct = Math.round((score / total) * 100);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (pct / 100) * circumference;

  if (finished) {
    return (
      <section className="py-20" id="quiz">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--accent-amber)' }} />
            <h2 className="font-display text-3xl font-bold mb-2">Quiz Complete!</h2>
            <div className="my-8 flex justify-center">
              <svg width="140" height="140" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="url(#grad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="progress-ring-circle" />
                <defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="var(--accent-saffron)" /><stop offset="100%" stopColor="var(--accent-green)" /></linearGradient></defs>
                <text x="60" y="55" textAnchor="middle" className="font-display" fill="var(--text-primary)" fontSize="28" fontWeight="bold">{pct}%</text>
                <text x="60" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="11">{score}/{total}</text>
              </svg>
            </div>
            <p className="text-lg mb-2" style={{ color: 'var(--text-secondary)' }}>
              {pct >= 80 ? '🎉 Outstanding! You\'re election-ready!' : pct >= 50 ? '👍 Good job! Keep learning!' : '📚 Keep studying — check out our Guide!'}
            </p>
            <button onClick={handleRestart} className="btn-primary mt-6 inline-flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>

            {/* Social Sharing */}
            <div className="mt-8 pt-8 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-sm font-medium mb-4" style={{ color: 'var(--text-secondary)' }}>Share your results and challenge others!</p>
              <div className="flex justify-center gap-3">
                <button 
                  onClick={() => {
                    const text = `I just scored ${score}/${total} (${pct}%) on the VoteWise Election IQ Quiz! Can you beat my score? 🇮🇳🗳️ #VoteWise #IndianElections`;
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
                  }}
                  className="p-3 rounded-full hover:bg-white/5 transition-all border" 
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-blue)' }}
                  title="Share on Twitter"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => {
                    const text = `I just scored ${score}/${total} (${pct}%) on the VoteWise Election IQ Quiz! Can you beat my score? Check it out at VoteWise! 🇮🇳🗳️`;
                    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                  }}
                  className="p-3 rounded-full hover:bg-white/5 transition-all border" 
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-green)' }}
                  title="Share on WhatsApp"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => {
                    const text = `I just scored ${score}/${total} on the VoteWise Election IQ Quiz!`;
                    if (navigator.share) {
                      navigator.share({ title: 'VoteWise Quiz', text, url: window.location.href });
                    } else {
                      navigator.clipboard.writeText(`${text} ${window.location.href}`);
                      alert('Copied to clipboard!');
                    }
                  }}
                  className="p-3 rounded-full hover:bg-white/5 transition-all border" 
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-purple)' }}
                  title="Copy Link"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (!isLoaded) return null;

  return (
    <section className="py-20" id="quiz">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Test Your <span className="gradient-text">Knowledge</span></h2>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>How well do you know the Indian election process?</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Question {currentQ + 1} of {total}</span>
          <span className="text-sm font-bold gradient-text">Score: {score}</span>
        </div>
        <div className="w-full h-1.5 rounded-full mb-8" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, var(--accent-saffron), var(--accent-blue))' }} animate={{ width: `${((currentQ + 1) / total) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>

        {/* Question */}
        <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="glass-card p-6 mb-6">
          <h3 className="text-lg font-semibold mb-6">{q.question}</h3>
          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              let cls = 'quiz-option';
              if (showResult && idx === q.correctIndex) cls += ' correct';
              else if (showResult && idx === selected && !isCorrect) cls += ' incorrect';
              return (
                <motion.button key={idx} whileTap={selected === null ? { scale: 0.98 } : {}} onClick={() => handleSelect(idx)} className={`${cls} w-full text-left flex items-center gap-3`} disabled={selected !== null}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm">{opt}</span>
                  {showResult && idx === q.correctIndex && <CheckCircle className="w-5 h-5 ml-auto text-[var(--accent-green)]" />}
                  {showResult && idx === selected && !isCorrect && idx !== q.correctIndex && <XCircle className="w-5 h-5 ml-auto text-[var(--accent-rose)]" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Explanation */}
        {showResult && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 mb-6" style={{ borderColor: isCorrect ? 'rgba(34,197,94,0.3)' : 'rgba(244,63,94,0.3)' }}>
            <p className="text-sm font-semibold mb-1" style={{ color: isCorrect ? 'var(--accent-green)' : 'var(--accent-rose)' }}>
              {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{q.explanation}</p>
          </motion.div>
        )}

        {showResult && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-right">
            <button onClick={handleNext} className="btn-primary inline-flex items-center gap-2">
              {currentQ < total - 1 ? 'Next Question' : 'See Results'} <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
