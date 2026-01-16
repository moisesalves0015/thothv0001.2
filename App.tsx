
import React, { useState } from 'react';
import SidebarFeed from './components/SidebarFeed';
import ConnectionSuggestions from './components/ConnectionSuggestions';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import UtilityHeader from './components/UtilityHeader';
import RemindersBox from './components/RemindersBox';
import PrintHistoryBox from './components/PrintHistoryBox';

const App: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-transparent">
      {/* Topbar - Mobile/Tablet */}
      <Topbar />

      {/* Sidebar - Desktop */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main Content */}
      <main 
        className={`flex-1 transition-all duration-300 min-h-screen pt-[72px] lg:pt-[24px] 
          ${isCollapsed ? 'lg:ml-[80px]' : 'lg:ml-[280px]'} ml-0 flex flex-col items-center overflow-x-hidden`}
      >
        <div className="w-full px-4 md:px-6 lg:px-0 lg:w-[1005px] flex flex-col box-border">
          
          <UtilityHeader />

          <div className="flex flex-col gap-[30px] mt-0">
            <div className="flex flex-col gap-1 px-1 lg:px-0">
               <h1 className="text-[28px] md:text-[32px] font-black text-slate-900 tracking-tight leading-tight">
                 Bem-vindo, Moisés
               </h1>
               <p className="text-slate-500 text-sm">Confira o que há de novo na Thoth.</p>
            </div>

            {/* Seção do Feed - Caixa G (1005px) */}
            <section className="w-full min-h-[460px]">
              <SidebarFeed title="Feed" />
            </section>

            {/* Row 1: ConnectionSuggestions (M - 660px) + RemindersBox (P - 315px) */}
            <div className="flex flex-col lg:flex-row gap-[30px] w-full">
              <div className="w-full lg:w-[660px]">
                <ConnectionSuggestions />
              </div>
              <div className="w-full lg:w-[315px]">
                <RemindersBox />
              </div>
            </div>

            {/* Row 2: Placeholder M (660px) + PrintHistory (P - 315px) */}
            <div className="flex flex-col lg:flex-row gap-[30px] w-full">
              <div className="w-full lg:w-[660px] h-[350px] glass-panel rounded-2xl p-6 flex flex-col shadow-lg">
                <div className="flex flex-col mb-4">
                  <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">Análise de Engajamento</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#006c55] mt-1 opacity-80">Caixa M (660px)</span>
                </div>
                <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-white/30">
                  <p className="text-slate-400 text-sm font-medium">Espaço reservado para gráficos e métricas</p>
                </div>
              </div>

              <div className="w-full lg:w-[315px]">
                <PrintHistoryBox />
              </div>
            </div>

            <footer className="text-center py-12">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Thoth Creative Suite • 2024</p>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
