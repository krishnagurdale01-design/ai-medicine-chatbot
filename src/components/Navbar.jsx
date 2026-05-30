import React from 'react';
import { Menu, User } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ onToggleSidebar, user, onOpenAuth }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-200 bg-white/85 backdrop-blur-md px-6 lg:hidden">
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleSidebar}
          className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700 focus:outline-none"
        >
          <Menu className="h-5 w-5" />
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-150 shadow-sm overflow-hidden">
            <img src={logoImg} alt="Medica Logo" className="h-full w-full object-cover" />
          </div>
          <span className="font-extrabold text-base text-slate-800 tracking-tight">Medica</span>
        </div>
      </div>

      <div>
        {user ? (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-medical-100 text-medical-700 font-semibold text-xs border border-medical-200">
            {user.name.substring(0, 2).toUpperCase()}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
          >
            <User className="h-4 w-4" />
          </button>
        )}
      </div>
    </header>
  );
}
