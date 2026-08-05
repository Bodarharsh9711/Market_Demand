import React from 'react';
import { Cpu, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface HeroBannerProps {
  onScrollToRoles: () => void;
  onScrollToCalculator: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onScrollToRoles, onScrollToCalculator }) => {
  return (
    <section id="hero-banner" className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-6 pb-8 sm:pt-10 sm:pb-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header Tag */}
        <div className="flex justify-center">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] sm:text-xs font-semibold">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-500" />
            <span>Top Tech Skills & Trends 2026</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mt-3 sm:mt-4">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            High Market Demand <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              Tech Career Hub
            </span>
          </h1>
          <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Discover in-demand tech roles, growth metrics, core stacks, and practical career learning roadmaps.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 max-w-md sm:max-w-none mx-auto">
          <button
            onClick={onScrollToRoles}
            className="w-full sm:w-auto px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center space-x-2"
          >
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>Explore High-Demand Skills</span>
          </button>

          <button
            onClick={onScrollToCalculator}
            className="w-full sm:w-auto px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center space-x-2"
          >
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Calculate Demand Score</span>
          </button>
        </div>

        {/* Highlight Metrics */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-4xl mx-auto">
          
          <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs text-center">
            <p className="text-xl sm:text-3xl font-extrabold text-indigo-600">+148%</p>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1">AI YoY Growth</p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs text-center">
            <p className="text-xl sm:text-3xl font-extrabold text-slate-900">$165,000</p>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1">Avg Pay</p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs text-center">
            <p className="text-xl sm:text-3xl font-extrabold text-emerald-600">95%+</p>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1">Remote Friendly</p>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs text-center">
            <p className="text-xl sm:text-3xl font-extrabold text-blue-600">2026</p>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1">Updated Data</p>
          </div>

        </div>

        {/* Feature Highlights Bar */}
        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-slate-500 font-medium">
          <span className="flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>AI & ML Focus</span>
          </span>
          <span className="flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Cloud & Full-Stack</span>
          </span>
          <span className="flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Interactive Calculator</span>
          </span>
        </div>

      </div>
    </section>
  );
};
