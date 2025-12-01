import React from 'react';
import { PlayerCondition } from '../types';
import { ExternalLink, Calendar } from 'lucide-react';

interface ComparisonViewProps {
  conditions: PlayerCondition[];
  onReset: () => void;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ conditions, onReset }) => {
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

  return (
    <div className="w-full max-w-full mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">選手比較レポート</h2>
        <p className="text-slate-500 text-sm">直近1週間のコンディション & 今シーズンの詳細成績</p>
      </div>

      <div className="overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex gap-4 min-w-max sm:min-w-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center items-start">
          {conditions.map((condition, index) => (
            <div key={index} className="w-80 sm:w-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col h-[800px]">
              {/* Header / Mood (Fixed at top) */}
              <div className="p-6 pb-0 flex flex-col items-center text-center flex-shrink-0">
                 <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-4 shadow-lg ${getBgColor(condition.score)} text-white transition-transform hover:scale-105`}>
                    <span className="text-4xl font-bold drop-shadow-md">
                      {condition.kaomoji}
                    </span>
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-1">{condition.playerName}</h3>
                 <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600 mb-2">
                    {condition.moodTitle} (Score: {condition.score})
                 </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-grow overflow-y-auto custom-scrollbar">
                
                {/* Short Summary */}
                <div className="px-6 py-4 text-sm text-slate-600 leading-relaxed border-b border-slate-50">
                   <p>{condition.summary}</p>
                </div>

                {/* Season Stats Summary (All Items) */}
                <div className="p-4 bg-slate-50 border-t border-slate-100">
                   <div className="flex items-center justify-center text-slate-400 mb-3 sticky top-0 bg-slate-50 py-1 z-10">
                     <Calendar className="w-3 h-3 mr-1" />
                     <h4 className="text-[10px] font-bold uppercase tracking-wider">Season Stats</h4>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-2">
                      {condition.seasonStats?.map((stat, i) => (
                         <div key={i} className="bg-white p-2 rounded-lg border border-slate-200 text-center shadow-sm hover:border-blue-200 transition-colors">
                            <div className="text-[9px] text-slate-400 truncate uppercase tracking-tight mb-0.5" title={stat.label}>{stat.label}</div>
                            <div className="text-sm font-bold text-slate-700 font-mono tracking-tighter truncate" title={stat.value}>{stat.value}</div>
                         </div>
                      ))}
                   </div>
                   {(!condition.seasonStats || condition.seasonStats.length === 0) && (
                       <div className="text-center text-xs text-slate-400 py-4">データなし</div>
                   )}
                </div>
              </div>

              {/* Footer / Link (Fixed at bottom) */}
              <div className="p-4 bg-slate-50/80 backdrop-blur-sm mt-auto border-t border-slate-100 flex-shrink-0">
                 {condition.sources[0] && (
                    <a
                      href={condition.sources[0].uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center text-xs text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      詳細情報 <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                 )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-white border-2 border-slate-200 text-slate-600 font-bold rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
        >
          新しい検索・比較をする
        </button>
      </div>
    </div>
  );
};

export default ComparisonView;