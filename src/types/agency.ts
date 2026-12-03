export type Locale = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedArray {
  ar: string[];
  en: string[];
}

export type ServiceCategoryId =
  | 'digital-marketing'
  | 'design-creative'
  | 'content-production'
  | 'web-development'
  | 'ai-solutions';

export interface AgencyService {
  id: string;
  slug: string;
  categoryId: ServiceCategoryId;
  order: number;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  deliverables: LocalizedArray;
  startingPrice: string;
  timeline: LocalizedText;
  imageUrl: string;
  featured: boolean;
}

export type PortfolioCategoryId =
  | 'ad-campaigns'
  | 'social-media-designs'
  | 'brand-identity'
  | 'web-design'
  | 'ecommerce'
  | 'product-packaging'
  | 'promo-videos';

export interface PortfolioProject {
  id: string;
  slug: string;
  categoryId: PortfolioCategoryId;
  clientName: LocalizedText;
  serviceType: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  coverImage: string;
  galleryImages: string[];
  liveUrl: string;
  isSampleShowcase: boolean;
  createdAt: string;
}

export type OrderStatus =
  | 'new'
  | 'contacting'
  | 'in_progress'
  | 'completed'
  | 'rejected';

export interface ServiceOrder {
  id: string;
  clientName: string;
  companyName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceTitle: string;
  budget: string;
  details: string;
  status: OrderStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  order: number;
}

export interface TestimonialItem {
  id: string;
  authorName: LocalizedText;
  role: LocalizedText;
  company: LocalizedText;
  quote: LocalizedText;
  rating: number;
  isSampleShowcase: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  category: LocalizedText;
  readTimeMinutes: number;
  publishedAt: string;
  coverImage: string;
}

export interface ContactSettings {
  phone: string;
  whatsapp: string;
  email: string;
  address: LocalizedText;
  mapLat: number;
  mapLng: number;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  workingHours: LocalizedText;
}

export interface SiteContent {
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroBadge: LocalizedText;
  heroBannerImage: string;
  aboutHeadline: LocalizedText;
  aboutStory: LocalizedText;
  aboutImage: string;
  aboutMission: LocalizedText;
  aboutVision: LocalizedText;
}

export interface AnalyticsData {
  totalVisits: number;
  pageViewsByPath: Record<string, number>;
}

export interface AgencyDatabase {
  services: AgencyService[];
  portfolio: PortfolioProject[];
  orders: ServiceOrder[];
  messages: ContactMessage[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  articles: BlogArticle[];
  contactSettings: ContactSettings;
  siteContent: SiteContent;
  analytics: AnalyticsData;
  adminAuth: {
    passwordHash: string | null;
    salt: string | null;
    adminEmail: string | null;
    claimedAt: string | null;
  };
}

export interface DashboardStats {
  totalVisits: number;
  totalOrders: number;
  newOrders: number;
  completedOrders: number;
  conversionRate: number;
  topServices: Array<{ serviceTitle: string; count: number }>;
}

export interface AdminAuthStatus {
  configured: boolean;
  source: 'env' | 'claimed' | 'unclaimed';
  adminEmail: string | null;
}
