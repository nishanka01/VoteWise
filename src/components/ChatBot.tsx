'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { faqDatabase, suggestedMessages } from '@/data/electionData';
import { useLanguage } from '@/context/LanguageContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

function findAnswer(input: string): string {
  const lower = input.toLowerCase();
  
  // Simple scoring for better matches
  let bestMatch = { score: 0, answer: '' };

  for (const faq of faqDatabase) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > bestMatch.score) {
      bestMatch = { score, answer: faq.answer };
    }
  }

  if (bestMatch.score > 0) return bestMatch.answer;

  const fallbacks = [
    "I'm still learning about that specific topic. Could you try asking about voter registration, EVMs, or eligibility?",
    "That's a good question! I don't have the exact details on that yet, but I can help with general voting procedures.",
    "I'm not quite sure about that. Try one of the suggested topics or check our Voter Guide for more details!",
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

export default function ChatBot() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const greeting = language === 'en' 
      ? "Hi! 👋 I'm VoteWise Assistant. Ask me anything about the Indian election process — registration, eligibility, EVMs, NOTA, and more!"
      : "नमस्ते! 👋 मैं वोटवाइज सहायक हूँ। भारतीय चुनाव प्रक्रिया के बारे में कुछ भी पूछें - पंजीकरण, पात्रता, EVM, NOTA, और बहुत कुछ!";
    setMessages([{ id: 0, text: greeting, sender: 'bot' }]);
  }, [language]);
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), text: text.trim(), sender: 'user' };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Prepare history for AI context
      const history = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });

      const data = await response.json();

      if (data.text) {
        setMessages((m) => [...m, { id: Date.now() + 1, text: data.text, sender: 'bot' }]);
      } else {
        throw new Error('No AI response');
      }
    } catch (error) {
      console.warn('AI Chat failed, falling back to local database:', error);
      // Fallback to local keyword search
      const answer = findAnswer(text);
      setMessages((m) => [...m, { id: Date.now() + 1, text: answer, sender: 'bot' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 300); }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-amber))', display: isOpen ? 'none' : 'flex' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: ['0 0 20px rgba(255,107,53,0.3)', '0 0 40px rgba(255,107,53,0.5)', '0 0 20px rgba(255,107,53,0.3)'] }}
        transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden flex flex-col"
            style={{ height: '520px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-elevated)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ background: 'linear-gradient(135deg, rgba(255,107,53,0.15), rgba(59,130,246,0.15))', borderBottom: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.2)' }}>
                  <Bot className="w-4 h-4" style={{ color: 'var(--accent-blue)' }} />
                </div>
                <div>
                  <p className="text-sm font-semibold">VoteWise Assistant</p>
                  <p className="text-xs" style={{ color: 'var(--accent-green)' }}>● Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                <X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="flex items-end gap-1.5 max-w-[85%]">
                    {msg.sender === 'bot' && <Bot className="w-4 h-4 flex-shrink-0 mb-1" style={{ color: 'var(--accent-blue)' }} />}
                    <div className={msg.sender === 'user' ? 'chat-bubble-user px-4 py-2.5' : 'chat-bubble-bot px-4 py-2.5'}>
                      <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                    </div>
                    {msg.sender === 'user' && <User className="w-4 h-4 flex-shrink-0 mb-1" style={{ color: 'var(--accent-purple)' }} />}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-end gap-1.5">
                  <Bot className="w-4 h-4 flex-shrink-0 mb-1" style={{ color: 'var(--accent-blue)' }} />
                  <div className="chat-bubble-bot px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="w-2 h-2 rounded-full" style={{ background: 'var(--text-muted)' }} animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggested messages */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {suggestedMessages.slice(0, 4).map((s) => (
                  <button key={s} onClick={() => sendMessage(s)} className="text-xs px-3 py-1.5 rounded-full transition-all hover:bg-white/10" style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)', border: '1px solid rgba(59,130,246,0.2)' }}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about elections..."
                  className="flex-1 text-sm px-4 py-2.5 rounded-xl outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
                <button type="submit" className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105" style={{ background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-amber))' }} disabled={!input.trim()}>
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
