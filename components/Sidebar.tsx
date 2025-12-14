import React from 'react';
import { PHASES } from '../constants';
import { PhaseId } from '../types';
import { LayoutDashboard, PlayCircle, RotateCcw } from 'lucide-react';

interface SidebarProps {
  currentView: PhaseId | 'dashboard';
  onChangeView: (view: PhaseId | 'dashboard') => void;
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  onLoadDemo: () => void;
  onReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onChangeView, 
  isOpen, 
  setIsOpen,
  onLoadDemo,
  onReset
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Content */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-slate-900 text-white z-30 transform transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="p-6 border-b border-slate-700 shrink-0">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Micro SaaS Empire
          </h1>
          <p className="text-xs text-slate-400 mt-1">Inspired by Toh-Framework</p>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto flex-1">
          <button
            onClick={() => { onChangeView('dashboard'); setIsOpen(false); }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard ภาพรวม</span>
          </button>

          <div className="pt-4 pb-2">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">The Roadmap</p>
          </div>

          {PHASES.map((phase) => {
            const Icon = phase.icon;
            return (
              <button
                key={phase.id}
                onClick={() => { onChangeView(phase.id); setIsOpen(false); }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === phase.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon size={20} className={currentView === phase.id ? 'text-white' : 'text-slate-400'} />
                <div className="text-left">
                  <span className="block text-sm font-medium">{phase.title.split(':')[0]}</span>
                  <span className="block text-xs opacity-70 truncate w-40">{phase.subtitle}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2 shrink-0 bg-slate-900">
             <div className="text-xs text-slate-500 font-semibold px-2 mb-2 uppercase">Demo & Reset</div>
             <button 
                onClick={() => { onLoadDemo(); setIsOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm"
              >
                <PlayCircle size={18} className="text-green-400" />
                <span>โหลดตัวอย่าง Demo</span>
              </button>
              <button 
                onClick={() => { 
                    if(window.confirm('ต้องการล้างข้อมูลทั้งหมดหรือไม่?')) {
                        onReset(); 
                        setIsOpen(false); 
                    }
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-red-400 transition-colors text-sm"
              >
                <RotateCcw size={18} />
                <span>เริ่มใหม่ทั้งหมด</span>
              </button>
              
              <div className="pt-2 px-2">
                <a 
                href="https://tohframework.dev/th" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full text-center py-2 border border-slate-700 rounded-lg text-xs text-slate-500 hover:text-white hover:border-slate-500 transition-colors"
                >
                Visit Toh-Framework
                </a>
             </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;