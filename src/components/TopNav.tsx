import React from 'react';
import { ViewMode } from '../types';

interface TopNavProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  cartCount: number;
}

export const TopNav: React.FC<TopNavProps> = ({ currentView, onSelectView, cartCount }) => {
  const isGuestView = currentView === 'guest-ordering' || currentView === 'guest-tracker';

  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#bfc9c3]/30 px-4 md:px-8 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Mobile menu logo */}
        <div className="md:hidden flex items-center gap-2">
          <span className="font-headline-md font-bold text-[#003527] text-lg">MenuSync</span>
        </div>

        {/* Mode Switcher Pill */}
        <div className="flex bg-[#eceeeb] rounded-xl p-1 text-xs font-label-md">
          <button
            onClick={() => onSelectView('kitchen-queue')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              !isGuestView && currentView !== 'login'
                ? 'bg-white text-[#003527] font-bold shadow-sm'
                : 'text-[#404944] hover:text-[#191c1b]'
            }`}
          >
            Staff Portal
          </button>
          <button
            onClick={() => onSelectView('guest-ordering')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              isGuestView
                ? 'bg-white text-[#003527] font-bold shadow-sm'
                : 'text-[#404944] hover:text-[#191c1b]'
            }`}
          >
            <span>Guest Dining</span>
            {cartCount > 0 && (
              <span className="bg-[#003527] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Guest Navigation Bar Links */}
      {isGuestView ? (
        <div className="flex items-center gap-4 text-sm font-label-md">
          <button
            onClick={() => onSelectView('guest-ordering')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              currentView === 'guest-ordering'
                ? 'text-[#003527] font-bold border-b-2 border-[#003527]'
                : 'text-[#404944] hover:text-[#003527]'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => onSelectView('guest-tracker')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              currentView === 'guest-tracker'
                ? 'text-[#003527] font-bold border-b-2 border-[#003527]'
                : 'text-[#404944] hover:text-[#003527]'
            }`}
          >
            Track Order #MS-9283
          </button>
        </div>
      ) : (
        /* Staff Bar Quick View Badges */
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#f2f4f1] border border-[#bfc9c3]/30 rounded-xl text-xs font-label-sm">
            <span className="w-2 h-2 rounded-full bg-[#006c49] animate-pulse"></span>
            <span className="text-[#006c49] font-bold">System Online</span>
          </div>

          <div className="flex -space-x-2">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVz4Zekep_z2OwlZLvxKXRYIfHAy1VnfznHxBv1geK7oB2VBTAxpHA5pMgtjgUtbI8vJEAz8vA0rkHxTN4hRniJGNr-9GHYtS-F_p1GWVGdegKRODNhVhNJZo-IfLHa2EvCkZzrbYDZ5OrRvo7NGJUuLK7rGHMojVVUJR5vp8u-PBcY4EQsssdxF2ajepkdYfoNUlvqbW34oJlbkjlaGR_oGJRjdY3T09cGTsyNWl5E3sUIwlQODhKUweq5nGyrgyRvdn9k0gi6V8g"
              alt="Manager Avatar"
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
            />
            <div className="w-8 h-8 rounded-full bg-[#e1e3e0] border-2 border-white flex items-center justify-center text-[10px] font-bold text-[#404944]">
              +3
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
