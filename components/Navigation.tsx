
import React, { useState, useEffect } from 'react';
import { Menu, X, PenTool, Sparkles } from 'lucide-react';
import { storeService } from '../services/store';

interface NavigationProps {
  currentView: 'home' | 'builder' | 'admin' | 'process' | 'promotions';
  onNavigate: (view: 'home' | 'builder' | 'admin' | 'process' | 'promotions') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const branding = storeService.getStore().branding;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'О Нама', href: '#about' },
    { label: 'Галерија', href: '#showcase' },
    { label: 'Процес', href: '#process', action: 'process' },
    { label: 'Услуге', href: '#services' },
    { label: 'Контакт', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (link.action === 'process') {
      onNavigate('process');
      return;
    }

    if (currentView !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        const element = document.querySelector(link.href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.querySelector(link.href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${
        isScrolled || currentView !== 'home' ? 'bg-cream/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Desktop Nav Left */}
        <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
           <button 
             onClick={() => onNavigate('promotions')}
             className="px-4 py-1.5 rounded-full border-2 border-lavender text-dark-green font-bold text-sm tracking-wide hover:bg-lavender hover:text-white transition-colors flex items-center gap-1 animate-pulse"
           >
             <Sparkles size={14} /> АКЦИЈЕ
           </button>
          {navLinks.slice(0, 3).map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={(e) => handleLinkClick(e, link)}
              className="text-dark-green hover:text-teal font-medium tracking-wide transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Center Logo */}
        <div 
          className="flex flex-col items-center cursor-pointer group" 
          onClick={() => onNavigate('home')}
        >
           <div className="mb-1 transition-transform group-hover:scale-105 duration-500">
             <img 
               src={branding.logoUrl} 
               alt="Logo" 
               className="h-20 md:h-28 w-auto object-contain"
               onError={(e) => { e.currentTarget.style.display = 'none' }} 
             />
           </div>

           <div className="flex items-center gap-2 text-xl md:text-2xl font-serif font-bold text-teal transition-colors group-hover:text-dark-green">
             <span>Креативна Позивница</span>
           </div>
           <span className="text-[10px] tracking-[0.3em] text-dark-green uppercase">Ручна Израда</span>
        </div>

        {/* Desktop Nav Right */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.slice(3).map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)} 
              className="text-dark-green hover:text-teal font-medium tracking-wide transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          
          <button 
            onClick={() => onNavigate('builder')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition-all ${
              currentView === 'builder' 
                ? 'bg-dark-green text-white' 
                : 'bg-lavender text-white hover:bg-teal hover:scale-105 shadow-md'
            }`}
          >
            <PenTool size={16} />
            <span className="hidden lg:inline">Дизајнирај Своју</span>
            <span className="lg:hidden">Дизајн</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button 
             onClick={() => onNavigate('promotions')}
             className="px-3 py-1 rounded-full bg-lavender text-white font-bold text-xs"
           >
             АКЦИЈЕ
           </button>
          <button 
            className="text-dark-green"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cream shadow-lg py-6 px-6 flex flex-col space-y-4 border-t border-dark-green/10">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-lg font-serif text-dark-green"
              onClick={(e) => handleLinkClick(e, link)}
            >
              {link.label}
            </a>
          ))}
          <button 
            onClick={() => {
              onNavigate('builder');
              setIsMobileMenuOpen(false);
            }}
            className="text-lg font-serif text-teal font-bold flex items-center gap-2 pt-2"
          >
            Дизајнирај Своју <PenTool size={16} />
          </button>
        </div>
      )}
    </nav>
  );
};
