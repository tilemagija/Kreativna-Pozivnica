
import React, { useState, useEffect } from 'react';
import { Shield, Plus, Trash2, Edit2, Save, X, DollarSign, Tag, Layers, Type, Layout, Settings, Image as ImageIcon, MessageSquare, Monitor, Gift, Upload, Sparkles } from 'lucide-react';
import { storeService } from '../services/store';
import { Asset, DiscountCode, AssetType, Invitation, Testimonial, Promotion } from '../types';

export const AdminPanel: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'promotions' | 'assets' | 'discounts' | 'settings' | 'ai_logs'>('overview');
  const [refresh, setRefresh] = useState(0); 

  const reload = () => setRefresh(prev => prev + 1);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark-green flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-teal" />
          </div>
          <h1 className="text-2xl font-serif text-dark-green font-bold">Админ Портал</h1>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === 'admin123') setIsAuthenticated(true);
            else alert('Погрешна лозинка');
          }} className="space-y-4">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-teal outline-none"
              placeholder="Унесите Лозинку"
            />
            <button type="submit" className="w-full bg-teal text-white py-3 rounded font-medium hover:bg-dark-green transition-colors">
              Откључај
            </button>
          </form>
          <button onClick={onExit} className="text-sm text-gray-400 hover:text-dark-green underline">
            Назад на Сајт
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-dark-green text-cream flex flex-col fixed h-full z-10 overflow-y-auto">
        <div className="p-8 border-b border-cream/10">
          <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
            <Shield size={24} /> Админ
          </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-3 rounded transition-colors ${activeTab === 'overview' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            Преглед
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'content' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Monitor size={18} /> Садржај
          </button>
          <button 
            onClick={() => setActiveTab('promotions')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'promotions' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Gift size={18} /> Акције
          </button>
          <button 
            onClick={() => setActiveTab('assets')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'assets' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Layers size={18} /> Ресурси
          </button>
          <button 
            onClick={() => setActiveTab('discounts')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'discounts' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Tag size={18} /> Попусти
          </button>
          <button 
            onClick={() => setActiveTab('ai_logs')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'ai_logs' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Sparkles size={18} /> AI Историја
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-4 py-3 rounded transition-colors flex items-center gap-2 ${activeTab === 'settings' ? 'bg-teal text-white' : 'hover:bg-white/5'}`}
          >
            <Settings size={18} /> Подешавања
          </button>
        </nav>
        <div className="p-4 border-t border-cream/10">
          <button onClick={onExit} className="w-full px-4 py-2 border border-cream/20 rounded hover:bg-cream/10 text-sm">
            Назад на Сајт
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {activeTab === 'overview' && <DashboardOverview />}
        {activeTab === 'content' && <ContentManager reload={reload} />}
        {activeTab === 'promotions' && <PromotionsManager reload={reload} />}
        {activeTab === 'assets' && <AssetManager reload={reload} />}
        {activeTab === 'discounts' && <DiscountManager reload={reload} />}
        {activeTab === 'ai_logs' && <AILogsManager />}
        {activeTab === 'settings' && <GeneralSettings reload={reload} />}
      </main>
    </div>
  );
};

// --- Reusable Image Upload Helper ---
const ImageUpload: React.FC<{ 
  onImageSelected: (base64: string) => void, 
  previewUrl?: string,
  label: string
}> = ({ onImageSelected, previewUrl, label }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageSelected(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <label className="block text-xs uppercase text-gray-500 font-bold mb-1">{label}</label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:border-teal hover:bg-teal/5 transition-colors relative bg-gray-50">
        <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
        {previewUrl ? (
          <img src={previewUrl} className="h-24 object-contain mb-2" alt="Preview" />
        ) : (
          <Upload className="text-gray-400 mb-2" />
        )}
        <span className="text-xs text-center text-gray-500">
          {previewUrl ? 'Кликни за промену' : 'Отпреми Слику'}
        </span>
      </div>
    </div>
  );
};


const DashboardOverview = () => {
  const store = storeService.getStore();
  const promotions = store.promotions || [];
  
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-serif text-dark-green">Преглед</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider font-bold mb-2">Акције</h3>
          <p className="text-4xl font-serif text-teal">{promotions.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider font-bold mb-2">Портфолио</h3>
          <p className="text-4xl font-serif text-dark-green">{store.portfolio.length}</p>
        </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider font-bold mb-2">Основна Цена</h3>
          <p className="text-4xl font-serif text-dark-green">${storeService.getStore().basePrice.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider font-bold mb-2">AI Упити</h3>
          <p className="text-4xl font-serif text-lavender">{storeService.getAILogs().length}</p>
        </div>
      </div>
    </div>
  );
};

const AILogsManager: React.FC = () => {
  const logs = storeService.getAILogs();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-dark-green">AI Историја (Упити Корисника)</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {logs.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Још увек нема забележених упита.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Време</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Имена</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Стил</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase">Резултат</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/50">
                    <td className="p-4 text-xs text-gray-500 whitespace-nowrap align-top">
                      {log.timestamp}
                    </td>
                    <td className="p-4 text-sm font-medium text-dark-green align-top">
                      {log.inputs.names}
                    </td>
                    <td className="p-4 text-sm text-gray-600 align-top">
                      <span className="bg-teal/5 text-teal px-2 py-1 rounded text-xs border border-teal/10">
                        {log.inputs.style}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-700 italic font-serif align-top max-w-md">
                      "{log.output}"
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const ContentManager: React.FC<{ reload: () => void }> = ({ reload }) => {
  const store = storeService.getStore();
  const [branding, setBranding] = useState(store.branding);
  const [hero, setHero] = useState(store.hero);
  const [newPortfolioItem, setNewPortfolioItem] = useState<Partial<Invitation>>({});
  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({});

  const handleSaveBranding = () => {
    storeService.updateBranding(branding);
    storeService.updateHero(hero);
    alert('Успешно сачувано!');
    reload();
  };

  const handleAddPortfolio = () => {
    if (!newPortfolioItem.title || !newPortfolioItem.imageUrl) return;
    storeService.addPortfolioItem({
      id: Date.now(),
      title: newPortfolioItem.title,
      category: newPortfolioItem.category || 'Опште',
      imageUrl: newPortfolioItem.imageUrl
    });
    setNewPortfolioItem({});
    reload();
  };

  return (
    <div className="space-y-12">
      <h2 className="text-2xl font-serif text-dark-green">Управљање Садржајем</h2>

      {/* Branding & Hero Section */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-teal mb-4 flex items-center gap-2">
          <Monitor size={20} /> Почетна & Брендинг
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ImageUpload 
            label="Лого Сајта"
            previewUrl={branding.logoUrl}
            onImageSelected={(url) => setBranding({...branding, logoUrl: url})}
          />
          <ImageUpload 
            label="Главна Слика 1"
            previewUrl={hero.image1Url}
            onImageSelected={(url) => setHero({...hero, image1Url: url})}
          />
          <ImageUpload 
             label="Главна Слика 2"
             previewUrl={hero.image2Url}
             onImageSelected={(url) => setHero({...hero, image2Url: url})}
          />
        </div>
        <button onClick={handleSaveBranding} className="mt-6 bg-teal text-white px-6 py-2 rounded hover:bg-dark-green">
          Сачувај Измене
        </button>
      </section>

      {/* Portfolio Section */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-teal mb-4 flex items-center gap-2">
          <ImageIcon size={20} /> Портфолио (Галерија)
        </h3>
        
        <div className="bg-gray-50 p-4 rounded-lg mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
           <div className="col-span-2">
             <ImageUpload 
               label="Нова Слика"
               previewUrl={newPortfolioItem.imageUrl}
               onImageSelected={(url) => setNewPortfolioItem({...newPortfolioItem, imageUrl: url})}
             />
           </div>
           <div className="space-y-2 col-span-2">
             <input 
               placeholder="Наслов (нпр. Златни Сан)" 
               className="w-full p-2 border rounded text-sm"
               value={newPortfolioItem.title || ''}
               onChange={e => setNewPortfolioItem({...newPortfolioItem, title: e.target.value})}
             />
             <input 
               placeholder="Категорија (нпр. Луксузно)" 
               className="w-full p-2 border rounded text-sm"
               value={newPortfolioItem.category || ''}
               onChange={e => setNewPortfolioItem({...newPortfolioItem, category: e.target.value})}
             />
             <button onClick={handleAddPortfolio} className="w-full bg-dark-green text-white px-4 py-2 rounded text-sm hover:bg-teal">
               Додај у Галерију
             </button>
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {store.portfolio.map(item => (
            <div key={item.id} className="relative group border rounded-lg overflow-hidden">
               <img src={item.imageUrl} className="w-full h-32 object-cover" />
               <button 
                 onClick={() => { storeService.deletePortfolioItem(item.id); reload(); }}
                 className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100"
               >
                 <X size={12} />
               </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials (kept simpler as text only for now, can be expanded similarly) */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-teal mb-4 flex items-center gap-2">
          <MessageSquare size={20} /> Утисци Клијената
        </h3>
        <div className="bg-gray-50 p-4 rounded-lg mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
           <textarea 
             placeholder="Текст утиска..." 
             className="w-full p-2 border rounded text-sm md:col-span-3"
             rows={2}
             value={newTestimonial.text || ''}
             onChange={e => setNewTestimonial({...newTestimonial, text: e.target.value})}
           />
           <input 
             placeholder="Име" 
             className="w-full p-2 border rounded text-sm"
             value={newTestimonial.author || ''}
             onChange={e => setNewTestimonial({...newTestimonial, author: e.target.value})}
           />
           <button onClick={() => {
             if(newTestimonial.text) {
               storeService.addTestimonial({id: Date.now(), text: newTestimonial.text, author: newTestimonial.author || '', weddingDate: '2024'});
               setNewTestimonial({});
               reload();
             }
           }} className="bg-dark-green text-white px-4 py-2 rounded text-sm hover:bg-teal h-full">
             Додај
           </button>
        </div>
      </section>
    </div>
  );
};

const PromotionsManager: React.FC<{ reload: () => void }> = ({ reload }) => {
  const [promotions, setPromotions] = useState(storeService.getPromotions());
  const [newPromo, setNewPromo] = useState<Partial<Promotion>>({});

  useEffect(() => {
    setPromotions(storeService.getPromotions());
  }, []);

  const handleAdd = () => {
    if (!newPromo.title || !newPromo.imageUrl || !newPromo.description) return alert('Сви подаци су обавезни');
    storeService.addPromotion({
      id: Date.now(),
      title: newPromo.title,
      description: newPromo.description,
      imageUrl: newPromo.imageUrl,
      validUntil: newPromo.validUntil || 'До истека залиха',
      isActive: true
    });
    setNewPromo({});
    reload();
    setPromotions(storeService.getPromotions());
  };

  const handleDelete = (id: number) => {
    storeService.deletePromotion(id);
    reload();
    setPromotions(storeService.getPromotions());
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-dark-green">Акције и Промоције</h2>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-dark-green mb-4">Креирај Нову Акцију</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageUpload 
             label="Слика Акције"
             previewUrl={newPromo.imageUrl}
             onImageSelected={(url) => setNewPromo({...newPromo, imageUrl: url})}
          />
          <div className="space-y-4">
             <input 
               placeholder="Наслов (нпр. Бесплатни Печати)" 
               className="w-full p-2 border rounded"
               value={newPromo.title || ''}
               onChange={e => setNewPromo({...newPromo, title: e.target.value})}
             />
             <textarea 
               placeholder="Опис акције..." 
               rows={3}
               className="w-full p-2 border rounded"
               value={newPromo.description || ''}
               onChange={e => setNewPromo({...newPromo, description: e.target.value})}
             />
             <input 
               placeholder="Важи до (нпр. 31. Децембра)" 
               className="w-full p-2 border rounded"
               value={newPromo.validUntil || ''}
               onChange={e => setNewPromo({...newPromo, validUntil: e.target.value})}
             />
             <button onClick={handleAdd} className="w-full bg-lavender text-white py-2 rounded hover:bg-teal transition-colors">
               Објави Акцију
             </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {promotions.map(promo => (
          <div key={promo.id} className="bg-white p-4 rounded-xl shadow border border-gray-100 flex gap-6 items-center">
             <img src={promo.imageUrl} className="w-24 h-24 object-cover rounded-lg" alt="Promo" />
             <div className="flex-1">
               <h4 className="font-serif font-bold text-xl text-dark-green">{promo.title}</h4>
               <p className="text-sm text-gray-600 mb-2">{promo.description}</p>
               <span className="text-xs bg-teal/10 text-teal px-2 py-1 rounded">Важи до: {promo.validUntil}</span>
             </div>
             <button onClick={() => handleDelete(promo.id)} className="p-2 text-red-400 hover:text-red-600">
               <Trash2 size={20} />
             </button>
          </div>
        ))}
        {promotions.length === 0 && <p className="text-gray-400 text-center">Нема активних акција.</p>}
      </div>
    </div>
  );
};

const AssetManager: React.FC<{ reload: () => void }> = ({ reload }) => {
  const [filter, setFilter] = useState<AssetType>('paper');
  const [assets, setAssets] = useState(storeService.getAssets());
  const [newAsset, setNewAsset] = useState<Partial<Asset>>({ type: 'paper', isActive: true, price: 0 });

  useEffect(() => {
    setAssets(storeService.getAssets(filter));
  }, [filter, reload]); // Reload dependency to refresh list

  const handleAdd = () => {
    if (!newAsset.name || !newAsset.value) return;
    storeService.addAsset({
      id: Math.random().toString(36).substr(2, 9),
      type: filter,
      name: newAsset.name,
      value: newAsset.value,
      price: newAsset.price || 0,
      isActive: true,
      category: newAsset.category || 'Standard'
    });
    reload();
    setNewAsset({ type: filter, isActive: true, price: 0 });
  };

  const toggleStatus = (id: string, current: boolean) => {
    storeService.updateAsset(id, { isActive: !current });
    reload();
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-dark-green">Управљање Ресурсима</h2>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b">
        {(['paper', 'shape', 'font'] as AssetType[]).map(t => (
          <button 
            key={t} 
            onClick={() => setFilter(t)}
            className={`px-6 py-3 font-medium capitalize border-b-2 transition-colors ${
              filter === t ? 'border-teal text-teal' : 'border-transparent text-gray-500 hover:text-dark-green'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Add New */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-dark-green mb-4">Додај Нови {filter}</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Назив</label>
            <input 
              value={newAsset.name || ''} 
              onChange={e => setNewAsset({...newAsset, name: e.target.value})}
              className="w-full p-2 border rounded" 
              placeholder="нпр. Рустични Папир"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Вредност (CSS/URL)</label>
            <input 
              value={newAsset.value || ''} 
              onChange={e => setNewAsset({...newAsset, value: e.target.value})}
              className="w-full p-2 border rounded" 
              placeholder={filter === 'paper' ? 'bg-[#f0f0f0]' : filter === 'font' ? 'font-serif' : 'rounded-lg'}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Додатна Цена ($)</label>
            <input 
              type="number"
              value={newAsset.price || 0} 
              onChange={e => setNewAsset({...newAsset, price: parseFloat(e.target.value)})}
              className="w-full p-2 border rounded" 
            />
          </div>
          <button onClick={handleAdd} className="bg-teal text-white py-2 px-4 rounded hover:bg-dark-green flex items-center justify-center gap-2">
            <Plus size={16} /> Додај
          </button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {assets.map(asset => (
          <div key={asset.id} className="bg-white p-4 rounded-lg border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded flex items-center justify-center bg-gray-100 ${asset.value} border`}>
                {filter === 'font' && <span className={asset.value}>Aa</span>}
              </div>
              <div>
                <p className="font-bold text-dark-green">{asset.name}</p>
                <p className="text-xs text-gray-500 font-mono">{asset.value}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
               {asset.price > 0 && <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">+${asset.price}</span>}
               <button 
                 onClick={() => toggleStatus(asset.id, asset.isActive)}
                 className={`px-3 py-1 rounded text-xs font-bold ${asset.isActive ? 'bg-teal/10 text-teal' : 'bg-gray-100 text-gray-400'}`}
               >
                 {asset.isActive ? 'Активан' : 'Сакривен'}
               </button>
               <button onClick={() => { storeService.deleteAsset(asset.id); reload(); }} className="text-red-400 hover:text-red-600">
                 <Trash2 size={18} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DiscountManager: React.FC<{ reload: () => void }> = ({ reload }) => {
  const [discounts, setDiscounts] = useState(storeService.getStore().discounts);
  const [newCode, setNewCode] = useState({ code: '', percent: 10 });

  const handleAdd = () => {
    if (!newCode.code) return;
    storeService.addDiscount({
      code: newCode.code.toUpperCase(),
      discountPercent: newCode.percent,
      isActive: true
    });
    setNewCode({ code: '', percent: 10 });
    reload();
    setDiscounts(storeService.getStore().discounts);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-dark-green">Попусти и Кодови</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex gap-4 items-end">
        <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">Код (нпр. LETO2024)</label>
          <input 
            value={newCode.code}
            onChange={e => setNewCode({...newCode, code: e.target.value})}
            className="w-full p-2 border rounded uppercase"
          />
        </div>
        <div className="w-32">
          <label className="block text-xs text-gray-500 mb-1">Попуст %</label>
          <input 
            type="number"
            value={newCode.percent}
            onChange={e => setNewCode({...newCode, percent: parseInt(e.target.value)})}
            className="w-full p-2 border rounded"
          />
        </div>
        <button onClick={handleAdd} className="bg-teal text-white py-2 px-6 rounded hover:bg-dark-green">
          Креирај
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {discounts.map((d, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-teal/20 flex justify-between items-center">
            <div>
              <p className="font-bold text-xl text-teal">{d.code}</p>
              <p className="text-sm text-gray-600">{d.discountPercent}% Попуста</p>
            </div>
            <button 
              onClick={() => { storeService.deleteDiscount(d.code); reload(); setDiscounts(storeService.getStore().discounts); }} 
              className="text-red-400 hover:bg-red-50 p-2 rounded"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const GeneralSettings: React.FC<{ reload: () => void }> = ({ reload }) => {
  const [basePrice, setBasePrice] = useState(storeService.getStore().basePrice);

  const handleSave = () => {
    // We would need to add updateBasePrice to storeService, assuming it exists or direct mutation for now
    storeService.getStore().basePrice = basePrice; // Direct mutation for simplicity in this mock
    reload();
    alert('Цена ажурирана');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-dark-green">Основна Подешавања</h2>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 max-w-md">
        <label className="block text-sm font-bold text-gray-700 mb-2">Основна Цена Позивнице ($)</label>
        <div className="flex gap-4">
          <input 
            type="number" 
            step="0.01"
            value={basePrice}
            onChange={(e) => setBasePrice(parseFloat(e.target.value))}
            className="flex-1 p-3 border rounded focus:ring-2 focus:ring-teal outline-none"
          />
          <button onClick={handleSave} className="bg-dark-green text-white px-6 rounded hover:bg-teal">
            Сачувај
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">Ово је почетна цена пре додавања специјалних папира или додатака.</p>
      </div>
    </div>
  );
};
