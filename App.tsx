import React, { useState } from 'react';
import Header from './components/Header';
import ExperimentList from './components/ExperimentList';
import ExperimentView from './components/ExperimentView';
import { EXPERIMENTS } from './constants';
import type { Experiment } from './types';
import { ScienceJarIcon } from './components/icons';
import { useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';

const App: React.FC = () => {
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(EXPERIMENTS[0] || null);
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="flex flex-col md:flex-row max-w-7xl mx-auto p-4 md:p-6 gap-6">
        <aside className="w-full md:w-1/3 lg:w-1/4">
          <ExperimentList
            experiments={EXPERIMENTS}
            selectedExperiment={selectedExperiment}
            onSelectExperiment={setSelectedExperiment}
          />
        </aside>
        <div className="w-full md:w-2/3 lg:w-3/4">
          {selectedExperiment ? (
            <ExperimentView experiment={selectedExperiment} key={selectedExperiment.id} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full bg-white rounded-xl p-8 shadow-sm text-center">
              <ScienceJarIcon className="w-24 h-24 text-emerald-300 mb-4" />
              <h2 className="text-2xl font-bold text-slate-700">{t.selectExperimentTitle}</h2>
              <p className="text-slate-500 mt-2">{t.selectExperimentSubtitle}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;