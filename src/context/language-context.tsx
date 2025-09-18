
'use client';

import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import englishTranslations from '@/locales/en.json';

export type Language = 'English' | 'Arabic' | 'Urdu';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, string>;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translationsCache: Partial<Record<Language, Record<string, string>>> = {
    'English': englishTranslations
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('English');
  const [translations, setTranslations] = useState<Record<string, string>>(englishTranslations);

  const loadTranslations = useCallback(async (lang: Language) => {
    if (translationsCache[lang]) {
        setTranslations(translationsCache[lang]!);
        return;
    }
    try {
        const translationModule = await import(`@/locales/${lang.toLowerCase()}.json`);
        const loadedTranslations = translationModule.default;
        translationsCache[lang] = loadedTranslations;
        setTranslations(loadedTranslations);
    } catch (error) {
        console.error(`Could not load translations for ${lang}`, error);
        setTranslations(englishTranslations); // Fallback to English
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (lang === 'Arabic' || lang === 'Urdu') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }
    loadTranslations(lang);
  }, [loadTranslations]);
  

  useEffect(() => {
    // Set initial direction
    if (language === 'Arabic' || language === 'Urdu') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
    // Load initial translations if not English
    if(language !== 'English'){
        loadTranslations(language);
    }
  }, []);

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
