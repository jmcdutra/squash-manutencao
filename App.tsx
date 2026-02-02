
import React, { useState } from 'react';
import { Language, Service } from './types';
import { LANGUAGES, SERVICES, TRANSLATIONS } from './constants';

const StatusBadge: React.FC<{ status: Service['status'], label: string }> = ({ status, label }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </div>
      <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">{label}</span>
    </div>
  );
};

const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<Language>('pt');
  const t = TRANSLATIONS[currentLang];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center selection:bg-white selection:text-black overflow-hidden px-6">
      <div className="blur-glow" />
      
      {/* Navigation / Language Selector */}
      <nav className="w-full max-w-2xl py-8 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm transform rotate-45"></div>
          </div>
          <span className="font-bold text-lg tracking-tight">Squash Codes</span>
        </div>
        
        <div className="relative group">
          <select 
            value={currentLang}
            onChange={(e) => setCurrentLang(e.target.value as Language)}
            className="appearance-none bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm rounded-lg block w-full px-4 py-2 hover:border-zinc-700 transition-colors focus:outline-none cursor-pointer pr-10"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl flex flex-col justify-center py-12 z-10">
        <div className="space-y-2 mb-12">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">
            {t.subtitle}
          </h1>
          <div className="h-1 w-20 bg-white"></div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 backdrop-blur-sm mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 font-bold text-sm tracking-widest">{t.statusLabel}</span>
            </div>
            <p className="text-zinc-400 text-lg leading-relaxed font-light">
              {t.description}
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="space-y-6">
          <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-widest px-2">
            {t.otherServices}
          </h2>
          <div className="grid gap-2">
            {SERVICES.map((service, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-xl hover:bg-zinc-900/50 hover:border-zinc-700 transition-all group"
              >
                <span className="text-zinc-300 font-medium group-hover:text-white transition-colors">
                  {service.name}
                </span>
                <StatusBadge status={service.status} label={t.operational} />
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-2xl py-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-sm z-10">
        <p>© {new Date().getFullYear()} Squash Codes. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">{t.support}</a>
          <a href="#" className="hover:text-white transition-colors">Status</a>
          <a href="#" className="hover:text-white transition-colors">Discord</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
