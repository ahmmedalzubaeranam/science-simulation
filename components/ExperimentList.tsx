import React from 'react';
import type { Experiment } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

interface ExperimentListProps {
  experiments: Experiment[];
  selectedExperiment: Experiment | null;
  onSelectExperiment: (experiment: Experiment) => void;
}

const ExperimentList: React.FC<ExperimentListProps> = ({
  experiments,
  selectedExperiment,
  onSelectExperiment,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h2 className="text-xl font-bold text-slate-700 mb-4 px-2">{t.experimentsTitle}</h2>
      <ul className="space-y-2">
        {experiments.map((exp) => (
          <li key={exp.id}>
            <button
              onClick={() => onSelectExperiment(exp)}
              className={`w-full text-left flex items-center gap-4 p-3 rounded-lg transition-all duration-200 ${
                selectedExperiment?.id === exp.id
                  ? 'bg-emerald-100 text-emerald-800 font-semibold'
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              <div className={`p-2 rounded-md ${selectedExperiment?.id === exp.id ? 'bg-emerald-200' : 'bg-slate-100'}`}>
                {exp.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{language === 'bn' ? exp.title : exp.titleEn}</h3>
                <p className="text-sm opacity-80">{language === 'bn' ? exp.description : exp.descriptionEn}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperimentList;