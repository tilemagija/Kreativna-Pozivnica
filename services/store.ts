
import { StoreData, Asset, DiscountCode, ProcessPageConfig, Invitation, Testimonial, BrandingConfig, HeroConfig, Promotion, AIRequestLog } from '../types';

// Initial Mock Data
const initialData: StoreData = {
  basePrice: 3.00,
  branding: {
    logoUrl: 'https://cdn-icons-png.flaticon.com/512/2920/2920196.png' 
  },
  hero: {
    image1Url: 'https://picsum.photos/400/600?random=10',
    image2Url: 'https://picsum.photos/400/600?random=11'
  },
  discounts: [
    { code: 'ЉУБАВ2024', discountPercent: 10, isActive: true },
    { code: 'ЛЕТО', discountPercent: 20, isActive: false },
  ],
  promotions: [
    {
      id: 1,
      title: 'Бесплатни Воштани Печати',
      description: 'Уз сваку поруџбину преко 100 позивница у току овог месеца, добијате ручно израђене златне воштане печате потпуно бесплатно.',
      imageUrl: 'https://picsum.photos/600/400?random=20',
      validUntil: '1. Мај 2024.',
      isActive: true
    }
  ],
  processPage: {
    youtubeVideoId: 'dQw4w9WgXcQ',
    title: 'Како Настаје Магија',
    description: 'Погледајте процес ручне израде наших позивница, од дизајна до финалног печата. Сваки детаљ је рађен с пуно љубави и пажње.'
  },
  portfolio: [
    { id: 1, title: 'Цветна Елеганција', category: 'Романтично', imageUrl: 'https://picsum.photos/400/600?random=1' },
    { id: 2, title: 'Модерни Сериф', category: 'Минимализам', imageUrl: 'https://picsum.photos/400/500?random=2' },
    { id: 3, title: 'Златотисак', category: 'Луксузно', imageUrl: 'https://picsum.photos/400/600?random=3' },
    { id: 4, title: 'Рустични Крафт', category: 'Винтиџ', imageUrl: 'https://picsum.photos/400/550?random=4' },
    { id: 5, title: 'Плишани Додир', category: 'Премијум', imageUrl: 'https://picsum.photos/400/600?random=5' },
    { id: 6, title: 'Акварел Снови', category: 'Уметнички', imageUrl: 'https://picsum.photos/400/500?random=6' },
    { id: 7, title: 'Висока Штампа', category: 'Класично', imageUrl: 'https://picsum.photos/400/600?random=7' },
    { id: 8, title: 'Ботаничка Башта', category: 'Природа', imageUrl: 'https://picsum.photos/400/550?random=8' },
  ],
  testimonials: [
    { id: 1, text: "Позивнице су поставиле савршен тон за наш велики дан. Апсолутно запањујућа израда!", author: "Емилија & Марко", weddingDate: "Сеп 2023" },
    { id: 2, text: "Рад са овим тимом био је као сан. Савршено су разумели нашу визију.", author: "Јелена М.", weddingDate: "Јул 2023" },
    { id: 3, text: "Ручно рађено савршенство. Гости нису престајали да причају о воштаним печатима.", author: "Софија & Лука", weddingDate: "Дец 2023" },
    { id: 4, text: "Професионални, тачни и уметнички надарени. Топла препорука.", author: "Давид Б.", weddingDate: "Окт 2023" },
    { id: 5, text: "Желели смо нешто уникатно и они су надмашили очекивања.", author: "Оливера & Никола", weddingDate: "Јан 2024" },
    { id: 6, text: "Квалитет папира и текстура штампе су били изванредни.", author: "Исидора К.", weddingDate: "Авг 2023" },
  ],
  assets: [
    // Papers
    { id: 'p1', type: 'paper', name: 'Памук (Прљаво Бело)', value: 'bg-[#fdfbf7]', price: 0.50, isActive: true, category: 'Стандард' },
    { id: 'p2', type: 'paper', name: 'Крафт (Рустично)', value: 'bg-[#d4c5a9]', price: 0.20, isActive: true, category: 'Стандард' },
    { id: 'p3', type: 'paper', name: 'Паус (Провидно)', value: 'bg-white/90 backdrop-blur-sm border border-white/40', price: 1.50, isActive: true, category: 'Луксузно' },
    { id: 'p4', type: 'paper', name: 'Сјајно Бело', value: 'bg-white', price: 0.00, isActive: true, category: 'Стандард' },
    { id: 'p5', type: 'paper', name: 'Поноћно Плаво', value: 'bg-[#0f172a] text-white', price: 1.00, isActive: false, category: 'Луксузно' },

    // Shapes
    { id: 's1', type: 'shape', name: 'Правоугаоник', value: 'rounded-none', price: 0.00, isActive: true },
    { id: 's2', type: 'shape', name: 'Заобљене Ивице', value: 'rounded-3xl', price: 0.20, isActive: true },
    { id: 's3', type: 'shape', name: 'Лук (Arch)', value: 'rounded-t-[500px] rounded-b-none', price: 0.75, isActive: true },
    { id: 's4', type: 'shape', name: 'Пилула', value: 'rounded-full', price: 1.00, isActive: true },

    // Fonts
    { id: 'f1', type: 'font', name: 'Сериф (Класично)', value: 'font-serif', price: 0.00, isActive: true },
    { id: 'f2', type: 'font', name: 'Санс (Модерно)', value: 'font-sans', price: 0.00, isActive: true },
    { id: 'f3', type: 'font', name: 'Скрипт (Курзив)', value: 'font-serif italic', price: 0.00, isActive: true },
  ],
  aiLogs: []
};

// Check local storage
const savedData = localStorage.getItem('kreativnaPozivnicaStore');
let store: StoreData = savedData ? JSON.parse(savedData) : { ...initialData };

// Migration for existing data without aiLogs
if (!store.aiLogs) {
  store.aiLogs = [];
}

const save = () => {
  localStorage.setItem('kreativnaPozivnicaStore', JSON.stringify(store));
};

export const storeService = {
  getStore: () => store,
  
  getAssets: (type?: string) => {
    if (type) return store.assets.filter(a => a.type === type);
    return store.assets;
  },

  getActiveAssets: (type: string) => {
    return store.assets.filter(a => a.type === type && a.isActive);
  },

  addAsset: (asset: Asset) => {
    store.assets.push(asset);
    save();
  },

  updateAsset: (id: string, updates: Partial<Asset>) => {
    store.assets = store.assets.map(a => a.id === id ? { ...a, ...updates } : a);
    save();
  },

  deleteAsset: (id: string) => {
    store.assets = store.assets.filter(a => a.id !== id);
    save();
  },

  checkDiscount: (code: string): number => {
    const discount = store.discounts.find(d => d.code === code && d.isActive);
    return discount ? discount.discountPercent : 0;
  },

  addDiscount: (discount: DiscountCode) => {
    store.discounts.push(discount);
    save();
  },

  deleteDiscount: (code: string) => {
    store.discounts = store.discounts.filter(d => d.code !== code);
    save();
  },

  getProcessPage: () => store.processPage,

  updateProcessPage: (config: ProcessPageConfig) => {
    store.processPage = config;
    save();
  },

  // Branding & Hero
  updateBranding: (config: BrandingConfig) => {
    store.branding = config;
    save();
  },

  updateHero: (config: HeroConfig) => {
    store.hero = config;
    save();
  },

  // Portfolio
  addPortfolioItem: (item: Invitation) => {
    store.portfolio.unshift(item);
    save();
  },

  deletePortfolioItem: (id: number) => {
    store.portfolio = store.portfolio.filter(i => i.id !== id);
    save();
  },

  // Testimonials
  addTestimonial: (item: Testimonial) => {
    store.testimonials.unshift(item);
    save();
  },

  deleteTestimonial: (id: number) => {
    store.testimonials = store.testimonials.filter(t => t.id !== id);
    save();
  },

  // Promotions
  getPromotions: () => store.promotions || [],
  
  addPromotion: (item: Promotion) => {
    if (!store.promotions) store.promotions = [];
    store.promotions.unshift(item);
    save();
  },

  deletePromotion: (id: number) => {
    if (!store.promotions) return;
    store.promotions = store.promotions.filter(p => p.id !== id);
    save();
  },

  // AI Logs
  addAILog: (log: AIRequestLog) => {
    if (!store.aiLogs) store.aiLogs = [];
    store.aiLogs.unshift(log);
    save();
  },

  getAILogs: () => store.aiLogs || []
};
