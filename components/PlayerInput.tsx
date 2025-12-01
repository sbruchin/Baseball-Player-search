import React, { useState } from 'react';
import { Search, Users } from 'lucide-react';

interface PlayerInputProps {
  onSearch: (name: string) => void;
  isLoading: boolean;
}

const SUGGESTIONS = [
  "大谷翔平", "村上宗隆", "ジャッジ", "佐藤輝明", "山本由伸"
];

const COMPARISON_SUGGESTIONS = [
  "大谷翔平, ジャッジ",
  "村上宗隆, 岡本和真",
  "山本由伸, 今永昇太"
];

const PlayerInput: React.FC<PlayerInputProps> = ({ onSearch, isLoading }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSearch(name.trim());
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="選手名 (複数可: 大谷翔平, ジャッジ)"
          className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-slate-200 bg-white text-lg shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !name.trim()}
          className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-6 rounded-full font-bold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? '解析中...' : '診断'}
        </button>
      </form>
      
      <div className="space-y-3">
        <div className="flex flex-wrap justify-center gap-2 items-center">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Single:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setName(s);
                onSearch(s);
              }}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-full hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 items-center">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center">
            <Users className="w-3 h-3 mr-1" />
            Compare:
          </span>
          {COMPARISON_SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setName(s);
                onSearch(s);
              }}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-slate-600 hover:bg-blue-100 hover:text-blue-700 hover:border-blue-200 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerInput;