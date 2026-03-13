import React from 'react';
import { RotateCcw, Play, Pause, Sparkles } from 'lucide-react';
import { Atmosphere, TimerMode } from '../types';

interface TimerProps {
  workMinutes: number;
  setWorkMinutes: (mins: number) => void;
  breakMinutes: number;
  setBreakMinutes: (mins: number) => void;
  timeLeft: number;
  setTimeLeft: (time: number) => void;
  isActive: boolean;
  toggleTimer: () => void;
  resetTimer: () => void;
  timerMode: TimerMode;
  theme: Atmosphere;
  showQuote: boolean;
  toggleQuote: () => void;
  currentQuote: string;
}

export const Timer: React.FC<TimerProps> = ({
  workMinutes,
  setWorkMinutes,
  breakMinutes,
  setBreakMinutes,
  timeLeft,
  setTimeLeft,
  isActive,
  toggleTimer,
  resetTimer,
  timerMode,
  theme,
  showQuote,
  toggleQuote,
  currentQuote
}) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalSeconds = timerMode === 'work' ? workMinutes * 60 : breakMinutes * 60;
  const timerProgress = (timeLeft / totalSeconds);

  const isWorkDisabled = timerMode === 'work' && (isActive || timeLeft < workMinutes * 60);
  const isBreakDisabled = timerMode === 'break' && (isActive || timeLeft < breakMinutes * 60);

  return (
    <section className="bg-white/80 backdrop-blur-xl p-8 rounded-[3rem] shadow-xl border border-white mb-10 text-center relative overflow-hidden">
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex gap-4 mb-8 bg-white/40 px-6 py-2 rounded-full border border-white shadow-inner">
          <div className="flex flex-col items-center">
            <input 
              type="number" 
              value={workMinutes} 
              disabled={isWorkDisabled}
              onChange={(e) => { 
                const v = parseInt(e.target.value) || 1; 
                setWorkMinutes(v); 
                if (timerMode === 'work') setTimeLeft(v*60); 
              }} 
              className="w-10 text-center bg-transparent font-black text-slate-800 outline-none disabled:opacity-30" 
            />
            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">工作</span>
          </div>
          <div className="text-slate-300 font-black self-center">:</div>
          <div className="flex flex-col items-center">
            <input 
              type="number" 
              value={breakMinutes} 
              disabled={isBreakDisabled}
              onChange={(e) => { 
                const v = parseInt(e.target.value) || 1; 
                setBreakMinutes(v); 
                if (timerMode === 'break') setTimeLeft(v*60); 
              }} 
              className="w-10 text-center bg-transparent font-black text-slate-800 outline-none disabled:opacity-30" 
            />
            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">休息</span>
          </div>
        </div>

        <div className="relative w-64 h-64 flex items-center justify-center mb-10">
          <svg className="absolute w-full h-full -rotate-90">
            <circle cx="128" cy="128" r="115" fill="transparent" stroke="#E2E8F0" strokeWidth="12" className="opacity-30" />
            <circle 
              cx="128" cy="128" r="115" 
              fill="transparent" 
              stroke="currentColor" 
              strokeWidth="12" 
              strokeDasharray={722}
              strokeDashoffset={722 * (1 - timerProgress)}
              strokeLinecap="round"
              className={`transition-all duration-1000 ${theme.accent}`}
            />
          </svg>
          
          <div className="flex flex-col items-center">
            <div className={`text-6xl mb-2 transition-all duration-1000 ${isActive ? 'animate-bounce-gentle scale-125' : 'scale-100'}`}>
              {timerMode === 'work' ? (theme.mascot) : '☕'}
            </div>
            <h2 className="text-6xl font-black text-slate-800 tracking-tighter tabular-nums">
              {formatTime(timeLeft)}
            </h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
              {timerMode === 'work' ? theme.name : '小休片刻'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={resetTimer} className="p-4 text-slate-300 hover:text-slate-600 transition-colors">
            <RotateCcw size={24} />
          </button>
          <button 
            onClick={toggleTimer}
            className={`w-20 h-20 rounded-full flex items-center justify-center text-white cute-shadow transition-all active:scale-90 ${theme.bgBtn}`}
          >
            {isActive ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
          </button>
          <button 
            onClick={toggleQuote}
            className={`p-4 transition-colors ${showQuote ? theme.accent : 'text-slate-300 hover:text-slate-600'}`}
          >
            <Sparkles size={24} />
          </button>
        </div>

        <div className={`mt-6 px-4 transition-all duration-300 overflow-hidden ${showQuote ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
          <p className="text-[12px] font-bold text-slate-600 italic text-center leading-relaxed">
            「{currentQuote}」
          </p>
        </div>
      </div>
    </section>
  );
};
