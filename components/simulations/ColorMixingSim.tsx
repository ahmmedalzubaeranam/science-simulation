import React, { useState, DragEvent } from 'react';
import { RotateCcwIcon } from '../icons';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

// FIX: Introduce a strict type for color IDs to prevent type errors when indexing translation objects.
const PRIMARY_COLOR_IDS = ['red', 'yellow', 'blue'] as const;
type ColorId = typeof PRIMARY_COLOR_IDS[number];

const PRIMARY_COLORS: { id: ColorId; hex: string }[] = [
  { id: 'red', hex: '#ef4444' },
  { id: 'yellow', hex: '#facc15' },
  { id: 'blue', hex: '#3b82f6' },
];

const BeakerIcon = ({ color = '#e5e7eb', className = '' }) => (
  <svg viewBox="0 0 100 120" className={className}>
    <path d="M10 10 H 90 V 15 H 85 V 110 A 10 10 0 0 1 75 120 H 25 A 10 10 0 0 1 15 110 V 15 H 10 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
    <rect x="16" y="20" width="68" height="95" style={{ fill: color, transition: 'fill 0.5s ease' }} />
  </svg>
);

const ColorMixingSim: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].colorSim;
  const [mixedColors, setMixedColors] = useState<Set<ColorId>>(new Set());
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, colorId: ColorId) => {
    e.dataTransfer.setData('colorId', colorId);
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };
  
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const colorId = e.dataTransfer.getData('colorId');
    if (colorId) {
      setMixedColors(prev => new Set(prev).add(colorId as ColorId));
    }
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setMixedColors(new Set());
  };

  const getMixedColor = () => {
    const colors = Array.from(mixedColors);
    if (colors.length === 0) return { name: t.empty, hex: '#e5e7eb' };
    if (colors.length === 1) {
      // FIX: Cast `colors[0]` to `ColorId` to resolve the "unknown index type" error.
      // The type inference for the state-derived `colors` array is not always reliable.
      const colorKey = colors[0] as ColorId;
      return { name: t.colors[colorKey], hex: PRIMARY_COLORS.find(c => c.id === colorKey)?.hex || '#e5e7eb' };
    }
    if (colors.length > 2) return { name: t.brown, hex: '#78350f' };

    const sortedColors = colors.sort().join(',');
    if (sortedColors === 'blue,red') return { name: t.purple, hex: '#8b5cf6' };
    if (sortedColors === 'red,yellow') return { name: t.orange, hex: '#f97316' };
    if (sortedColors === 'blue,yellow') return { name: t.green, hex: '#22c55e' };
    
    return { name: t.mixture, hex: '#e5e7eb' };
  };

  const result = getMixedColor();

  return (
    <div className="flex flex-col items-center justify-around p-4 bg-slate-100 rounded-lg min-h-[350px]">
      <div className="flex w-full justify-around items-end">
        {PRIMARY_COLORS.map(color => (
          <div key={color.id} className="flex flex-col items-center">
            <div
              draggable
              onDragStart={(e) => handleDragStart(e, color.id)}
              onDragEnd={handleDragEnd}
              className="w-16 h-16 rounded-full cursor-grab active:cursor-grabbing transition-transform duration-200 hover:scale-110"
              style={{ backgroundColor: color.hex }}
              aria-label={`${t.colors[color.id]} color`}
            />
            <p className="mt-2 font-semibold text-slate-700">{t.colors[color.id]}</p>
          </div>
        ))}
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`relative flex flex-col items-center justify-center p-4 transition-all duration-300 rounded-2xl ${isDragging ? 'bg-blue-100 scale-105' : 'bg-transparent'}`}
      >
        <BeakerIcon color={result.hex} className="w-40 h-48"/>
        <p className="mt-2 text-xl font-bold text-slate-800 h-8">{result.name}</p>
        <p className="text-sm text-slate-500">{t.dragHere}</p>
      </div>
      
      <button
        onClick={handleReset}
        className="flex items-center gap-2 px-4 py-2 mt-4 font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
      >
        <RotateCcwIcon className="w-5 h-5"/>
        {t.reset}
      </button>
    </div>
  );
};

export default ColorMixingSim;