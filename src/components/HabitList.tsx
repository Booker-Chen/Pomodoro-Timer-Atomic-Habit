import React from 'react';
import { Sparkles, Plus, Edit3, CheckCircle2 } from 'lucide-react';
import { Habit, ModalType } from '../types';
import { ICON_OPTIONS } from '../constants';

interface HabitListProps {
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  handleOpenAddModal: (type: ModalType, item?: any) => void;
  today: string;
}

export const HabitList: React.FC<HabitListProps> = ({
  habits,
  setHabits,
  handleOpenAddModal,
  today
}) => {
  return (
    <section className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Sparkles size={14} className="text-amber-500" /> 日常小習慣
        </h3>
        <button onClick={() => handleOpenAddModal('habit')} className="p-1.5 rounded-lg bg-amber-500 text-white shadow-md hover:scale-110 active:scale-95 transition-all"><Plus size={16} /></button>
      </div>
      
      <div className="grid gap-3">
        {habits.length === 0 && <p className="text-center text-slate-300 py-4 italic text-sm">點擊右上方 + 建立日常小習慣</p>}
        {habits.map(habit => {
          const isDone = habit.completedDates.includes(today);
          const Icon = ICON_OPTIONS.find(i => i.id === habit.icon)?.icon || CheckCircle2;
          return (
            <div 
              key={habit.id}
              className={`bg-white/60 p-5 rounded-3xl border-2 transition-all flex items-center justify-between group ${
                isDone ? 'border-amber-400 shadow-amber-50 bg-amber-50/50' : 'border-transparent shadow-sm'
              }`}
            >
              <div 
                onClick={() => {
                  setHabits(habits.map(h => h.id === habit.id ? {
                    ...h,
                    completedDates: isDone ? h.completedDates.filter(d => d !== today) : [...h.completedDates, today]
                  } : h));
                }}
                className="flex items-center gap-4 flex-1 cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isDone ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-300'}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className={`font-black text-sm ${isDone ? 'text-amber-700' : 'text-slate-600'}`}>{habit.name}</p>
                  <p className="text-[8px] font-black text-slate-300 uppercase tracking-tighter">累積：{habit.completedDates.length} 次</p>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenAddModal('editHabit', habit)} className="p-2 text-slate-300 hover:text-indigo-400"><Edit3 size={16} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
