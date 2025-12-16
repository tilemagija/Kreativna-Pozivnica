
import React, { useState, useEffect } from 'react';
import { Gift, X, Sparkles, Copy, Check } from 'lucide-react';
import { storeService } from '../services/store';

interface Prize {
  label: string;
  code: string;
  color: string;
  probability: number; // 0-100
}

export const SpinWheel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState<Prize | null>(null);
  const [hasSpun, setHasSpun] = useState(false);
  const [copied, setCopied] = useState(false);

  // Check if user has already spun in this session/browser
  useEffect(() => {
    const spun = localStorage.getItem('hasSpunWheel');
    if (spun) {
      setHasSpun(true);
    } else {
      // Auto-open after 3 seconds if haven't spun
      const timer = setTimeout(() => setIsOpen(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const prizes: Prize[] = [
    { label: '10% ПОПУСТА', code: 'LJUBAV10', color: '#008f7a', probability: 40 },
    { label: 'БЕСПЛАТНА DOSTAVA', code: 'DOSTAVA', color: '#d38dff', probability: 30 },
    { label: '5% ПОПУСТА', code: 'POZIVNICA5', color: '#002d1e', probability: 20 },
    { label: 'VIŠE SREĆE', code: '', color: '#f3eada', probability: 10 },
  ];

  const handleSpin = () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    
    // Logic to determine prize based on probability
    const random = Math.random() * 100;
    let currentProb = 0;
    let selectedIndex = 0;
    
    for (let i = 0; i < prizes.length; i++) {
      currentProb += prizes[i].probability;
      if (random <= currentProb) {
        selectedIndex = i;
        break;
      }
    }

    // Calculate rotation: 
    // Minimum 5 full spins (1800 deg) + offset to land on segment
    // Each segment is 90 degrees (360 / 4)
    const segmentAngle = 360 / prizes.length;
    // To land on index i, we need to rotate specifically.
    // CSS rotate goes clockwise. 0 degrees is usually top or right depending on CSS.
    // Let's assume 0 is top. 
    const randomOffset = Math.floor(Math.random() * (segmentAngle - 10)) + 5; // randomness within segment
    const targetRotation = 1800 + (360 - (selectedIndex * segmentAngle)) - (segmentAngle / 2) + randomOffset;

    setRotation(targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setPrize(prizes[selectedIndex]);
      setHasSpun(true);
      localStorage.setItem('hasSpunWheel', 'true');
    }, 4000); // Animation duration matches CSS
  };

  const copyCode = () => {
    if (prize?.code) {
      navigator.clipboard.writeText(prize.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen && !hasSpun) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-6 z-40 bg-lavender text-white p-4 rounded-full shadow-lg hover:bg-teal transition-all hover:scale-110 animate-bounce"
      >
        <Gift size={24} />
      </button>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl w-full max-w-md relative overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-teal p-4 text-center relative">
          <h3 className="text-white font-serif text-xl font-bold flex justify-center items-center gap-2">
            <Sparkles size={18} /> ЗАВРТИ И ОСВОЈИ <Sparkles size={18} />
          </h3>
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-8 flex flex-col items-center">
          {!prize ? (
            <>
              {/* The Wheel */}
              <div className="relative w-64 h-64 mb-8">
                {/* Arrow */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-8 h-10">
                   <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-red-500 filter drop-shadow-md"></div>
                </div>

                <div 
                  className="w-full h-full rounded-full border-4 border-white shadow-xl overflow-hidden transition-transform duration-[4000ms] cubic-bezier(0.2, 0.8, 0.2, 1)"
                  style={{ 
                    transform: `rotate(${rotation}deg)`,
                    background: `conic-gradient(
                      ${prizes[0].color} 0deg 90deg, 
                      ${prizes[1].color} 90deg 180deg, 
                      ${prizes[2].color} 180deg 270deg, 
                      ${prizes[3].color} 270deg 360deg
                    )`
                  }}
                >
                  {/* Labels for segments - positioned absolutely */}
                  {prizes.map((p, i) => (
                    <div 
                      key={i}
                      className="absolute w-full h-full text-center pt-8 font-bold text-white text-xs tracking-wider"
                      style={{ 
                        transform: `rotate(${i * 90 + 45}deg)`,
                        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                      }}
                    >
                      {p.label}
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleSpin}
                disabled={isSpinning}
                className="w-full bg-dark-green text-white py-3 rounded-xl font-bold text-lg hover:bg-teal transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isSpinning ? 'Срећно! ...' : 'ЗАВРТИ ТОЧАК'}
              </button>
            </>
          ) : (
            <div className="text-center py-6 animate-in zoom-in duration-300">
               <h4 className="text-2xl font-serif text-dark-green mb-2">Честитамо!</h4>
               <p className="text-gray-600 mb-6">Освојили сте:</p>
               
               <div className="text-3xl font-bold text-teal mb-2">{prize.label}</div>
               
               {prize.code ? (
                 <div className="bg-cream p-4 rounded-xl border border-dashed border-dark-green/30 mb-6 relative group cursor-pointer" onClick={copyCode}>
                   <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Ваш Промо Код</p>
                   <p className="text-2xl font-mono font-bold text-dark-green">{prize.code}</p>
                   <div className="absolute inset-0 flex items-center justify-center bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl font-bold text-teal">
                     {copied ? <span className="flex items-center gap-1"><Check size={16}/> Копирано</span> : <span className="flex items-center gap-1"><Copy size={16}/> Копирај</span>}
                   </div>
                 </div>
               ) : (
                 <p className="text-lg text-gray-500 mb-6">Нажалост, нисте освојили код овог пута.</p>
               )}

               <button 
                 onClick={() => setIsOpen(false)}
                 className="text-sm text-gray-400 hover:text-dark-green underline"
               >
                 Затвори и Настави
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
