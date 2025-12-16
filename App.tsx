
import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { InfiniteShowcase } from './components/InfiniteShowcase';
import { Contact } from './components/Contact';
import { WordingAssistant } from './components/WordingAssistant';
import { Builder } from './components/Builder';
import { AdminPanel } from './components/AdminPanel';
import { ProcessPage } from './components/ProcessPage';
import { PromotionsPage } from './components/PromotionsPage';
import { SpinWheel } from './components/SpinWheel';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'builder' | 'admin' | 'process' | 'promotions'>('home');

  return (
    <div className="min-h-screen relative bg-cream">
      {currentView !== 'admin' && (
        <Navigation currentView={currentView} onNavigate={setCurrentView} />
      )}
      
      <main>
        {currentView === 'home' && (
          <>
            <Hero onNavigate={setCurrentView} />
            <Services />
            <InfiniteShowcase />
            <Contact />
          </>
        )}
        
        {currentView === 'builder' && (
          <Builder onBack={() => setCurrentView('home')} />
        )}

        {currentView === 'process' && (
          <ProcessPage onBack={() => setCurrentView('home')} />
        )}

        {currentView === 'promotions' && (
          <PromotionsPage onBack={() => setCurrentView('home')} />
        )}

        {currentView === 'admin' && (
          <AdminPanel onExit={() => setCurrentView('home')} />
        )}
      </main>

      {/* Footer */}
      {currentView === 'home' && (
        <footer className="bg-dark-green text-cream/40 py-8 text-center text-sm border-t border-cream/10">
          <p className="mb-2">&copy; {new Date().getFullYear()} Креативна Позивница. Сва права задржана.</p>
          <button 
            onClick={() => setCurrentView('admin')}
            className="text-xs opacity-30 hover:opacity-100 transition-opacity"
          >
            Админ Приступ
          </button>
        </footer>
      )}

      {/* Helpers only on Home page */}
      {currentView === 'home' && (
        <>
          <WordingAssistant />
          <SpinWheel />
        </>
      )}
    </div>
  );
}

export default App;
