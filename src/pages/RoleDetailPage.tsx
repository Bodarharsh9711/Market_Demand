import React, { useState } from 'react';
import { PageRoute, MarketRole } from '../types';
import { MARKET_ROLES } from '../data/marketData';
import { ArrowLeft, ChevronRight, Flame, DollarSign, Wrench, Compass, Lightbulb, CheckCircle2, ShieldCheck, Share2, Check } from 'lucide-react';

interface RoleDetailPageProps {
  roleId: string | null;
  onNavigate: (route: PageRoute, roleId?: string) => void;
}

export const RoleDetailPage: React.FC<RoleDetailPageProps> = ({ roleId, onNavigate }) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  // Find target role or fallback to first
  const role = MARKET_ROLES.find(r => r.id === roleId) || MARKET_ROLES[0];

  const toggleStep = (idx: number) => {
    setCompletedSteps(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleCopyLink = () => {
    const text = `Check out the career path for ${role.title}: Demand Score ${role.demandScore}/100, Pay ${role.avgSalary}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Find related roles in same category or general
  const relatedRoles = MARKET_ROLES.filter(r => r.id !== role.id).slice(0, 2);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 font-medium">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <button onClick={() => onNavigate('skills')} className="hover:text-indigo-600 font-medium">Skills Directory</button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold truncate max-w-[150px] sm:max-w-none">{role.title}</span>
      </div>

      {/* Top Back Action Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('skills')}
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-700 hover:text-indigo-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-2xs transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Skills</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-slate-500" />}
          <span>{copied ? 'Link Copied!' : 'Share Role'}</span>
        </button>
      </div>

      {/* Main Role Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
            {role.category}
          </span>
          <span className="flex items-center space-x-1 px-3 py-1 rounded-md bg-rose-50 text-rose-700 text-xs font-bold">
            <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>{role.growthRate} Growth</span>
          </span>
          <span className="px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
            Level: {role.difficulty}
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {role.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {role.description}
          </p>
        </div>

        {/* Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase">Demand Score</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold text-indigo-600">{role.demandScore}</span>
              <span className="text-xs font-bold text-slate-400">/ 100</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
              <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${role.demandScore}%` }} />
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase">Average Pay</p>
            <p className="text-xl font-extrabold text-slate-900 mt-1 flex items-center">
              <DollarSign className="w-5 h-5 text-emerald-600 mr-0.5" />
              {role.avgSalary}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Global market range</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase">Remote Friendly</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-1">
              {role.remoteFriendly ? '100% Global Remote' : 'Hybrid Work'}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">High hiring flexibility</p>
          </div>
        </div>

      </div>

      {/* Why In Demand */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <span>Why Is This Role Surging in Demand?</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-amber-50/60 border border-amber-100 p-4 rounded-2xl">
          {role.whyInDemand}
        </p>
      </div>

      {/* Core Tool Stack */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Wrench className="w-5 h-5 text-indigo-500" />
          <span>Required Tools & Tech Stack</span>
        </h3>
        <div className="flex flex-wrap gap-2 pt-2">
          {role.keyTools.map((tool, idx) => (
            <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold border border-indigo-100">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Step-by-Step Learning Roadmap */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Compass className="w-5 h-5 text-blue-500" />
              <span>Step-by-Step Mastery Roadmap</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Track your progress as you learn this skill path.</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">
            {completedSteps.length} of {role.learningRoadmap.length} Completed
          </span>
        </div>

        <div className="space-y-3">
          {role.learningRoadmap.map((step, idx) => {
            const isDone = completedSteps.includes(idx);
            return (
              <div 
                key={idx} 
                onClick={() => toggleStep(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 text-xs sm:text-sm ${
                  isDone 
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900' 
                    : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                  isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <div className="flex-1">
                  <p className={`font-semibold ${isDone ? 'line-through opacity-80' : ''}`}>{step}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Click to toggle progress completion</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action CTA */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-lg font-bold">Ready to benchmark your score?</h4>
          <p className="text-xs text-slate-300 mt-1">Use our interactive calculator to test your relative market score.</p>
        </div>
        <button
          onClick={() => onNavigate('calculator')}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shrink-0 flex items-center space-x-2"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Open Calculator</span>
        </button>
      </div>

      {/* Related Roles */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900">Explore Related Tech Roles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedRoles.map(relRole => (
            <div 
              key={relRole.id}
              onClick={() => onNavigate('role-detail', relRole.id)}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 shadow-2xs transition-all cursor-pointer flex items-center justify-between group"
            >
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase">{relRole.category}</span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{relRole.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">Pay: {relRole.avgSalary}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors shrink-0" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
