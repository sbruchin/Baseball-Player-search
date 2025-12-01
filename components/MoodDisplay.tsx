import React from 'react';
import { PlayerCondition } from '../types';

interface MoodDisplayProps {
  condition: PlayerCondition;
}

const MoodDisplay: React.FC<MoodDisplayProps> = ({ condition }) => {
  const getBgColor = (score: number) => {
    switch (score) {
      case 5: return 'bg-rose-500 shadow-rose-200';
      case 4: return 'bg-orange-400 shadow-orange-200';
      case 3: return 'bg-green-500 shadow-green-200';
      case 2: return 'bg-blue-400 shadow-blue-200';
      case 1: return 'bg-slate-500 shadow-slate-200';
      default: return 'bg-slate-400';
    }
  };

  const getTextColor = (score: number) => {
    switch (score) {
      case 5: return 'text-rose-600';
      case 4: return 'text-orange-500';
      case 3: return 'text-green-600';
      case 2: return 'text-blue-500';
      case 1: return 'text-slate-600';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="flex flex-col items-center py-8 animate-in fade-in zoom-in duration-500">
      <div className={`relative w-48 h-48 sm:w-64 sm:h-64 rounded-full flex items-center justify-center mb-6 shadow-xl ${getBgColor(condition.score)} text-white transition-all`}>
        <div className="absolute inset-2 border-4 border-white/20 rounded-full border-dashed animate-[spin_10s_linear_infinite]"></div>
        <span className="text-6xl sm:text-7xl font-bold whitespace-nowrap drop-shadow-md">
          {condition.kaomoji}
        </span>
        <div className="absolute -bottom-4 bg-white text-slate-800 px-4 py-1 rounded-full text-sm font-bold shadow-md border border-slate-100">
            Weekly Score: {condition.score}/5
        </div>
      </div>
      
      <h2 className={`text-2xl sm:text-3xl font-bold mb-2 ${getTextColor(condition.score)}`}>
        {condition.moodTitle}
      </h2>
      <p className="text-slate-400 text-sm">
        直近7日間の調子
      </p>
    </div>
  );
};

export default MoodDisplay;
