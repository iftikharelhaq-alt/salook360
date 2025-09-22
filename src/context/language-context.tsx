
'use client';

import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import enTranslations from '@/locales/en.json';

type Language = 'en' | 'ar' | 'ur';
type Translations = Record<string, string>;
type InterpolationValues = Record<string, string | number>;


interface LanguageContextType {
  language: Language;
  translations: Translations;
  setLanguage: (language: Language) => void;
  t: (key: string, values?: InterpolationValues) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// A simple in-memory cache
const translationsCache: Partial<Record<Language, Translations>> = {
  en: enTranslations,
};

async function loadTranslations(language: Language): Promise<Translations> {
  if (translationsCache[language]) {
    return translationsCache[language] as Translations;
  }

  try {
    const module = await import(`@/locales/${language}.json`);
    translationsCache[language] = module.default;
    return module.default;
  } catch (error) {
    console.error(`Could not load translations for ${language}`, error);
    return enTranslations; // Fallback to English
  }
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [translations, setTranslations] = useState<Translations>(enTranslations);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' || language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = useCallback(async (lang: Language) => {
    if (lang === language) return;

    const newTranslations = await loadTranslations(lang);
    setTranslations(newTranslations);
    setLanguageState(lang);
  }, [language]);

  const t = useCallback((key: string, values?: InterpolationValues): string => {
    const template = translations[key] || enTranslations[key] || key;
    if (!values) {
        return template;
    }
    return template.replace(/\{(\w+)\}/g, (placeholder, placeholderKey) => {
        return String(values[placeholderKey] !== undefined ? values[placeholderKey] : placeholder);
    });
  }, [translations]);

  const value = {
    language,
    translations,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
