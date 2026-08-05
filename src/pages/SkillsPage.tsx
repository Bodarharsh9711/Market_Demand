import React, { useState, useMemo } from 'react';
import { PageRoute, MarketRole, Category } from '../types';
import { MARKET_ROLES } from '../data/marketData';
import { RoleCard } from '../components/RoleCard';
import { Search, SlidersHorizontal, Sparkles, Filter, ChevronRight } from 'lucide-react';

const CATEGORIES: Category[] = ['All', 'AI & ML', 'Cloud & DevOps', 'Cybersecurity', 'Full Stack', 'Data & Analytics'];

interface SkillsPageProps {
  onNavigate: (route: PageRoute, roleId?: string) => void;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'demand' | 'growth'>('demand');

  const filteredRoles = useMemo(() => {
    return MARKET_ROLES.filter((role) => {
      const matchesCategory = selectedCategory === 'All' || role.category === selectedCategory;
      const matchesSearch = 
        role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        role.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        role.keyTools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'demand') return b.demandScore - a.demandScore;
      if (sortBy === 'growth') {
        const growthA = parseInt(a.growthRate.replace(/[^0-9]/g, '')) || 0;
        const growthB = parseInt(b.growthRate.replace(/[^0-9]/g, '')) || 0;
        return growthB - growthA;
      }
      return 0;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 font-medium">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold">Skills & Roles Directory</span>
      </div>

      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Complete 2026 Industry Catalog</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          In-Demand Tech Skills & Roles Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Explore comprehensive metrics, compensation benchmarks, and career paths for high-demand tech roles.
        </p>
      </div>

      {/* Search & Category Filter Section */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Top Controls: Search & Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skills, tools (e.g., Python, AWS, Gemini, React, Kubernetes)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-5 h-5 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-medium text-slate-500">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'demand' | 'growth')}
              className="bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg px-3 py-2 shadow-2xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              <option value="demand">Demand Score</option>
              <option value="growth">YoY Growth %</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Directory Results count */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
        <span>Showing <strong>{filteredRoles.length}</strong> of <strong>{MARKET_ROLES.length}</strong> in-demand roles</span>
        {selectedCategory !== 'All' && <span>Category filter: <strong>{selectedCategory}</strong></span>}
      </div>

      {/* Role Cards Grid */}
      {filteredRoles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              onSelectRole={(r) => onNavigate('role-detail', r.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-8">
          <p className="text-slate-500 font-semibold text-sm">No matching roles found.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
