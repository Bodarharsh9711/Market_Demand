import React, { useState } from 'react';
import { MarketRole } from '../types';
import { X, Check, Copy, Flame, DollarSign, Wrench, Compass, Lightbulb, Share2 } from 'lucide-react';

interface RoleModalProps {
  role: MarketRole | null;
  onClose: () => void;
}

export const RoleModal: React.FC<RoleModalProps> = ({ role, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!role) return null;

  const handleCopySummary = () => {
    const text = `Market Demand Role: ${role.title}\nDemand Score: ${role.demandScore}/100\nGrowth Rate: ${role.growthRate}\nSalary: ${role.avgSalary}\nKey Tools: ${role.keyTools.join(', ')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200 relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
            {role.category}
          </span>
          <span className="flex items-center space-x-1 px-3 py-1 rounded-md bg-rose-50 text-rose-700 text-xs font-bold">
            <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>{role.growthRate} Growth</span>
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pr-8">
          {role.title}
        </h2>

        {/* Overview Banner */}
        <p className="mt-3 text-slate-600 text-sm leading-relaxed">
          {role.description}
        </p>

        {/* High Demand Metrics */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase">Demand Score</p>
            <p className="text-xl font-extrabold text-indigo-600 mt-0.5">{role.demandScore} / 100</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase">Average Compensation</p>
            <p className="text-base font-bold text-slate-900 mt-0.5 flex items-center">
              <DollarSign className="w-4 h-4 text-emerald-600 mr-0.5" />
              {role.avgSalary}
            </p>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold text-slate-400 uppercase">Remote Friendly</p>
            <p className="text-base font-bold text-emerald-600 mt-0.5">
              {role.remoteFriendly ? 'Yes (Global)' : 'Hybrid'}
            </p>
          </div>
        </div>

        {/* Why In Demand */}
        <div className="mt-6">
          <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Why Is This In High Demand?</span>
          </h4>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 bg-amber-50/50 border border-amber-100 p-3.5 rounded-xl leading-relaxed">
            {role.whyInDemand}
          </p>
        </div>

        {/* Key Tools */}
        <div className="mt-6">
          <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <Wrench className="w-4 h-4 text-indigo-500" />
            <span>Core Toolstack & Technologies</span>
          </h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {role.keyTools.map((tool, idx) => (
              <span key={idx} className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Learning Roadmap */}
        <div className="mt-6">
          <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <Compass className="w-4 h-4 text-blue-500" />
            <span>Recommended Learning Roadmap</span>
          </h4>
          <div className="mt-3 space-y-2">
            {role.learningRoadmap.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handleCopySummary}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center space-x-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Summary Copied!' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};
