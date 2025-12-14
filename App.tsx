import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PhaseView from './components/PhaseView';
import { PHASES } from './constants';
import { PhaseId } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<PhaseId | 'dashboard'>('dashboard');
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('microSaaSProgress');
    if (saved) {
      try {
        setCompletedItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved progress");
      }
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('microSaaSProgress', JSON.stringify(completedItems));
  }, [completedItems]);

  const toggleItem = (id: string) => {
    setCompletedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const handleLoadDemo = () => {
    // Simulate a user who finished Phase 1 and started Phase 2
    const demoData = [
        'p1-1', 'p1-2', 'p1-3', 'p1-4', 'p1-5', // Phase 1 Complete
        'p2-1', 'p2-2' // Phase 2 Started
    ];
    setCompletedItems(demoData);
    setCurrentView('dashboard');
    window.scrollTo(0, 0);
  };

  const handleReset = () => {
    setCompletedItems([]);
    setCurrentView('dashboard');
    window.scrollTo(0, 0);
  };

  const navigateToNext = () => {
    const currentIndex = PHASES.findIndex(p => p.id === currentView);
    if (currentIndex >= 0 && currentIndex < PHASES.length - 1) {
      setCurrentView(PHASES[currentIndex + 1].id);
      window.scrollTo(0, 0);
    } else {
      setCurrentView('dashboard');
      window.scrollTo(0, 0);
    }
  };

  const renderContent = () => {
    if (currentView === 'dashboard') {
      return (
        <Dashboard 
          completedItems={completedItems} 
          onChangeView={(id) => setCurrentView(id as PhaseId)} 
        />
      );
    }

    const currentPhaseData = PHASES.find(p => p.id === currentView);
    if (currentPhaseData) {
      return (
        <PhaseView 
          phase={currentPhaseData} 
          completedItems={completedItems} 
          toggleItem={toggleItem}
          nextPhase={navigateToNext}
        />
      );
    }
    return <div>Not Found</div>;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        onLoadDemo={handleLoadDemo}
        onReset={handleReset}
      />

      <main className="flex-1 md:ml-72 min-h-screen transition-all">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
            <div className="flex items-center gap-3">
                <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600">
                    <Menu size={24} />
                </button>
                <span className="font-bold text-indigo-700">Micro SaaS Empire</span>
            </div>
            <div className="text-xs text-slate-500 font-mono">
                {completedItems.length} Done
            </div>
        </div>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;