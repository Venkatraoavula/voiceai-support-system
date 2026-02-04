import React from 'react';

interface LoginProps {
  onLogin: (role: 'user' | 'admin') => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="max-w-4xl mx-auto mt-10 perspective-1000">
      <div className="text-center mb-12 animate-pop-in">
        <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-6 shadow-2xl shadow-blue-500/40 animate-float transform rotate-3">
          AI
        </div>
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
        <p className="text-slate-500 mt-3 text-lg font-medium">Select a role to enter the 3D Experience</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 px-4">
        {/* User Card */}
        <button
          onClick={() => onLogin('user')}
          className="group relative bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.3)] text-left"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-32 h-32 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
            U
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Guest User</h3>
          <p className="text-slate-500 font-medium">Experience the voice AI interface as a customer.</p>
          <div className="mt-6 flex items-center text-blue-600 font-bold group-hover:gap-2 transition-all">
            Login Now <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
          </div>
        </button>

        {/* Admin Card */}
        <button
          onClick={() => onLogin('admin')}
          className="group relative bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] text-left overflow-hidden"
        >
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-slate-800 rounded-full blur-3xl opacity-50"></div>
          <div className="w-16 h-16 rounded-2xl bg-slate-800 text-white flex items-center justify-center text-2xl font-bold mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/50">
            A
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Administrator</h3>
          <p className="text-slate-400 font-medium">Access the dashboard to view tickets and analytics.</p>
          <div className="mt-6 flex items-center text-white font-bold group-hover:gap-2 transition-all">
            Access Dashboard <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
          </div>
        </button>
      </div>
    </div>
  );
};