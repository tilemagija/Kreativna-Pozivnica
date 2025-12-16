
import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Check, History, ArrowLeft } from 'lucide-react';
import { generateInvitationWording } from '../services/geminiService';
import { storeService } from '../services/store';

export const WordingAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  // Form State
  const [style, setStyle] = useState('романтичан & цветни');
  const [names, setNames] = useState('');
  const [details, setDetails] = useState('');
  
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Local Session History
  const [sessionHistory, setSessionHistory] = useState<{prompt: string, result: string, timestamp: Date}[]>([]);

  const handleGenerate = async () => {
    if (!names) return;
    setIsLoading(true);
    
    // Generate content
    const text = await generateInvitationWording(style, names, details);
    
    setResult(text);
    
    // Save to Local Session History
    const newItem = {
      prompt: `${style} | ${names}`,
      result: text,
      timestamp: new Date()
    };
    setSessionHistory(prev => [newItem, ...prev]);

    // Save to Global Store (Admin Log)
    storeService.addAILog({
      id: Date.now(),
      timestamp: new Date().toLocaleString('sr-RS'),
      inputs: { style, names, details },
      output: text
    });

    setIsLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 bg-white rounded-2xl shadow-xl p-6 w-80 md:w-96 border border-lavender/30 animate-in slide-in-from-bottom-5 fade-in duration-300 flex flex-col max-h-[600px]">
          {/* Header */}
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <h3 className="font-serif text-xl text-teal font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-lavender" />
              {showHistory ? 'Историја' : 'AI Помоћник'}
            </h3>
            <div className="flex gap-2">
              {!showHistory ? (
                 <button onClick={() => setShowHistory(true)} className="p-1.5 hover:bg-cream rounded-full text-gray-500 hover:text-dark-green transition-colors" title="Историја">
                   <History size={18} />
                 </button>
              ) : (
                 <button onClick={() => setShowHistory(false)} className="p-1.5 hover:bg-cream rounded-full text-gray-500 hover:text-dark-green transition-colors" title="Назад">
                   <ArrowLeft size={18} />
                 </button>
              )}
              <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-cream rounded-full text-gray-400 hover:text-dark-green">
                &times;
              </button>
            </div>
          </div>
          
          {/* Content */}
          <div className="overflow-y-auto pr-1 custom-scrollbar">
            {showHistory ? (
              <div className="space-y-4">
                {sessionHistory.length === 0 && (
                   <p className="text-center text-gray-400 text-sm py-8">Немате претходних упита у овој сесији.</p>
                )}
                {sessionHistory.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                     <p className="text-xs font-bold text-teal mb-1">{item.prompt}</p>
                     <p className="text-sm text-gray-600 italic mb-2 line-clamp-3 hover:line-clamp-none">{item.result}</p>
                     <button 
                       onClick={() => copyToClipboard(item.result)}
                       className="text-xs text-gray-400 flex items-center gap-1 hover:text-dark-green"
                     >
                       <Copy size={12} /> Копирај поново
                     </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Имена Младенаца</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-teal outline-none text-sm bg-cream/20"
                    placeholder="нпр. Јована & Марко"
                    value={names}
                    onChange={(e) => setNames(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Стил</label>
                  <select 
                    className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-teal outline-none text-sm bg-white"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                  >
                    <option value="романтичан & цветни">Романтичан & Цветни</option>
                    <option value="модеран & минималистички">Модеран & Минималистички</option>
                    <option value="формалан & традиционалан">Формалан & Традиционалан</option>
                    <option value="духовит & забаван">Духовит & Забаван</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Детаљи (Датум, Место)</label>
                  <textarea 
                    className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-teal outline-none text-sm bg-cream/20"
                    placeholder="24. јун 2024. у Хотелу Метропол..."
                    rows={2}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <button 
                  onClick={handleGenerate}
                  disabled={isLoading || !names}
                  className="w-full bg-teal text-white py-2 rounded font-medium hover:bg-dark-green transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Генериши Текст'}
                </button>

                {result && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="bg-cream/30 p-3 rounded text-sm italic text-dark-green/80 font-serif leading-relaxed relative group">
                      {result}
                      <button 
                        onClick={() => copyToClipboard(result)}
                        className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm hover:text-teal transition-colors opacity-0 group-hover:opacity-100"
                        title="Копирај"
                      >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-lavender text-white p-4 rounded-full shadow-lg hover:bg-teal transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 group"
      >
        <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        {!isOpen && <span className="font-medium pr-2 hidden md:inline">Треба вам помоћ око текста?</span>}
      </button>
    </div>
  );
};
