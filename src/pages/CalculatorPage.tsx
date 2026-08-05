import React from 'react';
import { PageRoute } from '../types';
import { MarketCalculator } from '../components/MarketCalculator';
import { ChevronRight, ShieldCheck, Sparkles, Trophy, Lightbulb } from 'lucide-react';

interface CalculatorPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 font-medium">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold">Demand Calculator</span>
      </div>

      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Interactive Career Valuation Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Tech Skill Market Demand Calculator
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Estimate your competitiveness score, market tier, and salary potential based on 2026 global technology hiring data.
        </p>
      </div>

      {/* Embedded Calculator */}
      <MarketCalculator />

      {/* Market Advice Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <span>How to Boost Your Demand Score by 30+ Points</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center mb-2">1</span>
            <h4 className="text-xs font-bold text-slate-900">Add Generative AI / LLM Tools</h4>
            <p className="text-xs text-slate-500 mt-1">Integrating Gemini API, LangChain, or RAG pipelines yields the highest point multiplier in 2026.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center mb-2">2</span>
            <h4 className="text-xs font-bold text-slate-900">Master Cloud Containerization</h4>
            <p className="text-xs text-slate-500 mt-1">Docker & Kubernetes knowledge adds instant weight for enterprise scale roles.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center mb-2">3</span>
            <h4 className="text-xs font-bold text-slate-900">Full-Stack TypeScript</h4>
            <p className="text-xs text-slate-500 mt-1">End-to-end full stack competence ensures maximum job opening eligibility.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
