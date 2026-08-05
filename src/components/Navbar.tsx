import React from 'react';
import { PageRoute } from '../types';
import { TrendingUp, ShieldCheck, Cpu, Home, Map } from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  return (
    <header id="site-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        
        {/* Brand / Logo */}
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-2 sm:space-x-3 shrink-0 text-left focus:outline-hidden"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-xs">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 leading-none">Market Demand</h1>
            <p className="hidden sm:block text-xs text-slate-500 font-medium mt-0.5">Tech Skills & Career Navigator 2026</p>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-1">
          <button
            onClick={() => onNavigate('home')}
            className={`text-xs font-semibold px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg transition-all flex items-center space-x-1 whitespace-nowrap ${
              currentRoute === 'home'
                ? 'bg-indigo-50 text-indigo-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </button>

          <button
            onClick={() => onNavigate('skills')}
            className={`text-xs font-semibold px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg transition-all flex items-center space-x-1 whitespace-nowrap ${
              currentRoute === 'skills' || currentRoute === 'role-detail'
                ? 'bg-indigo-50 text-indigo-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Skills Catalog</span>
          </button>

          <button
            onClick={() => onNavigate('roadmaps')}
            className={`text-xs font-semibold px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg transition-all flex items-center space-x-1 whitespace-nowrap ${
              currentRoute === 'roadmaps'
                ? 'bg-indigo-50 text-indigo-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Roadmaps</span>
          </button>

          <button
            onClick={() => onNavigate('calculator')}
            className={`text-xs font-semibold px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg transition-all flex items-center space-x-1 whitespace-nowrap ${
              currentRoute === 'calculator'
                ? 'bg-indigo-600 text-white shadow-xs font-bold'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Calculator</span>
          </button>
        </nav>

      </div>
    </header>
  );
};

