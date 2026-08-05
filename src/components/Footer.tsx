import React from 'react';
import { PageRoute } from '../types';
import { TrendingUp, ArrowUp, Sparkles, Home, Cpu, Map, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate?: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
          {/* Brand */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-none">Market Demand Hub</h3>
              <p className="text-xs text-slate-400 mt-1">Tech Skill Trajectories, Salary Insights & Career Roadmaps</p>
            </div>
          </div>

          {/* Quick Page Links */}
          {onNavigate && (
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-400">
              <button onClick={() => { onNavigate('home'); scrollToTop(); }} className="hover:text-white transition-colors flex items-center space-x-1">
                <Home className="w-3.5 h-3.5 text-indigo-400" />
                <span>Home</span>
              </button>
              <button onClick={() => { onNavigate('skills'); scrollToTop(); }} className="hover:text-white transition-colors flex items-center space-x-1">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                <span>Skills Catalog</span>
              </button>
              <button onClick={() => { onNavigate('roadmaps'); scrollToTop(); }} className="hover:text-white transition-colors flex items-center space-x-1">
                <Map className="w-3.5 h-3.5 text-indigo-400" />
                <span>Roadmaps</span>
              </button>
              <button onClick={() => { onNavigate('calculator'); scrollToTop(); }} className="hover:text-white transition-colors flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>Demand Calculator</span>
              </button>
            </div>
          )}

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center space-x-2 text-xs font-semibold shrink-0"
            title="Scroll to Top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>© 2026 Market Demand Hub. Empowering tech professionals with data-driven career insights.</p>
          <div className="flex items-center space-x-1.5 text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>2026 Industry Intelligence</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

