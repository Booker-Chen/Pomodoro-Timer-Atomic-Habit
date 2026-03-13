import React from 'react';
import { Target, Plus, Edit3, Sparkles } from 'lucide-react';
import { Atmosphere, Task, ModalType } from '../types';
import { ICON_OPTIONS } from '../constants';

interface TaskListProps {
  tasks: Task[];
  selectedTaskId: number | null;
  setSelectedTaskId: (id: number | null) => void;
  isActive: boolean;
  theme: Atmosphere;
  handleOpenAddModal: (type: ModalType, item?: any) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  selectedTaskId,
  setSelectedTaskId,
  isActive,
  theme,
  handleOpenAddModal
}) => {
  return (
    <section className="space-y-4 mb-10">
      <div className="flex justify-between items-center px-2">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Target size={14} className={theme.accent} /> 正在專注的事項
        </h3>
        <button 
          onClick={() => handleOpenAddModal('task')} 
          className={`p-1.5 rounded-lg ${theme.bgBtn} text-white shadow-md hover:scale-110 active:scale-95 transition-all`}
        >
          <Plus size={16} />
        </button>
      </div>
      
      <div className="grid gap-4">
        {tasks.length === 0 && <p className="text-center text-slate-300 py-4 italic text-sm">點擊右上方 + 建立專注任務</p>}
        {tasks.map(task => {
          const isSelected = selectedTaskId === task.id;
          const Icon = ICON_OPTIONS.find(i => i.id === task.icon)?.icon || Target;
          const progress = (task.current / task.target) * 100;

          return (
            <div 
              key={task.id}
              onClick={() => !isActive && setSelectedTaskId(task.id)}
              className={`relative group bg-white/60 p-6 rounded-[2.5rem] border-4 transition-all cursor-pointer ${
                isSelected ? `${theme.border} shadow-xl scale-[1.02] bg-white` : 'border-transparent shadow-sm hover:bg-white/80'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isSelected ? theme.bgBtn : 'bg-slate-100'} text-white transition-colors`}>
                    <Icon size={24} className={isSelected ? 'text-white' : 'text-slate-300'} />
                  </div>
                  <div>
                    <p className={`font-black text-lg ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>{task.name}</p>
                    <p className="text-xs font-bold text-slate-400">
                      {Math.floor(task.current)} / {task.target} 分鐘
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); handleOpenAddModal('editTask', task); }} className="p-2 text-slate-300 hover:text-indigo-400"><Edit3 size={18} /></button>
                </div>
              </div>

              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${isSelected ? theme.bgBtn : 'bg-slate-300'}`}
                  style={{ width: `${Math.min(100, progress)}%` }}
                />
              </div>
              {progress >= 100 && (
                <div className="mt-2 flex items-center gap-1 text-[10px] font-black text-emerald-500">
                  <Sparkles size={10} /> 目標已達成！
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
