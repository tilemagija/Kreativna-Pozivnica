
import React from 'react';
import { ArrowLeft, Clock, Gift } from 'lucide-react';
import { storeService } from '../services/store';

export const PromotionsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const promotions = storeService.getPromotions();

  return (
    <div className="min-h-screen bg-cream pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-dark-green hover:text-teal mb-8 font-medium transition-colors">
            <ArrowLeft size={20} /> Назад на Почетну
        </button>

        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif text-dark-green mb-4">Тренутне Акције</h1>
            <p className="text-teal font-medium max-w-2xl mx-auto">Искористите наше специјалне погодности и поклоне за ваше савршено славље.</p>
        </div>

        <div className="space-y-12">
          {promotions.map((promo) => (
            <div key={promo.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-lavender/20 flex flex-col md:flex-row transform hover:-translate-y-1 transition-transform duration-500">
               {/* Visual Left */}
               <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                 <img 
                   src={promo.imageUrl} 
                   alt={promo.title} 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute top-4 left-4 bg-lavender text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-md flex items-center gap-2">
                   <Gift size={14} /> Специјално
                 </div>
               </div>

               {/* Description Right */}
               <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal/5 rounded-bl-[100px] pointer-events-none"></div>
                  
                  <h2 className="text-3xl font-serif text-dark-green mb-4">{promo.title}</h2>
                  <div className="w-16 h-1 bg-lavender rounded-full mb-6"></div>
                  
                  <p className="text-gray-600 leading-relaxed text-lg mb-8">
                    {promo.description}
                  </p>
                  
                  <div className="mt-auto flex items-center gap-2 text-teal font-bold bg-teal/5 p-4 rounded-xl w-fit">
                     <Clock size={20} />
                     <span>Важи до: {promo.validUntil}</span>
                  </div>
               </div>
            </div>
          ))}

          {promotions.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <Gift size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">Тренутно нема активних акција. Пратите нас за новости!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
