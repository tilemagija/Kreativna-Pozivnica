
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Type, Layout, Palette, ShoppingBag, ArrowLeft, Image as ImageIcon, Loader2 } from 'lucide-react';
import { storeService } from '../services/store';
import { Asset, AssetType } from '../types';

interface BuilderState {
  paperId: string;
  shapeId: string;
  fontId: string;
  size: '5x7' | '4x6' | 'square';
  coupleNames: string;
  date: string;
  details: string;
  textColor: string;
  bgImage: string | null;
}

export const Builder: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  // Load initial data from Store
  const papers = storeService.getActiveAssets('paper');
  const shapes = storeService.getActiveAssets('shape');
  const fonts = storeService.getActiveAssets('font');

  const [config, setConfig] = useState<BuilderState>({
    paperId: papers[0]?.id || '',
    shapeId: shapes[0]?.id || '',
    fontId: fonts[0]?.id || '',
    size: '5x7',
    coupleNames: 'Александра & Филип',
    date: 'Субота, 24. јун 2024.',
    details: 'Позивају вас да увеличате њихово\nвенчање и прославу љубави\nРесторан Франш, Београд',
    textColor: '#002d1e',
    bgImage: null,
  });

  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Recalculate price whenever selection changes
  useEffect(() => {
    const basePrice = storeService.getStore().basePrice;
    
    const paper = papers.find(p => p.id === config.paperId);
    const shape = shapes.find(s => s.id === config.shapeId);
    const font = fonts.find(f => f.id === config.fontId);

    const addons = (paper?.price || 0) + (shape?.price || 0) + (font?.price || 0);
    const subtotal = basePrice + addons;
    
    const discounted = subtotal * (1 - appliedDiscount / 100);
    setTotalPrice(discounted);
  }, [config, appliedDiscount, papers, shapes, fonts]);

  const handleApplyCode = () => {
    const percent = storeService.checkDiscount(discountCode.toUpperCase());
    if (percent > 0) {
      setAppliedDiscount(percent);
    } else {
      alert('Неважећи или истекао код');
      setAppliedDiscount(0);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setConfig({ ...config, bgImage: url });
    }
  };

  // Helper to get CSS classes based on currently selected IDs
  const getPaperStyles = () => {
    let base = "shadow-xl transition-all duration-500 relative overflow-hidden flex flex-col items-center justify-center text-center p-8 ";
    
    const paper = papers.find(p => p.id === config.paperId);
    const shape = shapes.find(s => s.id === config.shapeId);
    const font = fonts.find(f => f.id === config.fontId);

    if (paper) base += `${paper.value} `;
    if (shape) base += `${shape.value} `;
    if (font) base += `${font.value} `;

    return base;
  };

  const getSizeStyle = () => {
    if (config.size === '5x7') return { aspectRatio: '5/7', width: '100%', maxWidth: '400px' };
    if (config.size === '4x6') return { aspectRatio: '4/6', width: '100%', maxWidth: '360px' };
    if (config.size === 'square') return { aspectRatio: '1/1', width: '100%', maxWidth: '400px' };
    return {};
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto h-full">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="flex items-center gap-2 text-dark-green hover:text-teal transition-colors font-medium">
            <ArrowLeft size={20} /> Назад у Галерију
          </button>
          <h1 className="text-3xl font-serif text-dark-green">Студио за Позивнице</h1>
          <div className="w-24"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 h-full">
          
          {/* LEFT: Controls */}
          <div className="w-full lg:w-1/3 bg-white rounded-2xl shadow-sm border border-cream p-6 h-fit lg:sticky lg:top-28 overflow-y-auto max-h-[calc(100vh-150px)] no-scrollbar">
            
            <div className="space-y-8">
              {/* Paper Selection */}
              <section>
                <h3 className="flex items-center gap-2 font-serif text-lg text-teal mb-4 font-bold">
                  <Layout size={18} /> Папир и Облик
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {papers.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setConfig({ ...config, paperId: p.id })}
                      className={`p-3 rounded-lg border text-sm capitalize transition-all relative overflow-hidden ${
                        config.paperId === p.id 
                          ? 'border-teal bg-teal/5 text-teal ring-1 ring-teal' 
                          : 'border-gray-200 hover:border-teal/50'
                      }`}
                    >
                      <span className="relative z-10">{p.name}</span>
                      {p.price > 0 && <span className="absolute top-1 right-1 text-[10px] bg-green-100 text-green-700 px-1 rounded">+${p.price}</span>}
                    </button>
                  ))}
                </div>
                
                <label className="text-xs uppercase tracking-wider text-gray-500 mb-2 block">Облик</label>
                <div className="flex gap-3 bg-cream/30 p-1 rounded-lg flex-wrap">
                  {shapes.map((s) => (
                     <button
                      key={s.id}
                      onClick={() => setConfig({ ...config, shapeId: s.id })}
                      className={`flex-1 py-2 px-2 text-xs font-medium uppercase tracking-wide rounded-md transition-all whitespace-nowrap relative ${
                        config.shapeId === s.id ? 'bg-white shadow-sm text-teal' : 'text-gray-500 hover:text-dark-green'
                      }`}
                    >
                      {s.name}
                      {s.price > 0 && <span className="text-[10px] text-teal ml-1">+${s.price}</span>}
                    </button>
                  ))}
                </div>
              </section>

              {/* Dimensions */}
              <section>
                 <label className="text-xs uppercase tracking-wider text-gray-500 mb-2 block">Димензије</label>
                 <div className="flex gap-3">
                   {['5x7', '4x6', 'square'].map((size) => (
                     <button
                       key={size}
                       onClick={() => setConfig({ ...config, size: size as any })}
                       className={`flex-1 py-2 border rounded text-sm ${
                         config.size === size ? 'bg-dark-green text-white border-dark-green' : 'border-gray-200 text-gray-600'
                       }`}
                     >
                       {size}
                     </button>
                   ))}
                 </div>
              </section>

              {/* Content */}
              <section>
                <h3 className="flex items-center gap-2 font-serif text-lg text-teal mb-4 font-bold">
                  <Type size={18} /> Садржај и Типографија
                </h3>
                
                <div className="space-y-4">
                   <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                      {fonts.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setConfig({ ...config, fontId: f.id })}
                          className={`flex-1 py-2 px-4 border rounded text-sm capitalize whitespace-nowrap ${
                            config.fontId === f.id ? 'border-lavender bg-lavender/10 text-dark-green' : 'border-gray-200'
                          }`}
                        >
                          {f.name}
                        </button>
                      ))}
                   </div>

                   <input 
                    type="text" 
                    value={config.coupleNames}
                    onChange={(e) => setConfig({...config, coupleNames: e.target.value})}
                    className="w-full p-3 bg-cream/20 border border-gray-200 rounded focus:border-teal outline-none"
                    placeholder="Имена Младенаца"
                   />
                   <input 
                    type="text" 
                    value={config.date}
                    onChange={(e) => setConfig({...config, date: e.target.value})}
                    className="w-full p-3 bg-cream/20 border border-gray-200 rounded focus:border-teal outline-none"
                    placeholder="Датум"
                   />
                   <textarea 
                    value={config.details}
                    onChange={(e) => setConfig({...config, details: e.target.value})}
                    rows={4}
                    className="w-full p-3 bg-cream/20 border border-gray-200 rounded focus:border-teal outline-none resize-none"
                    placeholder="Детаљи Венчања"
                   />
                </div>
              </section>

              {/* Visuals */}
              <section>
                <h3 className="flex items-center gap-2 font-serif text-lg text-teal mb-4 font-bold">
                  <Palette size={18} /> Визуелни Елементи
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-gray-500 mb-2 block">Боја Текста</label>
                    <div className="flex gap-3">
                      {['#002d1e', '#008f7a', '#d38dff', '#333333'].map(c => (
                        <button
                          key={c}
                          onClick={() => setConfig({...config, textColor: c})}
                          className={`w-8 h-8 rounded-full border-2 ${config.textColor === c ? 'border-gray-400 scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-gray-500 mb-2 block">Позадинска Слика</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-teal hover:bg-teal/5 transition-colors"
                    >
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload}
                      />
                      {config.bgImage ? (
                        <div className="relative w-full h-20">
                          <img src={config.bgImage} alt="Preview" className="w-full h-full object-cover rounded" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-xs rounded">Промени</div>
                        </div>
                      ) : (
                        <>
                          <ImageIcon className="text-gray-400 mb-2" />
                          <span className="text-sm text-gray-500">Отпреми Дизајн / Слику</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </section>

            </div>
          </div>

          {/* RIGHT: Preview */}
          <div className="w-full lg:w-2/3 bg-gray-100 rounded-2xl flex items-center justify-center p-8 lg:p-16 relative border border-gray-200 overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#002d1e 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

            <div 
              style={getSizeStyle()}
              className={getPaperStyles()}
            >
               {/* Simulate generic paper texture if not overridden by bgImage */}
              {!config.bgImage && <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>}

              {/* User Uploaded Background */}
              {config.bgImage && (
                <img 
                  src={config.bgImage} 
                  alt="Background" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 z-0"
                />
              )}

              {/* Text Content */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between py-8" style={{ color: config.textColor }}>
                 <div className="text-center space-y-2">
                    <p className="uppercase tracking-[0.2em] text-xs opacity-70">Заједно са својим породицама</p>
                 </div>
                 
                 <div className="space-y-4 my-auto">
                   <h2 className="text-4xl md:text-5xl leading-tight">
                     {config.coupleNames}
                   </h2>
                 </div>

                 <div className="space-y-4 text-sm md:text-base leading-relaxed opacity-90">
                    <div className="h-px w-12 bg-current mx-auto opacity-50 mb-4"></div>
                    <p className="whitespace-pre-line font-medium">{config.date}</p>
                    <p className="whitespace-pre-line">{config.details}</p>
                 </div>
              </div>
            </div>
            
            {/* Purchase Bar */}
            <div className="absolute bottom-6 w-[90%] bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-xl border border-teal/20 flex flex-col md:flex-row items-center justify-between gap-4">
               
               {/* Discount Input */}
               <div className="flex gap-2 w-full md:w-auto">
                 <input 
                  placeholder="ПРОМО КОД" 
                  className="bg-transparent border-b border-gray-300 text-sm py-1 outline-none focus:border-teal uppercase"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                 />
                 <button onClick={handleApplyCode} className="text-xs text-teal font-bold hover:underline">ПРИМЕНИ</button>
               </div>

               <div className="flex items-center gap-6">
                 <div className="text-right">
                   <p className="text-xs text-gray-500 uppercase tracking-wide">Укупна Цена</p>
                   <p className="text-xl font-serif text-dark-green font-bold">
                    ${totalPrice.toFixed(2)}
                    {appliedDiscount > 0 && <span className="ml-2 text-sm text-green-600 line-through opacity-50">${(totalPrice / (1 - appliedDiscount/100)).toFixed(2)}</span>}
                    <span className="text-sm font-sans font-normal text-gray-400">/ ком</span>
                   </p>
                 </div>
                 <button className="bg-dark-green text-white px-6 py-3 rounded-full hover:bg-teal transition-colors flex items-center gap-2 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                   <ShoppingBag size={18} />
                   Поручи Штампу
                 </button>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};