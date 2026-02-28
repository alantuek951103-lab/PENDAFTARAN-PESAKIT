
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <span className="material-symbols-outlined text-xl">search</span>
          </span>
          <input
            className="block w-full pl-10 pr-3 py-2 border-transparent bg-slate-50 rounded-lg focus:ring-primary focus:border-primary text-sm transition-all"
            placeholder="Cari pesakit (No. KP / Nama)..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-6">
        <div className="flex gap-1">
          <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2.5 right-2.5 size-1.5 bg-red-500 rounded-full border border-white"></span>
          </button>
          <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-50">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">{user.name}</p>
            <p className="text-[11px] text-slate-500 mt-1 uppercase font-semibold">{user.designation}</p>
          </div>
          <div 
            className="size-10 rounded-full bg-cover bg-center ring-2 ring-primary/20 border border-white shadow-sm"
            style={{ backgroundImage: `url(${user.avatar})` }}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
