import React, { createContext, useState, useMemo } from 'react';
import type { Language } from '../types';
import { Language as LangEnum } from '../types';
import en from '../translations/en.json';
import fr from '../translations/fr.json';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, any>;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translationsData = { en, fr };

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(LangEnum.EN);

  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    translations: translationsData[language],
  }), [language]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};