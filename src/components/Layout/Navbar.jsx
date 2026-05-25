import React from 'react';
import { Moon, Sun, Wallet } from 'lucide-react';

export default function Navbar({ isDarkMode, toggleDarkMode }) {
  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center rounded-b-2xl mx-4 mt-2">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[var(--color-primary)] rounded-xl text-white">
          <Wallet size={24} />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-purple-500 bg-clip-text text-transparent">
          SpendSync
        </h1>
      </div>
      <button
        onClick={toggleDarkMode}
        className="p-2 rounded-full hover:bg-[var(--text-muted)] hover:bg-opacity-20 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-700" />}
      </button>
    </nav>
  );
}
