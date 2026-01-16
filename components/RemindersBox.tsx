
import React, { useState } from 'react';
import { Reminder } from '../types';
import { 
  MoreVertical, 
  Plus, 
  Check, 
  Trash2, 
  Star, 
  Copy,
  AlertCircle,
  X,
  Maximize2
} from 'lucide-react';

const RemindersBox: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', text: 'Revisar protótipo do Thoth e garantir que todas as interações de glassmorphism estejam fluidas para a apresentação final.', completed: false, isHighlighted: true, timestamp: Date.now() },
    { id: '2', text: 'Reunião com o time de dev para discutir a implementação do Gemini Live API e as melhorias de latência no VoiceLab.', completed: true, isHighlighted: false, timestamp: Date.now() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [selectedReminder, setSelectedReminder] = useState<Reminder | null>(null);

  const addReminder = () => {
    if (!inputValue.trim()) return;
    const newReminder: Reminder = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false,
      isHighlighted: false,
      timestamp: Date.now()
    };
    setReminders([newReminder, ...reminders]);
    setInputValue('');
  };

  const toggleComplete = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
    setActiveMenu(null);
    if (selectedReminder?.id === id) setSelectedReminder(null);
  };

  const toggleHighlight = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, isHighlighted: !r.isHighlighted } : r));
    setActiveMenu(null);
  };

  const duplicateReminder = (id: string) => {
    const reminder = reminders.find(r => r.id === id);
    if (reminder) {
      const duplicated: Reminder = { ...reminder, id: Date.now().toString(), timestamp: Date.now() };
      setReminders([duplicated, ...reminders]);
    }
    setActiveMenu(null);
  };

  return (
    <div className="w-full lg:w-[315px] h-[350px] glass-panel rounded-2xl p-5 flex flex-col shadow-lg relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">Lembretes</h3>
          <AlertCircle size={14} className="text-slate-300" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#006c55] mt-1 opacity-80">Organização</span>
      </div>

      {/* Input de Cadastro */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addReminder()}
            placeholder="Novo lembrete..."
            className="w-full h-10 pl-4 pr-10 bg-white/40 border border-white/60 rounded-xl text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006c55]/20 focus:bg-white transition-all"
          />
          <button 
            onClick={addReminder}
            className="absolute right-1 top-1 w-8 h-8 flex items-center justify-center bg-[#006c55] text-white rounded-lg hover:bg-[#005a46] transition-colors"
          >
            <Plus size={16} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Lista de Lembretes */}
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1">
        {reminders.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-40 text-center">
            <Check size={32} className="mb-2" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Nada pendente</p>
          </div>
        ) : (
          reminders.map((reminder) => (
            <div 
              key={reminder.id}
              className={`group relative flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${
                reminder.isHighlighted 
                ? 'bg-[#006c55]/10 border-[#006c55]/30 shadow-sm' 
                : 'bg-white/40 border-white/60 hover:bg-white/60'
              }`}
            >
              {/* Checkbox */}
              <button 
                onClick={() => toggleComplete(reminder.id)}
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-all flex-shrink-0 ${
                  reminder.completed 
                  ? 'bg-[#006c55] text-white border-transparent' 
                  : 'bg-white border-2 border-slate-200'
                }`}
              >
                {reminder.completed && <Check size={12} strokeWidth={4} />}
              </button>

              {/* Texto Clicável para Abrir */}
              <div 
                className="flex-1 min-w-0 cursor-pointer"
                onClick={() => setSelectedReminder(reminder)}
              >
                <p className={`text-[12px] font-bold truncate transition-all ${
                  reminder.completed ? 'text-slate-400 line-through' : 'text-slate-700'
                }`}>
                  {reminder.text}
                </p>
              </div>

              {/* Menu Trigger */}
              <button 
                onClick={() => setActiveMenu(activeMenu === reminder.id ? null : reminder.id)}
                className="p-1 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <MoreVertical size={14} />
              </button>

              {/* Dropdown Menu */}
              {activeMenu === reminder.id && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setActiveMenu(null)} />
                  <div className="absolute right-2 top-10 w-36 bg-white rounded-xl shadow-xl border border-slate-100 z-50 py-1.5 animate-in fade-in zoom-in-95 duration-200">
                    <button 
                      onClick={() => setSelectedReminder(reminder)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <Maximize2 size={12} /> Abrir Lembrete
                    </button>
                    <button 
                      onClick={() => toggleHighlight(reminder.id)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <Star size={12} className={reminder.isHighlighted ? "fill-yellow-400 text-yellow-400" : ""} />
                      {reminder.isHighlighted ? 'Remover Destaque' : 'Destacar'}
                    </button>
                    <button 
                      onClick={() => duplicateReminder(reminder.id)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <Copy size={12} /> Duplicar
                    </button>
                    <div className="h-px bg-slate-50 my-1 mx-2" />
                    <button 
                      onClick={() => deleteReminder(reminder.id)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={12} /> Excluir
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modal de Leitura Completa */}
      {selectedReminder && (
        <div 
          className="absolute inset-0 z-[60] bg-white/80 backdrop-blur-md p-6 flex flex-col animate-in fade-in zoom-in-95 duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <span className={`text-[10px] font-black uppercase tracking-widest ${selectedReminder.isHighlighted ? 'text-[#006c55]' : 'text-slate-400'}`}>
              {selectedReminder.isHighlighted ? 'Prioritário' : 'Lembrete'}
            </span>
            <button 
              onClick={() => setSelectedReminder(null)}
              className="p-1 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <p className={`text-[15px] font-black leading-relaxed text-slate-900 ${selectedReminder.completed ? 'opacity-50' : ''}`}>
              {selectedReminder.text}
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">
              {new Date(selectedReminder.timestamp).toLocaleDateString()} • {new Date(selectedReminder.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
            <button 
              onClick={() => { toggleComplete(selectedReminder.id); setSelectedReminder(null); }}
              className="px-4 py-2 bg-[#006c55] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#005a46] transition-all active:scale-95 shadow-lg shadow-[#006c55]/20"
            >
              {selectedReminder.completed ? 'Marcar como Pendente' : 'Concluir Agora'}
            </button>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default RemindersBox;
