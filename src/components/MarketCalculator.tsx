import React, { useState } from 'react';
import { Calculator, Sparkles, CheckCircle, TrendingUp, Award } from 'lucide-react';

const SKILL_OPTIONS = [
  { id: 'ai', label: 'AI / LLM Integration (Gemini, OpenAI, LangChain)', score: 35, tier: 'High' },
  { id: 'cloud', label: 'Cloud Architecture (AWS, Docker, Kubernetes)', score: 25, tier: 'High' },
  { id: 'typescript', label: 'TypeScript / React / Next.js', score: 20, tier: 'Medium' },
  { id: 'cyber', label: 'Cybersecurity / Zero Trust / IAM', score: 20, tier: 'High' },
  { id: 'python', label: 'Python & Data Engineering (SQL, Spark)', score: 18, tier: 'Medium' },
  { id: 'ci_cd', label: 'DevOps & Automated CI/CD Pipelines', score: 15, tier: 'Medium' }
];

export const MarketCalculator: React.FC = () => {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['ai', 'typescript']);
  const [experienceLevel, setExperienceLevel] = useState<number>(3); // 1-10 years

  const toggleSkill = (id: string) => {
    setSelectedSkills(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  // Calculate market demand score
  const baseSkillScore = selectedSkills.reduce((acc, skillId) => {
    const item = SKILL_OPTIONS.find(s => s.id === skillId);
    return acc + (item ? item.score : 0);
  }, 0);

  const expBonus = Math.min(experienceLevel * 3.5, 30);
  const totalScore = Math.min(Math.round(baseSkillScore + expBonus), 99);

  // Estimate salary
  const baseSalary = 75000;
  const estimatedSalaryMin = Math.round((baseSalary + (totalScore * 950)) / 1000) * 1000;
  const estimatedSalaryMax = Math.round((estimatedSalaryMin * 1.35) / 1000) * 1000;

  return (
    <section id="market-calculator" className="py-12 bg-white border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Skill Valuation Tool</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Calculate Your Market Demand Score
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Select your skills and experience level to estimate your relative market competitiveness and pay range.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
              1. Select Your Top Tech Skills
            </h3>
            
            <div className="space-y-2.5">
              {SKILL_OPTIONS.map((skill) => {
                const isSelected = selectedSkills.includes(skill.id);
                return (
                  <button
                    key={skill.id}
                    onClick={() => toggleSkill(skill.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between text-xs sm:text-sm font-medium ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs' 
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-white bg-white text-indigo-600' : 'border-slate-300 bg-slate-100'
                      }`}>
                        {isSelected && <CheckCircle className="w-3.5 h-3.5" />}
                      </div>
                      <span>{skill.label}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      isSelected ? 'bg-indigo-700 text-white font-bold' : 'bg-slate-100 text-slate-500'
                    }`}>
                      +{skill.score} pts
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Experience Slider */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  2. Years of Experience: <span className="text-indigo-600 text-sm font-extrabold">{experienceLevel} Year{experienceLevel > 1 ? 's' : ''}</span>
                </label>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(Number(e.target.value))}
                className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Results Output Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Estimated Market Value</span>
              </div>

              {/* Big Score Gauge */}
              <div className="mt-6 text-center">
                <p className="text-xs text-slate-400 font-semibold uppercase">Demand Index Rating</p>
                <div className="mt-1 flex items-baseline justify-center space-x-1">
                  <span className="text-5xl font-extrabold tracking-tight text-white">{totalScore}</span>
                  <span className="text-xl font-bold text-indigo-400">/ 100</span>
                </div>

                <div className="mt-3 w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 via-blue-400 to-emerald-400 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${totalScore}%` }}
                  />
                </div>
              </div>

              {/* Salary Estimate Range */}
              <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <p className="text-xs text-slate-400 font-medium">Estimated Annual Compensation</p>
                <p className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">
                  ${estimatedSalaryMin.toLocaleString()} - ${estimatedSalaryMax.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400 mt-1">Based on global remote & high-demand markets</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>Real-time calculation</span>
              </span>
              <span className="flex items-center space-x-1">
                <Award className="w-3.5 h-3.5 text-indigo-400" />
                <span>2026 Data Model</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
