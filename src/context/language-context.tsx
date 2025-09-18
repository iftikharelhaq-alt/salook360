
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'English' | 'Arabic' | 'Urdu';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, string>;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translationsCache: Partial<Record<Language, Record<string, string>>> = {};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('English');
  const [translations, setTranslations] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadTranslations = async () => {
      const langKey = language.toLowerCase();
      
      // Set document direction
      if (language === 'Arabic' || language === 'Urdu') {
        document.documentElement.dir = 'rtl';
      } else {
        document.documentElement.dir = 'ltr';
      }
      
      if (translationsCache[language]) {
        setTranslations(translationsCache[language]!);
        return;
      }

      try {
        const translationModule = await import(`@/locales/${langKey}.json`);
        const loadedTranslations = translationModule.default;
        translationsCache[language] = loadedTranslations;
        setTranslations(loadedTranslations);
      } catch (error) {
        console.error(`Could not load translations for ${language}`, error);
        // Fallback to English if loading fails
        if (language !== 'English') {
            const fallbackModule = await import(`@/locales/en.json`);
            setTranslations(fallbackModule.default);
        }
      }
    };

    loadTranslations();
  }, [language]);

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations, t }}>
        <div key={language}>
            {children}
        </div>
    </LanguageContext.Provider>
  );
};
