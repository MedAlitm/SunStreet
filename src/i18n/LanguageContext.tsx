import { createContext, useContext, useState, ReactNode } from 'react';
import translations, { Lang } from './translations';

type TranslationValue = { en: string; fr: string };

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const t = (path: string): string => {
    const keys = path.split('.');
    let result: unknown = translations;
    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = (result as Record<string, unknown>)[key];
      } else {
        return path; // fallback: return the path itself
      }
    }
    if (result && typeof result === 'object' && lang in result) {
      return (result as TranslationValue)[lang];
    }
    return path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLang must be used within LanguageProvider');
  return context;
}
