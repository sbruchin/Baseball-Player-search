import React from 'react';
import { PlayerCondition } from '../types';
import MoodDisplay from './MoodDisplay';
import { ExternalLink, Info, Calendar } from 'lucide-react';

interface ResultCardProps {
  condition: PlayerCondition;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ condition, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-8 pb-4 bg-slate-50/50">
         <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
              {condition.playerName}
            </h1>
            <div className="h-1 w-16 bg-blue-500 mx-auto mt-2 rounded-full"></div>
         </div>

         <MoodDisplay condition={condition} />
      </div>

      <div className="p-8 space-y-6">
        
        {/* Season Stats Section */}
        {condition.seasonStats && condition.seasonStats.length > 0 && (
          <div className="bg-slate-800 text-white p-5 rounded-2xl shadow-md">
             <h3 className="flex items-center text-blue-300 font-bold mb-3 text-xs uppercase tracking-wider">
               <Calendar className="w-4 h-4 mr-2" />
               Season Stats & Sabermetrics
             </h3>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
               {condition.seasonStats.map((stat, idx) => (
                 <div key={idx} className="bg-slate-700/50 p-2.5 rounded-lg border border-slate-600 flex flex-col justify-between h-full hover:bg-slate-700 transition-colors">
                   <div className="text-slate-400 text-[10px] mb-1 truncate font-bold uppercase tracking-tight" title={stat.label}>{stat.label}</div>
                   <div className="text-base font-bold font-mono tracking-tight text-white truncate" title={stat.value}>{stat.value}</div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* Analysis Section */}
        <div className="space-y-4">
          <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
            <h3 className="flex items-center text-blue-800 font-bold mb-2">
              <Info className="w-5 h-5 mr-2" />
              成績サマリー
            </h3>
            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
              {condition.summary}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-800 text-lg">評価理由</h3>
            <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
              {condition.reasoning}
            </p>
          </div>
        </div>

        {/* Sources Section */}
        {condition.sources.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              参照データ (Google Search)
            </h4>
            <div className="flex flex-wrap gap-2">
              {condition.sources.map((source, idx) => (
                <a
                  key={idx}
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <span className="truncate max-w-[150px]">{source.title}</span>
                  <ExternalLink className="w-3 h-3 ml-1 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="pt-6">
          <button
            onClick={onReset}
            className="w-full py-3 rounded-xl border-2 border-slate-200 text-slate-600 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            別の選手を診断する
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;