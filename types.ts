import React from 'react';

export type SimulationType = 'PLANT_GROWTH' | 'COLOR_MIXING' | 'VOLCANO';

export interface Experiment {
  id: string;
  // Bengali fields
  title: string;
  description: string;
  explanation: string;
  project: string;
  // English fields
  titleEn: string;
  descriptionEn: string;
  explanationEn: string;
  projectEn: string;
  // Common fields
  icon: React.ReactNode;
  simulationType: SimulationType;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}