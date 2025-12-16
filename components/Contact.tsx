
import React from 'react';
import { Send, Instagram, ArrowUpRight } from 'lucide-react';
import { storeService } from '../services/store';

export const Contact: React.FC = () => {
  const branding = storeService.getStore().branding;
  // Get first 9 images from portfolio to simulate the 3x3 Instagram grid
  const feedImages = storeService.getStore().portfolio.slice(0, 9);
  // Ensure we have at least 9 placeholders if portfolio is empty
  const filledFeed = [...feedImages, ...Array(9).fill(null)].slice(0, 9);

  return (
    <section id="contact" className="py-20 bg-dark-green text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Instagram Phone Display */}
        <div className="flex flex-col items-center text-center space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
             <h2 className="text-3xl md:text-4xl font-serif">Пратите нашу причу</h2>
             <p className="text-cream/70 max-w-md mx-auto">
               Свакодневно делимо процес израде, нове дизајне и инспирацију на нашем Инстаграм профилу.
             </p>
          </div>

          {/* The Phone Container */}
          <a 
            href="https://www.instagram.com/kreativna_pozivnica/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative block w-[300px] h-[580px] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-teal/20"
          >
            {/* Phone Notch/Speaker */}
            <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-xl w-32 mx-auto z-20"></div>
            
            {/* Screen Content */}
            <div className="w-full h-full bg-white rounded-[2.3rem] overflow-hidden flex flex-col relative z-10">
              
              {/* Insta Header */}
              <div className="pt-8 pb-2 px-4 border-b border-gray-100 flex items-center justify-between bg-white text-black">
                 <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full bg-cream p-0.5 border border-gray-200 overflow-hidden">
                     <img src={branding.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                   </div>
                   <span className="font-bold text-sm tracking-tight truncate w-24">kreativna_pozivnica</span>
                 </div>
                 <button className="bg-teal text-white text-[10px] font-bold px-3 py-1 rounded">
                   Follow
                 </button>
              </div>

              {/* Insta Stories / Highlights Mock */}
              <div className="flex gap-2 p-2 overflow-x-hidden border-b border-gray-50 bg-white">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex flex-col items-center gap-1 min-w-[50px]">
                    <div className="w-12 h-12 rounded-full border-2 border-teal p-0.5">
                      <div className="w-full h-full bg-gray-100 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Insta Grid (The Feed) */}
              <div className="grid grid-cols-3 gap-0.5 bg-white flex-1 overflow-hidden relative">
                {filledFeed.map((item, idx) => (
                  <div key={idx} className="aspect-square bg-gray-100 relative group/img overflow-hidden">
                    {item && (
                      <img 
                        src={item.imageUrl} 
                        alt="Feed" 
                        className="w-full h-full object-cover"
                      />
                    )}
                    {/* Hover Overlay on Image */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                  </div>
                ))}
                
                {/* Overlay asking to click */}
                <div className="absolute inset-0 bg-dark-green/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 text-white backdrop-blur-sm">
                  <Instagram size={48} className="mb-2" />
                  <span className="font-bold text-lg">Посети Профил</span>
                  <span className="text-xs opacity-70">@kreativna_pozivnica</span>
                </div>
              </div>

              {/* Phone Home Bar */}
              <div className="absolute bottom-1 inset-x-0 mx-auto w-1/3 h-1 bg-gray-300 rounded-full"></div>
            </div>
            
            {/* External Link Icon Floating */}
            <div className="absolute -right-6 -top-6 bg-white text-teal p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
              <ArrowUpRight size={24} />
            </div>
          </a>
        </div>

        {/* Right Side: Contact Form */}
        <div className="order-1 lg:order-2">
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Пишите нам директно</h2>
            <p className="text-lg text-cream/80">
              Попуните формулар испод и послаћемо вам понуду директно на ваш email. 
              Такође смо доступни путем DM-a на Инстаграму.
            </p>
          </div>

          <form 
            className="bg-white p-8 rounded-3xl shadow-2xl text-dark-green space-y-6 relative"
            action="mailto:jzdizajn@gmail.com"
            method="post"
            encType="text/plain"
          >
            {/* Decorative element */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-teal/20 rounded-full blur-xl"></div>

            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Име</label>
                <input name="ime" type="text" className="w-full bg-cream/30 border-b-2 border-gray-100 focus:border-teal px-4 py-3 outline-none transition-colors rounded-t-lg" placeholder="Ваше Име" required />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Презиме</label>
                <input name="prezime" type="text" className="w-full bg-cream/30 border-b-2 border-gray-100 focus:border-teal px-4 py-3 outline-none transition-colors rounded-t-lg" placeholder="Презиме" />
              </div>
            </div>
            
            <div className="space-y-2 relative z-10">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Тип Догађаја</label>
              <select name="dogadjaj" className="w-full bg-cream/30 border-b-2 border-gray-100 focus:border-teal px-4 py-3 outline-none transition-colors rounded-t-lg text-gray-600">
                <option>Венчање</option>
                <option>Крштење</option>
                <option>Рођендан</option>
                <option>Пословни Догађај</option>
              </select>
            </div>

            <div className="space-y-2 relative z-10">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Порука / Детаљи</label>
              <textarea name="poruka" className="w-full bg-cream/30 border-b-2 border-gray-100 focus:border-teal px-4 py-3 outline-none transition-colors resize-none rounded-t-lg" rows={4} placeholder="Реците нам датум, стил и оквирни број гостију..." required></textarea>
            </div>

            <button type="submit" className="w-full bg-teal text-white font-bold py-4 rounded-xl hover:bg-dark-green transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex justify-center items-center gap-2">
              Пошаљи Поруку <Send className="w-4 h-4" />
            </button>
            
            <p className="text-center text-xs text-gray-400 mt-4">
              *Кликом на дугме отвориће се ваш email клијент.
            </p>
          </form>
        </div>

      </div>
    </section>
  );
};
