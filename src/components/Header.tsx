import React from 'react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { ATMOSPHERES } from '../constants';
import { Atmosphere } from '../types';

interface HeaderProps {
  currentAtmosphere: string;
  setCurrentAtmosphere: (key: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  theme: Atmosphere;
}

export const Header: React.FC<HeaderProps> = ({
  currentAtmosphere,
  setCurrentAtmosphere,
  isMuted,
  setIsMuted,
  theme
}) => {
  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-2">
        <div className={`w-10 h-10 ${theme.bgBtn} rounded-2xl flex items-center justify-center text-white cute-shadow`}>
          <Heart fill="white" size={20} />
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">萌萌專念</h1>
      </div>
      <div className="flex gap-2 items-center">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-2 rounded-xl border transition-all ${isMuted ? 'bg-white/50 text-slate-400' : 'bg-white text-indigo-500 shadow-sm'}`}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        {Object.keys(ATMOSPHERES).map(key => {
          const AtmoIcon = ATMOSPHERES[key].icon;
          return (
            <button 
              key={key}
              onClick={() => setCurrentAtmosphere(key)}
              className={`p-2 rounded-xl border transition-all ${
                currentAtmosphere === key ? 'bg-white border-white shadow-md scale-110' : 'bg-white/30 border-transparent opacity-50'
              }`}
            >
              <AtmoIcon size={18} className={ATMOSPHERES[key].accent} />
            </button>
          );
        })}
      </div>
    </header>
  );
};
