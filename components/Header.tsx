import React from 'react';
import LanguageToggle from './LanguageToggle';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">
            <span className="tracking-tight">The Olympiad Academy</span>
            <span className="font-normal text-slate-600"> - Virtual Science Lab</span>
          </h1>
        </div>
        <LanguageToggle />
      </div>
    </header>
  );
};

export default Header;