import React from 'react';
import { Home, MessageSquare, Database, Info, Mail, LogIn, LogOut, User, Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout, 
  onOpenAuth, 
  isOpen, 
  setIsOpen 
}) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'AI Chatbot', icon: MessageSquare },
    { id: 'products', label: 'Products', icon: Database },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header / Brand */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-slate-100 bg-gradient-to-r from-medical-50 to-white">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-150 shadow-sm overflow-hidden">
              <img src={logoImg} alt="Medica Logo" className="h-full w-full object-cover" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-800 tracking-tight leading-none block">Medica Corp</span>
              <span className="text-[10px] text-medical-600 font-semibold tracking-wider uppercase block mt-0.5">Healthcare AI</span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`
                  flex w-full items-center space-x-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200
                  ${isActive 
                    ? 'bg-medical-50 text-medical-700 shadow-sm shadow-medical-500/5' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
                `}
              >
                <Icon className={`h-5 w-5 transition-transform duration-200 ${isActive ? 'text-medical-600 scale-105' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile / Auth Section */}
        <div className="border-t border-slate-100 p-4 bg-slate-50/50">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-100 text-medical-700 font-semibold">
                  <User className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="flex w-full items-center justify-center space-x-2 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all duration-200"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-center">
              <p className="text-xs text-slate-500 mb-3">Log in to sync your search history across consultations.</p>
              <button
                onClick={onOpenAuth}
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-700 py-2.5 text-sm font-semibold text-white hover:from-medical-700 hover:to-medical-800 shadow-sm shadow-medical-500/10 transition-all duration-200"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In / Register</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
