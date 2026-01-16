
import React, { useState, useMemo } from 'react';
import { PrintRequest } from '../types';
import { 
  Printer, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  FileText, 
  MoreHorizontal,
  Plus,
  X,
  QrCode,
  Download,
  RotateCcw,
  Settings2,
  AlertCircle,
  Archive,
  Inbox,
  Calculator,
  Info
} from 'lucide-react';

const PRINTERS_CONFIG = {
  'Biblioteca Central': { pb: 0.25, color: 1.00 },
  'Gráfica Bloco A': { pb: 0.15, color: 0.80 },
  'Laboratório 04': { pb: 0.10, color: 0.50 }
};

const PrintHistoryBox: React.FC = () => {
  const [requests, setRequests] = useState<PrintRequest[]>([
    {
      id: 'p1',
      fileName: 'TCC_Versao_Final.pdf',
      printerName: 'Gráfica Bloco A',
      pages: '1-45',
      isColor: false,
      isDuplex: true,
      totalPrice: 11.25,
      status: 'ready',
      timestamp: Date.now() - 1000 * 60 * 30,
      archived: false
    },
    {
      id: 'p2',
      fileName: 'Resumo_Calculo_III.pdf',
      printerName: 'Biblioteca Central',
      pages: '1-5, 8, 10-12',
      isColor: true,
      isDuplex: false,
      totalPrice: 9.00,
      status: 'printing',
      timestamp: Date.now() - 1000 * 60 * 5,
      archived: false
    }
  ]);

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<PrintRequest | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [viewTab, setViewTab] = useState<'active' | 'archived'>('active');

  // Form states for new print
  const [newFileName, setNewFileName] = useState('');
  const [newPrinter, setNewPrinter] = useState<keyof typeof PRINTERS_CONFIG>('Biblioteca Central');
  const [newPages, setNewPages] = useState('Todas');
  const [newIsColor, setNewIsColor] = useState(false);
  const [newIsDuplex, setNewIsDuplex] = useState(true);

  const parsePageCount = (pageStr: string): number => {
    if (pageStr.toLowerCase() === 'todas') return 20;
    try {
      const parts = pageStr.split(',').map(p => p.trim());
      let count = 0;
      parts.forEach(part => {
        if (part.includes('-')) {
          const [start, end] = part.split('-').map(Number);
          if (!isNaN(start) && !isNaN(end)) count += (end - start + 1);
        } else {
          if (!isNaN(Number(part)) && part !== '') count += 1;
        }
      });
      return count || 1;
    } catch {
      return 1;
    }
  };

  const currentPricing = useMemo(() => {
    const config = PRINTERS_CONFIG[newPrinter];
    const unitPrice = newIsColor ? config.color : config.pb;
    const pageCount = parsePageCount(newPages);
    let total = unitPrice * pageCount;
    if (newIsDuplex) total *= 0.95;
    return { total, unitPrice, pageCount };
  }, [newPrinter, newIsColor, newPages, newIsDuplex]);

  const handleAddRequest = () => {
    if (!newFileName) return;
    const newReq: PrintRequest = {
      id: Date.now().toString(),
      fileName: newFileName,
      printerName: newPrinter,
      pages: newPages,
      isColor: newIsColor,
      isDuplex: newIsDuplex,
      totalPrice: currentPricing.total,
      status: 'pending',
      timestamp: Date.now(),
      archived: false
    };
    setRequests([newReq, ...requests]);
    setIsNewModalOpen(false);
    setNewFileName('');
  };

  const toggleArchive = (id: string) => {
    setRequests(requests.map(r => r.id === id ? { ...r, archived: !r.archived } : r));
    setActiveMenu(null);
  };

  const getStatusConfig = (status: PrintRequest['status']) => {
    switch (status) {
      case 'ready':
        return { icon: <CheckCircle2 size={12} />, text: 'Pronto', class: 'bg-emerald-500/10 text-emerald-600 border-emerald-200' };
      case 'printing':
        return { icon: <Loader2 size={12} className="animate-spin" />, text: 'Imprimindo', class: 'bg-blue-500/10 text-blue-600 border-blue-200' };
      case 'cancelled':
        return { icon: <XCircle size={12} />, text: 'Cancelado', class: 'bg-red-500/10 text-red-600 border-red-200' };
      default:
        return { icon: <Clock size={12} />, text: 'Fila', class: 'bg-amber-500/10 text-amber-600 border-amber-200' };
    }
  };

  const filteredRequests = requests.filter(r => viewTab === 'active' ? !r.archived : r.archived);

  return (
    <div className="w-full lg:w-[315px] h-[350px] glass-panel rounded-2xl p-5 flex flex-col shadow-lg relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">Impressões</h3>
          <button 
            onClick={() => setIsNewModalOpen(true)}
            className="p-1.5 bg-[#006c55] text-white rounded-lg hover:bg-[#005a46] transition-all active:scale-95 shadow-md shadow-[#006c55]/20"
          >
            <Plus size={14} strokeWidth={3} />
          </button>
        </div>
        
        {/* Tabs Control - Atualizado para Ícones */}
        <div className="flex items-center gap-6 mt-3 pb-1 border-b border-white/40">
          <button 
            onClick={() => setViewTab('active')}
            className={`flex items-center gap-1.5 pb-1 transition-all ${viewTab === 'active' ? 'text-[#006c55] border-b-2 border-[#006c55]' : 'text-slate-400'}`}
          >
            <Inbox size={14} />
            <span className="text-[10px] font-black tracking-widest">({requests.filter(r => !r.archived).length})</span>
          </button>
          <button 
            onClick={() => setViewTab('archived')}
            className={`flex items-center gap-1.5 pb-1 transition-all ${viewTab === 'archived' ? 'text-[#006c55] border-b-2 border-[#006c55]' : 'text-slate-400'}`}
          >
            <Archive size={14} />
            <span className="text-[10px] font-black tracking-widest">({requests.filter(r => r.archived).length})</span>
          </button>
        </div>
      </div>

      {/* Lista de Pedidos */}
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pr-1">
        {filteredRequests.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-30">
            {viewTab === 'active' ? <Inbox size={32} /> : <Archive size={32} />}
            <span className="text-[10px] font-black uppercase tracking-widest mt-2">Nenhum registro</span>
          </div>
        ) : (
          filteredRequests.map((req) => {
            const config = getStatusConfig(req.status);
            const isMenuActive = activeMenu === req.id;
            return (
              <div 
                key={req.id}
                className={`p-3 rounded-xl bg-white/40 border border-white/60 hover:bg-white/60 transition-all group relative ${isMenuActive ? 'z-[50]' : 'z-auto'} ${req.archived ? 'opacity-70 grayscale-[0.5]' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 cursor-pointer group-hover:bg-[#006c55]/10 group-hover:text-[#006c55]"
                    onClick={() => setSelectedRequest(req)}
                  >
                    <FileText size={18} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="text-[11px] font-black text-slate-800 truncate pr-2 cursor-pointer" onClick={() => setSelectedRequest(req)}>{req.fileName}</h4>
                      <span className="text-[11px] font-black text-slate-900">R$ {req.totalPrice.toFixed(2)}</span>
                    </div>
                    
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter truncate mb-2">
                      {req.printerName} • {req.pages}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${config.class}`}>
                        {config.icon}
                        {config.text}
                      </div>
                      
                      <button 
                        onClick={() => setActiveMenu(activeMenu === req.id ? null : req.id)}
                        className="text-slate-300 hover:text-slate-600 transition-colors"
                      >
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {isMenuActive && (
                  <>
                    <div className="fixed inset-0 z-[40]" onClick={() => setActiveMenu(null)} />
                    <div className="absolute right-2 top-10 w-40 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-slate-100 z-[51] py-1.5 animate-in fade-in zoom-in-95 duration-200">
                      <button className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                        <Download size={12} /> Comprovante
                      </button>
                      <button 
                        onClick={() => {
                          setNewFileName(`Cópia: ${req.fileName}`);
                          setNewPrinter(req.printerName as any);
                          setNewIsColor(req.isColor);
                          setNewIsDuplex(req.isDuplex);
                          setNewPages(req.pages);
                          setIsNewModalOpen(true);
                          setActiveMenu(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        <RotateCcw size={12} /> Repetir Pedido
                      </button>
                      <div className="h-px bg-slate-50 my-1 mx-2" />
                      <button 
                        onClick={() => toggleArchive(req.id)}
                        className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        <Archive size={12} /> {req.archived ? 'Restaurar' : 'Arquivar'}
                      </button>
                      {req.status === 'pending' && (
                        <button 
                          onClick={() => setRequests(requests.map(r => r.id === req.id ? {...r, status: 'cancelled'} : r))}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <X size={12} /> Cancelar Fila
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modais (Permanece sem alterações estruturais conforme pedido) */}
      {isNewModalOpen && (
        <div className="absolute inset-0 z-[60] bg-white/90 backdrop-blur-md p-6 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Printer size={16} className="text-[#006c55]" />
              Configurações
            </h4>
            <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-slate-900">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Nome do Arquivo</label>
              <input 
                type="text" 
                placeholder="Ex: Apostila_Aula_01.pdf" 
                className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:ring-2 focus:ring-[#006c55]/20 focus:border-[#006c55]"
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Local</label>
                <select 
                  className="w-full h-9 px-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold"
                  value={newPrinter}
                  onChange={(e) => setNewPrinter(e.target.value as any)}
                >
                  {Object.keys(PRINTERS_CONFIG).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Páginas</label>
                <input 
                  type="text" 
                  placeholder="Ex: 1-5, 7, 10" 
                  className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                  value={newPages}
                  onChange={(e) => setNewPages(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-900 uppercase">Acabamento</span>
                <span className="text-[9px] text-slate-400">{newIsColor ? 'Colorido' : 'P&B'} • {newIsDuplex ? 'Frente/Verso' : 'Simples'}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setNewIsColor(!newIsColor)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${newIsColor ? 'bg-blue-600 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}
                >
                  <Settings2 size={14} />
                </button>
                <button 
                  onClick={() => setNewIsDuplex(!newIsDuplex)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${newIsDuplex ? 'bg-[#006c55] text-white' : 'bg-white text-slate-400 border border-slate-200'}`}
                >
                  <RotateCcw size={14} className="rotate-90" />
                </button>
              </div>
            </div>

            <div className="p-3 bg-[#006c55]/5 border border-[#006c55]/10 rounded-xl">
               <div className="flex items-center gap-2 mb-2">
                 <Calculator size={12} className="text-[#006c55]" />
                 <span className="text-[10px] font-black uppercase text-[#006c55]">Detalhamento de Custos</span>
               </div>
               <div className="space-y-1">
                 <div className="flex justify-between text-[10px] font-bold text-slate-500">
                   <span>Unitário ({newPrinter})</span>
                   <span>R$ {PRINTERS_CONFIG[newPrinter][newIsColor ? 'color' : 'pb'].toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-bold text-slate-500">
                   <span>Qtd. Páginas Detectadas</span>
                   <span>{currentPricing.pageCount} unid.</span>
                 </div>
               </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total a Pagar</span>
              <span className="text-sm font-black text-slate-900">R$ {currentPricing.total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleAddRequest}
              disabled={!newFileName}
              className="w-full h-10 bg-[#006c55] text-white rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-[#005a46] transition-all active:scale-95 disabled:opacity-50"
            >
              Emitir Ordem
            </button>
          </div>
        </div>
      )}

      {selectedRequest && (
        <div className="absolute inset-0 z-[65] bg-white/95 backdrop-blur-md p-6 flex flex-col animate-in fade-in zoom-in-95 duration-300 overflow-y-auto no-scrollbar">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#006c55]">Checkout de Retirada</span>
            <button onClick={() => setSelectedRequest(null)} className="text-slate-400 hover:text-slate-900"><X size={20} /></button>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="relative group mb-4">
              <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center border-2 border-slate-100 shadow-xl p-2">
                <QrCode size={100} className="text-slate-900" />
              </div>
            </div>
            <h5 className="text-sm font-black text-slate-900 mb-1">{selectedRequest.fileName}</h5>
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-4">{selectedRequest.printerName}</p>
          </div>

          <div className="space-y-2 flex-1">
            {[
              { label: 'Páginas', value: selectedRequest.pages },
              { label: 'Valor Pago', value: `R$ ${selectedRequest.totalPrice.toFixed(2)}`, success: true }
            ].map((item, i) => (
              <div key={i} className="flex justify-between text-[10px] border-b border-slate-50 pb-2">
                <span className="font-bold text-slate-400">{item.label}</span>
                <span className={`font-black ${item.success ? 'text-emerald-600' : 'text-slate-800'}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-white/40">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
          <div className="flex items-center gap-1.5">
            <Printer size={12} />
            <span>{requests.filter(r => !r.archived && (r.status === 'pending' || r.status === 'printing')).length} na fila</span>
          </div>
          <div className="flex items-center gap-1 text-[#006c55]">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Online</span>
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default PrintHistoryBox;
