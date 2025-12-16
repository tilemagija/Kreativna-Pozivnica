
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { storeService } from '../services/store';

interface HeroProps {
  onNavigate: (view: 'home' | 'builder' | 'admin' | 'process') => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const heroConfig = storeService.getStore().hero;

  return (
    <section id="about" className="relative pt-44 md:pt-48 pb-20 px-6 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-8 relative z-10">
          <div className="inline-block px-3 py-1 bg-lavender/20 text-dark-green rounded-full text-xs font-bold tracking-widest uppercase mb-2">
            Осн. 2024
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-dark-green leading-tight">
            Љубав Уткана у <span className="text-teal italic">Папир</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
            Верујемо да је ваша позивница прво поглавље ваше свадбене приче. 
            Дизајнирамо, штампамо и ручно састављамо уникатне сетове који осликавају вашу љубав.
            Од воштаних печата до ручно цепаних ивица, сваки детаљ је израђен с намером.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#showcase" className="bg-dark-green text-white px-8 py-4 rounded-lg font-medium hover:bg-teal transition-colors flex items-center justify-center gap-2 group">
              Погледај Радове
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button 
              onClick={() => onNavigate('process')}
              className="px-8 py-4 rounded-lg font-medium text-dark-green border border-dark-green hover:bg-dark-green hover:text-white transition-all text-center"
            >
              Како Настаје
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-lavender/20 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal/20 rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative grid grid-cols-2 gap-4">
             <img 
               src={heroConfig.image1Url} 
               alt="Wedding Invite Flatlay" 
               className="rounded-t-[100px] rounded-b-lg w-full h-80 object-cover shadow-xl translate-y-8"
             />
             <img 
               src={heroConfig.image2Url} 
               alt="Hand holding envelope" 
               className="rounded-t-lg rounded-b-[100px] w-full h-80 object-cover shadow-xl"
             />
          </div>
        </div>

      </div>
    </section>
  );
};