import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';
import { Language } from '../../types';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useTranslations();

  const switchLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => switchLanguage(Language.EN)}
        className={`px-2 py-1 rounded-md transition-colors ${language === Language.EN ? 'bg-primary-100' : 'hover:bg-gray-100'}`}
        aria-label="Switch to English"
      >
        <span role="img" aria-label="UK Flag">🇬🇧</span> EN
      </button>
      <button
        onClick={() => switchLanguage(Language.FR)}
        className={`px-2 py-1 rounded-md transition-colors ${language === Language.FR ? 'bg-primary-100' : 'hover:bg-gray-100'}`}
        aria-label="Switch to French"
      >
        <span role="img" aria-label="France Flag">🇫🇷</span> FR
      </button>
    </div>
  );
};

export default LanguageSwitcher;