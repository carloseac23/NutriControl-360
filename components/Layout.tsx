import React from 'react';
import { LayoutDashboard, Scale, Utensils, BookOpen } from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onChangeView }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Inicio' },
    { id: 'tracker', icon: Scale, label: 'Peso' },
    { id: 'nutrition', icon: Utensils, label: 'Nutrición' },
    { id: 'education', icon: BookOpen, label: 'Aprende' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-slate-200">
      
      {/* Header */}
      <header className="bg-white px-6 py-4 border-b border-slate-100 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0F004F] to-[#1B008B]">
          NutriControl 360
        </h1>
        <div className="w-8 h-8 bg-[#1B008B]/10 rounded-full flex items-center justify-center text-[#1B008B] font-bold text-xs">
          NC
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full bg-white border-t border-slate-100 px-6 py-3 pb-6 flex justify-between items-center z-20">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id as ViewState)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-[#ED1650]' : 'text-slate-400 hover:text-[#1B008B]'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};