
'use client';

import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import englishTranslations from '@/locales/en.json';

export type Language = 'English' | 'Arabic' | 'Urdu';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Cache to store loaded translations
const translationsCache: Partial<Record<Language, Record<string, string>>> = {
    'English': englishTranslations
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('English');
  const [translations, setTranslations] = useState<Record<string, string>>(englishTranslations);

  useEffect(() => {
    // Set initial direction
    if (language === 'Arabic' || language === 'Urdu') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    
    if (lang === 'Arabic' || lang === 'Urdu') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    const loadTranslations = async () => {
        // Use cached translations if available
        if (translationsCache[lang]) {
            setTranslations(translationsCache[lang]!);
            return;
        }

        // Otherwise, import the language file
        try {
            const translationModule = await import(`@/locales/${lang.toLowerCase()}.json`);
            const loadedTranslations = translationModule.default;
            translationsCache[lang] = loadedTranslations; // Cache the newly loaded translations
            setTranslations(loadedTranslations);
        } catch (error) {
            console.error(`Could not load translations for ${lang}`, error);
            setTranslations(englishTranslations); // Fallback to English on error
        }
    };
    
    loadTranslations();

  }, []);

  const t = useCallback((key: string): string => {
    // Fallback logic: Try the current language, then English, then return the key
    return translations[key] || englishTranslations[key as keyof typeof englishTranslations] || key;
  }, [translations]);

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
