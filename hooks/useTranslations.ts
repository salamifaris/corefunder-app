import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

// Helper function to get nested properties from an object using a dot-notation string
const get = (obj: any, path: string, defaultValue: string = path): string => {
  const keys = path.split('.');
  let result = obj;
  for (const key of keys) {
    if (result === undefined || result === null) {
      return defaultValue;
    }
    result = result[key];
  }
  return result === undefined ? defaultValue : result;
};

export const useTranslations = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslations must be used within a LanguageProvider');
  }

  const { translations } = context;

  const t = (key: string, variables: Record<string, string | number> = {}): string => {
    let translation = get(translations, key, key);
    
    // Replace placeholders like {{variable}}
    Object.keys(variables).forEach(varKey => {
      const regex = new RegExp(`{{${varKey}}}`, 'g');
      translation = translation.replace(regex, String(variables[varKey]));
    });

    return translation;
  };

  return { ...context, t };
};