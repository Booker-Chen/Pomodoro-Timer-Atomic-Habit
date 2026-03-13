import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { ModalType, IconOption } from '../types';
import { ICON_OPTIONS } from '../constants';

interface ItemModalProps {
  showAddModal: ModalType;
  setShowAddModal: (type: ModalType) => void;
  newItemName: string;
  setNewItemName: (name: string) => void;
  newItemTarget: number;
  setNewItemTarget: (target: number) => void;
  selectedIcon: string;
  setSelectedIcon: (icon: string) => void;
  editingItem: any;
  saveItem: () => void;
  deleteItem: (id: number, type: 'task' | 'habit') => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({
  showAddModal,
  setShowAddModal,
  newItemName,
  setNewItemName,
  newItemTarget,
  setNewItemTarget,
  selectedIcon,
  setSelectedIcon,
  editingItem,
  saveItem,
  deleteItem
}) => {
  if (!showAddModal) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-sm rounded-[3rem] p-10 space-y-8 animate-in zoom-in-95 duration-200 cute-shadow">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black text-slate-800">
            {showAddModal.includes('task') ? '專注任務' : '習慣設定'} ✨
          </h2>
          <button onClick={() => setShowAddModal(null)} className="text-slate-300 hover:text-slate-600"><X /></button>
        </div>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">名稱</label>
            <input 
              type="text" 
              value={newItemName} 
              onChange={(e) => setNewItemName(e.target.value)} 
              placeholder="輸入一個可愛的名字..." 
              className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:border-indigo-400 outline-none transition-all font-bold text-slate-700" 
            />
          </div>
          
          {showAddModal.includes('task') && (
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">目標分鐘數</label>
              <input 
                type="number" 
                value={newItemTarget} 
                onChange={(e) => setNewItemTarget(parseInt(e.target.value) || 0)} 
                className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:border-indigo-400 outline-none transition-all font-bold" 
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">選擇小圖標</label>
            <div className="flex gap-2.5 mt-2 flex-wrap">
              {ICON_OPTIONS.map(opt => (
                <button 
                  key={opt.id} 
                  onClick={() => setSelectedIcon(opt.id)} 
                  className={`p-4 rounded-2xl transition-all ${selectedIcon === opt.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}
                >
                  <opt.icon size={20} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {editingItem && (
             <button 
               type="button"
               onClick={() => {
                 const type = (showAddModal === 'task' || showAddModal === 'editTask') ? 'task' : 'habit';
                 deleteItem(editingItem.id, type);
               }} 
               className="p-5 bg-rose-50 text-rose-500 rounded-3xl font-black hover:bg-rose-100 transition-colors"
             >
               <Trash2 size={24} />
             </button>
          )}
          <button 
            onClick={saveItem} 
            className="flex-1 py-5 bg-indigo-600 text-white rounded-3xl font-black shadow-xl shadow-indigo-100 active:scale-95 transition-all"
          >
            儲存並開始
          </button>
        </div>
      </div>
    </div>
  );
};
