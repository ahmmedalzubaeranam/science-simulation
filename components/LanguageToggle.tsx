import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageToggle: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="relative flex items-center w-20 h-9 rounded-full bg-slate-200 p-1 cursor-pointer" onClick={toggleLanguage}>
      <div
        className="absolute w-9 h-7 bg-white rounded-full shadow-md transform transition-transform duration-300"
        style={{ transform: language === 'bn' ? 'translateX(0px)' : 'translateX(44px)' }}
      />
      <div className="flex justify-around w-full">
        <span className={`z-10 font-bold ${language === 'bn' ? 'text-emerald-600' : 'text-slate-500'}`}>
          BN
        </span>
        <span className={`z-10 font-bold ${language === 'en' ? 'text-emerald-600' : 'text-slate-500'}`}>
          EN
        </span>
      </div>
    </div>
  );
};

export default LanguageToggle;