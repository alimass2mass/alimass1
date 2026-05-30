import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  lang: 'en' | 'ar';
  setLang: (lang: 'en' | 'ar') => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ lang, setLang }) => {
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700/60 bg-slate-800/40 text-slate-300 hover:text-white hover:bg-slate-700/50 hover:border-violet-500 transition-all text-xs font-semibold backdrop-blur-md cursor-pointer"
      id="lang-toggle-btn"
    >
      <Globe className="w-4.5 h-4.5 text-violet-400" />
      <span>{lang === 'en' ? 'العربية' : 'English'}</span>
    </button>
  );
};
