import React from 'react';
import { ViewMode } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenNewOrder: () => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  onOpenNewOrder,
  onLogout,
}) => {
  const navItems: { id: ViewMode; label: string; icon: string }[] = [
    { id: 'kitchen-queue', label: 'Kitchen Queue', icon: 'outdoor_grill' },
    { id: 'kitchen-dashboard', label: 'Live Dashboard', icon: 'dashboard' },
    { id: 'menu-admin', label: 'Menu Admin', icon: 'restaurant_menu' },
    { id: 'tables', label: 'Tables', icon: 'grid_view' },
    { id: 'analytics', label: 'Analytics', icon: 'insights' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 bg-[#f2f4f1] border-r border-[#bfc9c3]/20 w-64 p-4 text-[#191c1b]">
      {/* Brand Section */}
      <div className="mb-6 px-2">
        <div className="flex items-center gap-2">
          <span className="font-headline-md text-xl font-bold text-[#003527]">
            MenuSync Pro
          </span>
        </div>
        <p className="font-label-sm text-xs text-[#404944] opacity-70 mt-0.5">
          Downtown Bistro
        </p>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectView(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-label-md text-sm transition-all duration-200 text-left ${
                isActive
                  ? 'bg-[#064e3b] text-[#80bea6] font-bold shadow-sm translate-x-1'
                  : 'text-[#404944] hover:bg-[#e1e3e0]/50 hover:text-[#191c1b]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-xl ${
                  isActive ? 'fill-1' : ''
                }`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-[#bfc9c3]/20 space-y-2">
        <button
          onClick={onOpenNewOrder}
          className="w-full bg-[#003527] text-white font-label-md text-sm py-3 rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-md shadow-[#003527]/10 flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Order
        </button>

        <button
          onClick={() => onSelectView('guest-ordering')}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-[#404944] hover:bg-[#e1e3e0]/50 rounded-xl transition-all text-xs font-label-sm"
        >
          <span className="material-symbols-outlined text-lg">storefront</span>
          <span>Switch to Guest View</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-[#ba1a1a] hover:bg-[#ffdad6]/40 rounded-xl transition-all text-xs font-label-sm"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};
