import React, { useState, DragEvent, useEffect } from 'react';
import { RotateCcwIcon } from '../icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

const INGREDIENTS = [
  { id: 'baking-soda', name: 'বেকিং সোডা', nameEn: 'Baking Soda' },
  { id: 'vinegar', name: 'ভিনেগার', nameEn: 'Vinegar' },
];

const VolcanoSim: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].volcanoSim;
  const [addedIngredients, setAddedIngredients] = useState<Set<string>>(new Set());
  const [isErupting, setIsErupting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, ingredientId: string) => {
    e.dataTransfer.setData('ingredientId', ingredientId);
    setIsDragging(true);
  };
  
  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const ingredientId = e.dataTransfer.getData('ingredientId');
    if (ingredientId && !addedIngredients.has(ingredientId)) {
      setAddedIngredients(prev => new Set(prev).add(ingredientId));
    }
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setAddedIngredients(new Set());
    setIsErupting(false);
  };
  
  useEffect(() => {
    if (addedIngredients.size === INGREDIENTS.length) {
      setIsErupting(true);
      const timer = setTimeout(() => {
        // Can add logic to stop eruption after some time if needed
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [addedIngredients]);

  return (
    <div className="relative flex flex-col items-center justify-center p-4 bg-gradient-to-b from-amber-100 to-red-200 rounded-lg min-h-[400px] overflow-hidden">
      <div className="absolute top-8 left-4 right-4 flex justify-around">
        {INGREDIENTS.map(ing => (
          <div
            key={ing.id}
            draggable={!addedIngredients.has(ing.id) && !isErupting}
            onDragStart={(e) => handleDragStart(e, ing.id)}
            onDragEnd={handleDragEnd}
            className={`flex flex-col items-center gap-2 p-3 bg-white/80 rounded-lg shadow-md transition-opacity duration-300 ${addedIngredients.has(ing.id) ? 'opacity-30' : 'cursor-grab active:cursor-grabbing'}`}
          >
            <div className={`w-12 h-12 ${ing.id === 'baking-soda' ? 'bg-gray-200' : 'bg-yellow-200'} rounded-md`}></div>
            <span className="font-semibold text-sm text-slate-700">{language === 'bn' ? ing.name : ing.nameEn}</span>
          </div>
        ))}
      </div>
      
      <div 
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`relative w-64 h-48 transition-transform duration-300 ${isDragging ? 'scale-105' : ''}`}
      >
        {/* Volcano Base */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-amber-800" style={{ clipPath: 'polygon(20% 100%, 80% 100%, 100% 0, 0 0)' }}></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-amber-900" style={{ clipPath: 'polygon(25% 100%, 75% 100%, 90% 0, 10% 0)' }}></div>
        {/* Volcano Crater */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-12 h-4 bg-stone-700 rounded-full"></div>
        
        {isErupting && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-24">
            <div className="lava-flow"></div>
            <div className="lava-flow animation-delay-200"></div>
            <div className="lava-flow animation-delay-400"></div>
          </div>
        )}
      </div>
      
      <p className="absolute bottom-16 text-center font-medium text-slate-800 z-10 px-2">
        {t.instruction}
      </p>

      <button
        onClick={handleReset}
        className="absolute bottom-4 flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 bg-white/80 border border-slate-300 rounded-lg hover:bg-white transition-colors z-10"
      >
        <RotateCcwIcon className="w-5 h-5"/>
        {t.reset}
      </button>
    </div>
  );
};

export default VolcanoSim;