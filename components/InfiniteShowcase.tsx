
import React, { useState } from 'react';
import { Star, MousePointer2, Play } from 'lucide-react';
import { storeService } from '../services/store';

export const InfiniteShowcase: React.FC = () => {
  const [isManual, setIsManual] = useState(false);
  
  // Fetch from store
  const invitations = storeService.getStore().portfolio;
  const testimonials = storeService.getStore().testimonials;

  // Duplicate arrays to ensure seamless loop
  const doubleInvitations = [...invitations, ...invitations, ...invitations];
  const doubleTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="showcase" className="py-20 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-dark-green mb-4">Наша Галерија & Утисци</h2>
        <p className="text-teal font-medium max-w-2xl mx-auto mb-6">Истражите наш бескрајни низ ручно рађених дизајна и прочитајте шта наши срећни парови кажу.</p>
        
        <div className="flex justify-center">
          <button 
            onClick={() => setIsManual(!isManual)}
            className="group flex items-center gap-2 px-6 py-3 rounded-full bg-cream text-dark-green font-medium hover:bg-teal hover:text-white transition-all shadow-sm border border-dark-green/10"
          >
            {isManual ? (
              <>
                <Play className="w-4 h-4 fill-current" />
                Настави Аутоматски
              </>
            ) : (
              <>
                <MousePointer2 className="w-4 h-4" />
                Ручни Режим
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-[800px] w-full relative">
        
        {/* Left Side: Images */}
        <div 
          className={`w-full lg:w-3/5 h-full relative border-r border-cream group transition-all duration-300 ${
            isManual ? 'overflow-y-auto scrollbar-custom' : 'overflow-hidden'
          }`}
        >
          {!isManual && <div className="absolute inset-0 z-10 bg-gradient-to-b from-white via-transparent to-white pointer-events-none opacity-20"></div>}
          
          <div className={`columns-2 md:columns-3 gap-4 px-4 pb-4 ${
            isManual ? '' : 'animate-scroll-y hover:[animation-play-state:paused]'
          }`}>
            {doubleInvitations.map((inv, idx) => (
              <div key={`${inv.id}-${idx}`} className="mb-4 break-inside-avoid">
                <div className="relative rounded-lg overflow-hidden group/item cursor-default">
                  <img 
                    src={inv.imageUrl} 
                    alt={inv.title} 
                    className="w-full h-auto object-cover transform transition-transform duration-700 ease-out group-hover/item:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-dark-green/60 opacity-0 group-hover/item:opacity-100 transition-all duration-500 flex flex-col justify-center items-center text-white p-4 text-center backdrop-blur-[2px]">
                    <h3 className="font-serif text-2xl italic transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500 ease-out">
                      {inv.title}
                    </h3>
                    <span className="text-xs uppercase tracking-widest mt-2 transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500 delay-75 ease-out">
                      {inv.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Testimonials */}
        <div 
          className={`w-full lg:w-2/5 h-full relative bg-cream/30 transition-all duration-300 ${
            isManual ? 'overflow-y-auto scrollbar-custom' : 'overflow-hidden'
          }`}
        >
           {!isManual && <div className="absolute inset-0 z-10 bg-gradient-to-b from-cream/30 via-transparent to-cream/30 pointer-events-none"></div>}
           
           <div className={`flex flex-col gap-6 p-8 ${
             isManual ? '' : 'animate-scroll-y-reverse hover:[animation-play-state:paused]'
           }`}>
             {doubleTestimonials.map((t, idx) => (
               <div key={`${t.id}-${idx}`} className="bg-white p-6 rounded-xl shadow-sm border border-cream hover:shadow-md transition-shadow">
                 <div className="flex text-lavender mb-3">
                   {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                 </div>
                 <p className="font-serif text-lg text-dark-green mb-4 leading-relaxed">"{t.text}"</p>
                 <div className="flex justify-between items-center text-sm text-gray-500">
                   <span className="font-semibold text-teal uppercase tracking-wide">{t.author}</span>
                   <span className="italic">{t.weddingDate}</span>
                 </div>
               </div>
             ))}
           </div>
        </div>

      </div>
      
      {!isManual && <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none z-20"></div>}
    </section>
  );
};