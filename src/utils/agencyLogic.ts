import type {
  DashboardStats,
  Locale,
  LocalizedText,
  OrderStatus,
  PortfolioCategoryId,
  PortfolioProject,
  ServiceOrder,
} from '../types/agency.ts';

export interface ServiceRequestInput {
  clientName: string;
  companyName: string;
  phone: string;
  email: string;
  serviceId: string;
  budget: string;
  details: string;
  honeypot?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,18}$/;

export function validateServiceRequest(
  input: ServiceRequestInput,
  locale: Locale = 'ar',
): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.honeypot = locale === 'ar' ? 'تم رفض الطلب غير الصالح.' : 'Invalid submission.';
  }

  if (!input.clientName || input.clientName.trim().length < 2) {
    errors.clientName =
      locale === 'ar' ? 'يرجى إدخال اسم العميل (حرفان على الأقل).' : 'Please enter your name (min 2 chars).';
  }

  if (!input.phone || !PHONE_RE.test(input.phone.trim())) {
    errors.phone =
      locale === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.';
  }

  if (!input.email || !EMAIL_RE.test(input.email.trim())) {
    errors.email =
      locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
  }

  if (!input.serviceId || input.serviceId.trim().length === 0) {
    errors.serviceId =
      locale === 'ar' ? 'يرجى اختيار الخدمة المطلوبة.' : 'Please select a requested service.';
  }

  if (!input.budget || input.budget.trim().length === 0) {
    errors.budget =
      locale === 'ar' ? 'يرجى تحديد الميزانية المتوقعة.' : 'Please select an estimated budget.';
  }

  if (!input.details || input.details.trim().length < 10) {
    errors.details =
      locale === 'ar'
        ? 'يرجى كتابة تفاصيل المشروع (10 أحرف على الأقل).'
        : 'Please provide project details (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export function validateContactForm(
  input: ContactFormInput,
  locale: Locale = 'ar',
): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.honeypot = locale === 'ar' ? 'تم رفض الإرسال.' : 'Invalid submission.';
  }
  if (!input.name || input.name.trim().length < 2) {
    errors.name = locale === 'ar' ? 'يرجى إدخال الاسم.' : 'Please enter your name.';
  }
  if (!input.email || !EMAIL_RE.test(input.email.trim())) {
    errors.email = locale === 'ar' ? 'بريد إلكتروني غير صالح.' : 'Invalid email address.';
  }
  if (!input.phone || !PHONE_RE.test(input.phone.trim())) {
    errors.phone = locale === 'ar' ? 'رقم هاتف غير صالح.' : 'Invalid phone number.';
  }
  if (!input.message || input.message.trim().length < 8) {
    errors.message =
      locale === 'ar' ? 'يرجى كتابة رسالتك بوضوح.' : 'Please enter your message (min 8 chars).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return locale === 'en' ? text.en || text.ar : text.ar || text.en;
}

export function buildWhatsAppUrl(rawPhone: string, message: string): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  const safeDigits = digits.length > 0 ? digits : '201000000000';
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(message)}`;
}

export function sanitizeExternalUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return '';
}

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategoryId | 'all',
  query = '',
): PortfolioProject[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCat = category === 'all' || project.categoryId === category;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      project.title.ar,
      project.title.en,
      project.clientName.ar,
      project.clientName.en,
      project.serviceType.ar,
      project.serviceType.en,
      project.shortDescription.ar,
      project.shortDescription.en,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterOrdersByStatus(
  orders: ServiceOrder[],
  status: OrderStatus | 'all',
): ServiceOrder[] {
  if (status === 'all') return orders;
  return orders.filter((order) => order.status === status);
}

export function computeDashboardStats(
  totalVisits: number,
  orders: ServiceOrder[],
): DashboardStats {
  const totalOrders = orders.length;
  const newOrders = orders.filter((o) => o.status === 'new').length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const conversionRate =
    totalVisits > 0 ? Number(((totalOrders / totalVisits) * 100).toFixed(2)) : 0;

  const counts = new Map<string, number>();
  for (const order of orders) {
    const key = order.serviceTitle || order.serviceId;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  const topServices = Array.from(counts.entries())
    .map(([serviceTitle, count]) => ({ serviceTitle, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalVisits,
    totalOrders,
    newOrders,
    completedOrders,
    conversionRate,
    topServices,
  };
}

export function slugifyTitle(text: string): string {
  const ascii = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  if (ascii.length >= 3) return ascii;
  return `item-${Date.now().toString(36)}`;
}
