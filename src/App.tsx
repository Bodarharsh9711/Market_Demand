import React, { useState } from 'react';
import { PageRoute, MarketRole } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { SkillsPage } from './pages/SkillsPage';
import { RoleDetailPage } from './pages/RoleDetailPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { RoadmapsPage } from './pages/RoadmapsPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);

  const handleNavigate = (route: PageRoute, roleId?: string) => {
    setCurrentRoute(route);
    if (roleId) {
      setSelectedRoleId(roleId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Navbar with Page Links */}
      <Navbar 
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
      />

      {/* Main Page Routing Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        
        {currentRoute === 'home' && (
          <HomePage 
            onNavigate={handleNavigate} 
            onSelectRole={(role: MarketRole) => handleNavigate('role-detail', role.id)}
          />
        )}

        {currentRoute === 'skills' && (
          <SkillsPage 
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'role-detail' && (
          <RoleDetailPage 
            roleId={selectedRoleId}
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'calculator' && (
          <CalculatorPage 
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'roadmaps' && (
          <RoadmapsPage 
            onNavigate={handleNavigate}
          />
        )}

      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
