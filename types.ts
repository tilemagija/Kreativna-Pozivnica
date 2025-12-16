
export interface Invitation {
  id: number;
  imageUrl: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  weddingDate: string;
}

export interface Promotion {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  validUntil: string; // e.g., "31. децембар"
  isActive: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AIGenerateResponse {
  text: string;
  error?: string;
}

// --- Admin & Store Types ---

export type AssetType = 'paper' | 'shape' | 'font' | 'texture';

export interface Asset {
  id: string;
  type: AssetType;
  name: string;
  value: string; // CSS class, hex code, or URL
  previewUrl?: string; // For the UI thumbnails
  price: number; // Additional cost
  isActive: boolean; // Visible to customers?
  category?: string; // e.g., 'Luxury', 'Standard'
}

export interface DiscountCode {
  code: string;
  discountPercent: number;
  isActive: boolean;
}

export interface ProcessPageConfig {
  youtubeVideoId: string;
  title: string;
  description: string;
}

export interface BrandingConfig {
  logoUrl: string;
}

export interface HeroConfig {
  image1Url: string;
  image2Url: string;
}

export interface AIRequestLog {
  id: number;
  timestamp: string;
  inputs: {
    style: string;
    names: string;
    details: string;
  };
  output: string;
}

export interface StoreData {
  assets: Asset[];
  discounts: DiscountCode[];
  promotions: Promotion[];
  basePrice: number;
  processPage: ProcessPageConfig;
  branding: BrandingConfig;
  hero: HeroConfig;
  portfolio: Invitation[];
  testimonials: Testimonial[];
  aiLogs: AIRequestLog[];
}
