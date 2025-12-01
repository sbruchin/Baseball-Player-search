import React, { useState } from 'react';
import PlayerInput from './components/PlayerInput';
import ResultCard from './components/ResultCard';
import ComparisonView from './components/ComparisonView';
import { PlayerCondition, LoadingState } from './types';
import { fetchPlayerCondition } from './services/geminiService';
import { Trophy, TrendingUp, AlertCircle, Users } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  // Store an array of conditions for multiple players
  const [playerConditions, setPlayerConditions] = useState<PlayerCondition[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = async (input: string) => {
    setLoadingState(LoadingState.LOADING);
    setErrorMsg(null);
    setPlayerConditions([]);

    // Split input by comma, Japanese comma, or spaces
    const names = input.split(/[,、\s]+/).filter(n => n.trim().length > 0);

    if (names.length === 0) {
        setLoadingState(LoadingState.IDLE);
        return;
    }

    try {
      // Fetch all players in parallel
      const promises = names.map(name => fetchPlayerCondition(name));
      const results = await Promise.all(promises);
      
      setPlayerConditions(results);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setLoadingState(LoadingState.ERROR);
      setErrorMsg("情報の取得に失敗しました。選手名が正しいか確認するか、しばらく経ってから再度お試しください。");
    }
  };

  const handleReset = () => {
    setLoadingState(LoadingState.IDLE);
    setPlayerConditions([]);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-100 to-slate-50 -z-10"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-200/20 rounded-full blur-3xl -z-10"></div>

      <header className="mb-8 text-center space-y-2">
        <div className="inline-flex items-center justify-center space-x-2 bg-white px-4 py-1.5 rounded-full shadow-sm mb-4">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold text-slate-500 tracking-wider">NPB & MLB PLAYERS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight drop-shadow-sm">
          選手の<span className="text-blue-600">成績調子</span>比べ
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
          Gemini AIが直近1週間の成績を分析し、<br className="hidden sm:block"/>選手のコンディションを顔文字で可視化します。
        </p>
      </header>

      <main className="w-full max-w-6xl z-10 flex flex-col items-center">
        {loadingState === LoadingState.IDLE && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center">
             <PlayerInput onSearch={handleSearch} isLoading={false} />
             
             <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-slate-500 max-w-3xl mx-auto w-full">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                   <TrendingUp className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                   <h3 className="font-bold text-slate-700 text-sm">リアルタイム分析</h3>
                   <p className="text-xs mt-1">直近の試合結果をWeb検索</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                   <Users className="w-6 h-6 mx-auto mb-2 text-rose-400" />
                   <h3 className="font-bold text-slate-700 text-sm">選手比較機能</h3>
                   <p className="text-xs mt-1">複数選手を同時入力して比較</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                   <span className="text-2xl block mb-1">⚾</span>
                   <h3 className="font-bold text-slate-700 text-sm">日米プロ野球対応</h3>
                   <p className="text-xs mt-1">好きな選手を検索可能</p>
                </div>
             </div>
          </div>
        )}

        {loadingState === LoadingState.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-300">
            <div className="relative">
               <div className="w-20 h-20 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-2xl">⚾</span>
               </div>
            </div>
            <p className="mt-8 text-lg font-bold text-slate-700">データを分析中...</p>
            <p className="text-slate-500 text-sm mt-2">複数選手の場合は時間がかかることがあります</p>
          </div>
        )}

        {loadingState === LoadingState.ERROR && (
          <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-lg border border-red-100 text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">エラーが発生しました</h3>
            <p className="text-slate-600 mb-6 text-sm">{errorMsg}</p>
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold transition-colors"
            >
              戻る
            </button>
          </div>
        )}

        {loadingState === LoadingState.SUCCESS && playerConditions.length > 0 && (
          <div className="w-full">
            {playerConditions.length === 1 ? (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
                <ResultCard condition={playerConditions[0]} onReset={handleReset} />
              </div>
            ) : (
              <ComparisonView conditions={playerConditions} onReset={handleReset} />
            )}
          </div>
        )}
      </main>

      <footer className="mt-12 text-slate-400 text-xs">
        <p>Powered by Google Gemini API</p>
      </footer>
    </div>
  );
};

export default App;