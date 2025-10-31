import React from 'react';
import type { Experiment } from '../types';
import PlantGrowthSim from './simulations/PlantGrowthSim';
import ColorMixingSim from './simulations/ColorMixingSim';
import VolcanoSim from './simulations/VolcanoSim';
import AskAI from './AskAI';
import MarkdownRenderer from './MarkdownRenderer';
import { BookOpenIcon, LightbulbIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

interface ExperimentViewProps {
  experiment: Experiment;
}

const ExperimentView: React.FC<ExperimentViewProps> = ({ experiment }) => {
  const { language } = useLanguage();
  const t = translations[language];

  const renderSimulation = () => {
    switch (experiment.simulationType) {
      case 'PLANT_GROWTH':
        return <PlantGrowthSim />;
      case 'COLOR_MIXING':
        return <ColorMixingSim />;
      case 'VOLCANO':
        return <VolcanoSim />;
      default:
        return <div>No simulation available.</div>;
    }
  };
  
  const currentTitle = language === 'bn' ? experiment.title : experiment.titleEn;
  const currentExplanation = language === 'bn' ? experiment.explanation : experiment.explanationEn;
  const currentProject = language === 'bn' ? experiment.project : experiment.projectEn;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">{currentTitle}</h2>
        {renderSimulation()}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-slate-700 mb-3 flex items-center gap-2">
            <BookOpenIcon className="w-6 h-6 text-emerald-500" />
            {t.howItWorks}
          </h3>
          <MarkdownRenderer content={currentExplanation} />
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-slate-700 mb-3 flex items-center gap-2">
            <LightbulbIcon className="w-6 h-6 text-yellow-500" />
            {t.doItYourself}
          </h3>
          <MarkdownRenderer content={currentProject} />
        </div>
      </div>
      
      <AskAI experimentTopic={currentTitle} />
    </div>
  );
};

export default ExperimentView;