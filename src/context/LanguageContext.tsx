'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  region: string;
  setRegion: (region: string) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [region, setRegionState] = useState<string>('National');

  useEffect(() => {
    const savedLang = localStorage.getItem('votewise_lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'hi')) {
      setLanguageState(savedLang);
    }

    const savedRegion = localStorage.getItem('votewise_region');
    if (savedRegion) setRegionState(savedRegion);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('votewise_lang', lang);
  };

  const setRegion = (r: string) => {
    setRegionState(r);
    localStorage.setItem('votewise_region', r);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, region, setRegion, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
