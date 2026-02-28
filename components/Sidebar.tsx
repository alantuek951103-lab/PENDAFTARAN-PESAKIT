
import React from 'react';
import { NavLink } from 'react-router-dom';
import { User } from '../types';
import { MENU_ITEMS } from '../constants';

interface SidebarProps {
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 hidden lg:flex">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-primary size-10 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <span className="material-symbols-outlined text-2xl">local_hospital</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold leading-tight">KK BANDAR TUN RAZAK</h1>
            <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">Sistem Pengurusan</p>
          </div>
        </div>
        
        <nav className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Menu Utama</p>
          {MENU_ITEMS.map((item) => {
            if (item.adminOnly && user.role !== 'SUPERADMIN' && user.role !== 'ADMIN') return null;
            
            return (
              <NavLink
                key={item.id}
                to={`/${item.id}`}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm ${
                    isActive 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-100 bg-slate-50/50">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-bold hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200 group">
          <span className="material-symbols-outlined text-lg">logout</span>
          <span>Log Keluar</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
