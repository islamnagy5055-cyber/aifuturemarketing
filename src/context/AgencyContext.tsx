import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createInitialDatabase } from '../data/seedData';
import type {
  AgencyService,
  BlogArticle,
  ContactSettings,
  FaqItem,
  Locale,
  PortfolioProject,
  SiteContent,
  TestimonialItem,
} from '../types/agency';

interface PublicBootstrapData {
  services: AgencyService[];
  portfolio: PortfolioProject[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  articles: BlogArticle[];
  contactSettings: ContactSettings;
  siteContent: SiteContent;
}

interface AgencyContextValue extends PublicBootstrapData {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  loading: boolean;
  error: string | null;
  refreshPublicData: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  logoutAdmin: () => void;
}

const defaults = createInitialDatabase();

const AgencyContext = createContext<AgencyContextValue | null>(null);

export function AgencyProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('ar');
  const [data, setData] = useState<PublicBootstrapData>({
    services: defaults.services,
    portfolio: defaults.portfolio,
    faqs: defaults.faqs,
    testimonials: defaults.testimonials,
    articles: defaults.articles,
    contactSettings: defaults.contactSettings,
    siteContent: defaults.siteContent,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Keep Admin Bearer token strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
    document.documentElement.lang = loc;
    document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr';
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'ar' ? 'en' : 'ar');
  }, [locale, setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const refreshPublicData = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) {
        throw new Error('Failed to load agency data');
      }
      const json = (await res.json()) as PublicBootstrapData;
      setData(json);
    } catch (err) {
      console.error('Public bootstrap error:', err);
      setError('تعذر الاتصال بالخادم، يتم عرض المحتوى الافتراضي حالياً.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const logoutAdmin = useCallback(() => {
    setAdminToken(null);
  }, []);

  return (
    <AgencyContext.Provider
      value={{
        ...data,
        locale,
        setLocale,
        toggleLocale,
        loading,
        error,
        refreshPublicData,
        adminToken,
        setAdminToken,
        logoutAdmin,
      }}
    >
      {children}
    </AgencyContext.Provider>
  );
}

export function useAgency(): AgencyContextValue {
  const ctx = useContext(AgencyContext);
  if (!ctx) {
    throw new Error('useAgency must be used inside AgencyProvider');
  }
  return ctx;
}
