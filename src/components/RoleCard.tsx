import React from 'react';
import { MarketRole } from '../types';
import { ArrowUpRight, Flame, DollarSign, Wrench } from 'lucide-react';

interface RoleCardProps {
  role: MarketRole;
  onSelectRole: (role: MarketRole) => void;
}

export const RoleCard: React.FC<RoleCardProps> = ({ role, onSelectRole }) => {
  return (
    <div 
      className="group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
            {role.category}
          </span>
          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">
            <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>{role.growthRate}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {role.title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {role.description}
        </p>

        {/* Demand Gauge Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-slate-500">Market Demand Index</span>
            <span className="text-indigo-600">{role.demandScore}/100</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${role.demandScore}%` }}
            />
          </div>
        </div>

        {/* Salary */}
        <div className="mt-4 flex items-center space-x-1.5 text-xs font-bold text-slate-800 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
          <DollarSign className="w-4 h-4 text-emerald-600" />
          <span>Avg Pay: {role.avgSalary}</span>
        </div>

        {/* Key Tools Tags */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
            <Wrench className="w-3 h-3 text-slate-400" />
            <span>Key Stack / Tools</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {role.keyTools.slice(0, 4).map((tool, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-xs font-medium">
                {tool}
              </span>
            ))}
            {role.keyTools.length > 4 && (
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-xs font-medium">
                +{role.keyTools.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Action */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">
          Level: <strong className="text-slate-700">{role.difficulty}</strong>
        </span>
        <button
          onClick={() => onSelectRole(role)}
          className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <span>View Career Path</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
