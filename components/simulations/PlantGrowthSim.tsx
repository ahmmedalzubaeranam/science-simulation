import React, { useState, DragEvent } from 'react';
import { SunIcon, DropletsIcon, ArrowRightIcon, RotateCcwIcon } from '../icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

const PLANT_STAGES = [
  // Stage 0: Seed
  (
    <div className="text-center transition-opacity duration-500">
      <div className="w-8 h-4 bg-yellow-900/50 rounded-full mx-auto"></div>
      <p className="text-sm text-yellow-800 mt-1">বীজ / Seed</p>
    </div>
  ),
  // Stage 1: Sprout
  (
    <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto transition-all duration-500">
      <path d="M50 80 C 50 60, 40 60, 45 50" stroke="#65a30d" fill="none" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 80 C 50 60, 60 60, 55 50" stroke="#65a30d" fill="none" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  // Stage 2: Sapling
  (
    <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto transition-all duration-500">
       <path d="M50 80 V 40" stroke="#84cc16" strokeWidth="5" strokeLinecap="round" />
       <path d="M50 60 C 40 55, 40 45, 50 40" stroke="#84cc16" fill="none" strokeWidth="4" strokeLinecap="round" />
       <path d="M50 60 C 60 55, 60 45, 50 40" stroke="#84cc16" fill="none" strokeWidth="4" strokeLinecap="round" />
       <path d="M50 50 C 40 45, 40 35, 50 30" stroke="#84cc16" fill="none" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  // Stage 3: Grown Plant
  (
     <svg viewBox="0 0 100 100" className="w-40 h-40 mx-auto transition-all duration-500">
       <path d="M50 80 V 30" stroke="#4d7c0f" strokeWidth="6" strokeLinecap="round" />
       <ellipse cx="65" cy="40" rx="15" ry="10" fill="#a3e635" />
       <ellipse cx="35" cy="45" rx="15" ry="10" fill="#a3e635" />
       <ellipse cx="60" cy="60" rx="15" ry="10" fill="#a3e635" />
       <ellipse cx="40" cy="65" rx="15" ry="10" fill="#a3e635" />
       <ellipse cx="50" cy="25" rx="12" ry="8" fill="#facc15" />
    </svg>
  )
];

const PlantGrowthSim: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].plantSim;

  const [growthStage, setGrowthStage] = useState(0);
  const [needs, setNeeds] = useState(new Set(['water', 'sun']));
  const [message, setMessage] = useState(t.initial);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, need: string) => {
    e.dataTransfer.setData('need', need);
    setIsDragging(true);
  };
  
  const handleDragEnd = () => setIsDragging(false);
  
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const need = e.dataTransfer.getData('need');
    if (needs.has(need)) {
      const newNeeds = new Set(needs);
      newNeeds.delete(need);
      setNeeds(newNeeds);
      
      if (newNeeds.size === 1) {
          const remainingNeed = [...newNeeds][0] === 'water' ? t.water : t.sun;
          setMessage(t.oneNeedLeft(remainingNeed));
      } else if (newNeeds.size === 0) {
          setMessage(t.needsMet);
      }
    }
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  
  const handleNextDay = () => {
    if (needs.size === 0) {
      if (growthStage < PLANT_STAGES.length - 1) {
        setGrowthStage(prev => prev + 1);
        setNeeds(new Set(['water', 'sun']));
        setMessage(t.growing);
      } else {
        setMessage(t.fullyGrown);
      }
    } else {
      let neededText = [...needs].map(n => n === 'water' ? t.water : t.sun).join(language === 'bn' ? ' ও ' : ' and ');
      setMessage(t.needsUnmet(neededText));
    }
  };
  
  const handleReset = () => {
      setGrowthStage(0);
      setNeeds(new Set(['water', 'sun']));
      setMessage(t.initial);
  }

  return (
    <div className="flex flex-col items-center justify-between p-4 bg-gradient-to-b from-sky-100 to-green-100 rounded-lg min-h-[450px]">
      <div className="flex w-full justify-around">
        <div 
          draggable={needs.has('water')}
          onDragStart={(e) => handleDragStart(e, 'water')}
          onDragEnd={handleDragEnd}
          className={`flex flex-col items-center gap-2 p-3 rounded-lg bg-blue-500 text-white shadow-md transition-opacity duration-300 ${!needs.has('water') ? 'opacity-30' : 'cursor-grab active:cursor-grabbing'}`}
        >
          <DropletsIcon className="w-8 h-8"/>
          <span>{t.water}</span>
        </div>
        <div 
          draggable={needs.has('sun')}
          onDragStart={(e) => handleDragStart(e, 'sun')}
          onDragEnd={handleDragEnd}
          className={`flex flex-col items-center gap-2 p-3 rounded-lg bg-yellow-500 text-white shadow-md transition-opacity duration-300 ${!needs.has('sun') ? 'opacity-30' : 'cursor-grab active:cursor-grabbing'}`}
        >
          <SunIcon className="w-8 h-8"/>
          <span>{t.sun}</span>
        </div>
      </div>
      
      <div 
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`w-full max-w-sm h-64 flex items-end justify-center bg-amber-700/20 rounded-t-lg p-4 border-b-8 border-amber-800 transition-all duration-300 ${isDragging ? 'bg-amber-700/30 scale-105' : ''}`}
      >
        {PLANT_STAGES[growthStage]}
      </div>
      
      <p className="text-center font-medium text-slate-700 my-4 h-12 flex items-center px-4">{message}</p>

      <div className="flex items-center justify-center gap-4">
        <button 
          onClick={handleNextDay}
          disabled={growthStage === PLANT_STAGES.length - 1}
          className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500 text-white shadow-md disabled:bg-emerald-300 disabled:cursor-not-allowed hover:bg-emerald-600 transition"
        >
          <ArrowRightIcon className="w-6 h-6"/>
          <span>{t.nextDay}</span>
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 p-3 rounded-lg bg-white text-slate-700 shadow-md hover:bg-slate-50 transition"
        >
            <RotateCcwIcon className="w-6 h-6" />
            <span>{t.reset}</span>
        </button>
      </div>
    </div>
  );
};

export default PlantGrowthSim;