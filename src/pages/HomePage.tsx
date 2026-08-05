import React from 'react';
import { PageRoute, MarketRole } from '../types';
import { MARKET_ROLES } from '../data/marketData';
import { RoleCard } from '../components/RoleCard';
import { ArrowRight, Cpu, ShieldCheck, Map, Flame, Sparkles, TrendingUp, DollarSign } from 'lucide-react';

interface HomePageProps {
  onNavigate: (route: PageRoute, roleId?: string) => void;
  onSelectRole: (role: MarketRole) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectRole }) => {
  const featuredRoles = MARKET_ROLES.slice(0, 3);

  return (
    <div className="space-y-12 pb-12">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 py-10 sm:py-14 rounded-3xl border border-slate-200/80 px-4 sm:px-8 text-center shadow-xs">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>2026 High-Demand Tech Career Platform</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
          Navigate the Highest Demand <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
            Skills & Career Pathways
          </span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
          Explore real-time growth trajectories, salary data, core technology stacks, and step-by-step learning roadmaps for today's most sought-after tech professions.
        </p>

        {/* Primary Page Navigation Quick Links */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
          <button
            onClick={() => onNavigate('skills')}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2"
          >
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>Explore Skill Catalog</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => onNavigate('calculator')}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Demand Calculator</span>
          </button>

          <button
            onClick={() => onNavigate('roadmaps')}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
          >
            <Map className="w-4 h-4 text-indigo-500" />
            <span>Learning Roadmaps</span>
          </button>
        </div>

        {/* Key Metrics Banner */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <p className="text-xl sm:text-3xl font-extrabold text-indigo-600">+148%</p>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">AI YoY Growth</p>
          </div>
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <p className="text-xl sm:text-3xl font-extrabold text-slate-900">$165,000</p>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Average Compensation</p>
          </div>
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <p className="text-xl sm:text-3xl font-extrabold text-emerald-600">95%+</p>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Remote Available</p>
          </div>
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <p className="text-xl sm:text-3xl font-extrabold text-blue-600">6 Tracks</p>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Industry Sectors</p>
          </div>
        </div>
      </section>

      {/* Featured Roles Preview Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-rose-50 text-rose-700 text-xs font-bold mb-1">
              <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>Highest Market Demand</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Featured In-Demand Roles</h2>
            <p className="text-xs sm:text-sm text-slate-500">Top tech skills commanding premium compensation & rapid hiring.</p>
          </div>

          <button
            onClick={() => onNavigate('skills')}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors shrink-0"
          >
            <span>View All {MARKET_ROLES.length} Roles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredRoles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              onSelectRole={(r) => onNavigate('role-detail', r.id)}
            />
          ))}
        </div>
      </section>

      {/* Calculator Teaser Banner */}
      <section className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
            Interactive Tool
          </span>
          <h3 className="text-xl sm:text-2xl font-bold">What is your tech market value in 2026?</h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Select your skills, tools, and experience level to calculate your personal demand score and estimated global remote salary.
          </p>
        </div>

        <button
          onClick={() => onNavigate('calculator')}
          className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs sm:text-sm transition-all shadow-md shrink-0 flex items-center space-x-2"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Calculate My Score</span>
        </button>
      </section>

      {/* Career Roadmaps Teaser */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
              <Map className="w-5 h-5 text-indigo-600" />
              <span>Step-by-Step Learning Pathways</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Curated progression roadmaps designed to take you from beginner concepts to production mastery.
            </p>
          </div>

          <button
            onClick={() => onNavigate('roadmaps')}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors shrink-0 flex items-center space-x-1.5"
          >
            <span>Explore Roadmaps Page</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            onClick={() => onNavigate('roadmaps')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/80 hover:border-indigo-200 transition-all cursor-pointer group"
          >
            <span className="text-xs font-bold text-indigo-600">AI & LLM Track</span>
            <h4 className="text-sm font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors">Prompting → RAG → Autonomous Agents</h4>
            <p className="text-xs text-slate-500 mt-2">Master Python, LangChain, Gemini API, and Vector DBs.</p>
          </div>

          <div 
            onClick={() => onNavigate('roadmaps')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/80 hover:border-indigo-200 transition-all cursor-pointer group"
          >
            <span className="text-xs font-bold text-blue-600">Cloud & DevOps Track</span>
            <h4 className="text-sm font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors">Linux → Docker → Terraform & K8s</h4>
            <p className="text-xs text-slate-500 mt-2">Build robust CI/CD pipelines and microservice clouds.</p>
          </div>

          <div 
            onClick={() => onNavigate('roadmaps')}
            className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/80 hover:border-indigo-200 transition-all cursor-pointer group"
          >
            <span className="text-xs font-bold text-emerald-600">Full Stack Track</span>
            <h4 className="text-sm font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors">TypeScript → React & Tailwind → Serverless</h4>
            <p className="text-xs text-slate-500 mt-2">Create end-to-end modern web applications fast.</p>
          </div>
        </div>
      </section>

    </div>
  );
};
