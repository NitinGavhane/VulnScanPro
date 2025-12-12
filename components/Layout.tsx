import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  User, 
  Bell,
  Sun,
  Moon
} from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative selection:bg-indigo-100 selection:text-indigo-900 dark:selection:bg-indigo-900 dark:selection:text-indigo-100 transition-colors duration-300 text-gray-900 dark:text-gray-100">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.4] dark:opacity-[0.15]" 
           style={{ 
             backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', 
             backgroundSize: '24px 24px',
             color: isDark ? '#475569' : '#cbd5e1'
           }}>
      </div>
      
      {/* Ambient Gradient */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/20 z-0 pointer-events-none"></div>

      {/* Top Header */}
      <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200/60 dark:border-slate-800/60 sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between shadow-sm transition-colors duration-300">
         <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-1.5 rounded-lg shadow-sm shadow-indigo-200 dark:shadow-none">
               <Shield className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">VulnScan<span className="text-indigo-600 dark:text-indigo-400">Pro</span></span>
         </div>
         
         <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 hover:bg-gray-100/80 dark:hover:bg-slate-800 rounded-full transition-all"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100/80 dark:hover:bg-slate-800 rounded-full transition-all relative">
               <Bell size={20} />
               <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
            </button>
            <div className="h-6 w-px bg-gray-300 dark:bg-slate-700 mx-1 hidden sm:block"></div>
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-1.5 rounded-full hover:bg-gray-100/80 dark:hover:bg-slate-800 transition-all hidden sm:flex">
               <User size={18} /> <span className="hidden sm:inline">Support</span>
            </button>
         </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto flex flex-col">
        {/* Page Content */}
        <div className="p-6 md:p-10 flex-1 w-full">
           {children}
        </div>
      </main>
    </div>
  );
};