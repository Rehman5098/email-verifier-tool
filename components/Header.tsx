
import React from 'react';
import type { User } from '../types';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isLoggedIn: boolean;
  currentUser: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.06 7.06a.75.75 0 011.06-1.06l1.591 1.591a.75.75 0 01-1.06 1.06L7.06 7.06zm10.94 0a.75.75 0 010 1.06l-1.591 1.591a.75.75 0 01-1.06-1.06l1.591-1.591a.75.75 0 011.06 0zm-9.19 8.19a.75.75 0 011.06 0l1.591 1.591a.75.75 0 01-1.06 1.06l-1.591-1.591a.75.75 0 010-1.06zm10.94 0a.75.75 0 010 1.06l-1.591 1.591a.75.75 0 01-1.06-1.06l1.591-1.591a.75.75 0 011.06 0zM12 18a6 6 0 100-12 6 6 0 000 12zM12 21a.75.75 0 01.75-.75v-2.25a.75.75 0 01-1.5 0v2.25c0 .414.336.75.75.75zM3.75 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zm15.75 0a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5h-2.25a.75.75 0 01-.75-.75z"/>
    </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.981A10.501 10.501 0 0 1 18 19.5a10.5 10.5 0 0 1-10.5-10.5A10.52 10.52 0 0 1 9.528 1.718Z" clipRule="evenodd" /></svg>
);


const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, isLoggedIn, currentUser, onLoginClick, onLogout }) => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
             <svg className="h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.868-1.442a2.25 2.25 0 0 1 1.183 1.981V18a2.25 2.25 0 0 1-2.25 2.25h-13.5A2.25 2.25 0 0 1 2.25 18v-2.106a2.25 2.25 0 0 1 1.183-1.981l6.478-3.488m1.183-1.981 6.478-3.488a2.25 2.25 0 0 0 0-3.962l-6.478-3.488a2.25 2.25 0 0 0-2.366 0l-6.478 3.488a2.25 2.25 0 0 0 0 3.962" />
            </svg>
            <span className="text-xl font-bold text-slate-800 dark:text-white">SmartVerify</span>
          </div>
          <div className="flex items-center space-x-4">
            {isLoggedIn && currentUser ? (
                <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium hidden sm:block">{currentUser.email}</span>
                    <button onClick={onLogout} className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400">Logout</button>
                </div>
            ) : (
                <button onClick={onLoginClick} className="text-sm font-semibold bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 px-4 py-2 rounded-lg transition-colors">
                    Login / Sign Up
                </button>
            )}

            <button
                onClick={toggleTheme}
                className={`relative inline-flex items-center h-8 w-14 cursor-pointer rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900 ${
                theme === 'light' ? 'bg-cyan-400' : 'bg-slate-700'
                }`}
                aria-label="Toggle theme"
            >
                <span className="sr-only">Toggle Theme</span>
                <span
                className={`${
                    theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
                } inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition-all duration-300 ease-in-out flex items-center justify-center`}
                >
                {theme === 'dark' ? 
                    <MoonIcon className="h-4 w-4 text-slate-700" /> : 
                    <SunIcon className="h-4 w-4 text-yellow-500" /> 
                }
                </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
