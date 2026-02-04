import React from 'react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, currentPage, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <header className="sticky top-4 z-20 px-4">
        <div className="max-w-7xl mx-auto h-18 bg-white/80 backdrop-blur-md border border-white/50 rounded-2xl shadow-lg flex items-center justify-between px-6 py-3 transition-all hover:shadow-xl hover:translate-y-[-2px]">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30 transform transition-transform group-hover:rotate-12">
              AI
            </div>
            <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 tracking-tight">SupportVoice</span>
          </div>

          <nav className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-slate-500 hidden md:block bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                  <span className="font-bold text-slate-700">{user.name}</span>
                </span>
                
                {user.role === 'admin' && (
                  <button 
                    onClick={() => onNavigate('admin')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
                      currentPage === 'admin' 
                        ? 'bg-blue-100 text-blue-700 border-blue-200' 
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Dashboard
                  </button>
                )}
                
                <button 
                  onClick={() => onNavigate('support')}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
                    currentPage === 'support' 
                      ? 'bg-blue-100 text-blue-700 border-blue-200' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Live Support
                </button>

                <button
                  onClick={onLogout}
                  className="px-4 py-2 rounded-xl text-sm font-bold bg-red-50 text-red-600 border-b-4 border-red-100 hover:bg-red-100 transition-all active:border-b-0 active:translate-y-1"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="btn-3d-blue px-6 py-2 rounded-xl font-bold shadow-lg shadow-blue-500/20"
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {children}
      </main>
      
      <footer className="py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm font-medium">
          &copy; 2024 VoiceAI Support System
        </div>
      </footer>
    </div>
  );
};