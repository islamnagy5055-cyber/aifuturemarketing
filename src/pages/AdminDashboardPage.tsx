import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  FileText,
  Inbox,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import type {
  AgencyService,
  BlogArticle,
  ContactMessage,
  ContactSettings,
  DashboardStats,
  FaqItem,
  PortfolioProject,
  ServiceOrder,
  SiteContent,
  TestimonialItem,
} from '../types/agency';
import { AdminAuthGate } from '../components/admin/AdminAuthGate';
import { AdminOrdersTab } from '../components/admin/AdminOrdersTab';
import { AdminCatalogTab } from '../components/admin/AdminCatalogTab';
import { AdminContentTab } from '../components/admin/AdminContentTab';

interface AdminOverviewResponse {
  stats: DashboardStats;
  orders: ServiceOrder[];
  messages: ContactMessage[];
  services: AgencyService[];
  portfolio: PortfolioProject[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  articles: BlogArticle[];
  contactSettings: ContactSettings;
  siteContent: SiteContent;
}

type AdminSection = 'overview' | 'orders' | 'catalog' | 'content';

export function AdminDashboardPage() {
  const { locale, adminToken, setAdminToken, logoutAdmin, refreshPublicData } = useAgency();
  const isAr = locale === 'ar';

  const [section, setSection] = useState<AdminSection>('overview');
  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    if (!adminToken) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        logoutAdmin();
        return;
      }
      if (!res.ok) throw new Error('Failed to load overview');
      const json = (await res.json()) as AdminOverviewResponse;
      setData(json);
    } catch {
      setError(isAr ? 'تعذر تحميل بيانات لوحة التحكم.' : 'Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [adminToken, isAr, logoutAdmin]);

  useEffect(() => {
    if (adminToken) {
      void loadOverview();
    }
  }, [adminToken, loadOverview]);

  const handleRefreshAll = async () => {
    await Promise.all([loadOverview(), refreshPublicData()]);
  };

  if (!adminToken) {
    return <AdminAuthGate onAuthenticated={(tok) => setAdminToken(tok)} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold text-[#E5A93C]">
            AI FUTURE MARKETING · {isAr ? 'الإدارة' : 'Admin'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {isAr ? 'لوحة التحكم الإدارية' : 'Admin Control Center'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleRefreshAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:border-white/35 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث' : 'Refresh'}</span>
          </button>
          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-semibold text-red-300 hover:bg-red-500/20 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{isAr ? 'تسجيل خروج' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist">
        {[
          { id: 'overview' as const, icon: BarChart3, ar: 'الإحصائيات العامة', en: 'Analytics' },
          { id: 'orders' as const, icon: Inbox, ar: 'الطلبات والرسائل', en: 'Orders & Inbox' },
          { id: 'catalog' as const, icon: Briefcase, ar: 'الخدمات والأعمال', en: 'Services & Portfolio' },
          { id: 'content' as const, icon: FileText, ar: 'المحتوى والتواصل', en: 'Content & Settings' },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSection(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#E5A93C] text-[#090A0F]'
                  : 'bg-[#11131B] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? tab.ar : tab.en}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
          {error}
        </div>
      )}

      {!data ? (
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-10 text-center text-sm text-slate-400">
          {isAr ? 'جاري تحميل البيانات...' : 'Loading dashboard...'}
        </div>
      ) : (
        <>
          {section === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#11131B] border border-white/10 rounded-2xl p-5">
                  <div className="text-xs text-slate-400">{isAr ? 'إجمالي الزيارات' : 'Total Visits'}</div>
                  <div className="mt-2 text-3xl font-mono font-bold tabular-nums text-white">
                    {data.stats.totalVisits}
                  </div>
                </div>
                <div className="bg-[#11131B] border border-white/10 rounded-2xl p-5">
                  <div className="text-xs text-slate-400">{isAr ? 'طلبات الخدمات' : 'Total Orders'}</div>
                  <div className="mt-2 text-3xl font-mono font-bold tabular-nums text-white">
                    {data.stats.totalOrders}
                  </div>
                </div>
                <div className="bg-[#11131B] border border-white/10 rounded-2xl p-5">
                  <div className="text-xs text-slate-400">{isAr ? 'الطلبات الجديدة' : 'New Orders'}</div>
                  <div className="mt-2 text-3xl font-mono font-bold tabular-nums text-[#E5A93C]">
                    {data.stats.newOrders}
                  </div>
                </div>
                <div className="bg-[#11131B] border border-white/10 rounded-2xl p-5">
                  <div className="text-xs text-slate-400">{isAr ? 'معدل التحويل' : 'Conversion Rate'}</div>
                  <div className="mt-2 text-3xl font-mono font-bold tabular-nums text-emerald-400">
                    {data.stats.conversionRate}%
                  </div>
                </div>
              </div>

              <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-white">
                  {isAr ? 'أكثر الخدمات طلباً' : 'Top Requested Services'}
                </h2>
                {data.stats.topServices.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    {isAr
                      ? 'سيظهر ترتيب أكثر الخدمات طلباً تلقائياً بمجرد استلام طلبات عملاء.'
                      : 'Service breakdown will appear once client service orders are submitted.'}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {data.stats.topServices.map((item) => (
                      <div
                        key={item.serviceTitle}
                        className="flex items-center justify-between py-2.5 border-b border-white/10 text-sm"
                      >
                        <span className="text-slate-200 font-medium">{item.serviceTitle}</span>
                        <span className="font-mono font-bold tabular-nums text-[#E5A93C]">
                          {item.count} {isAr ? 'طلب' : 'orders'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {section === 'orders' && (
            <AdminOrdersTab
              locale={locale}
              orders={data.orders}
              messages={data.messages}
              token={adminToken}
              onRefresh={handleRefreshAll}
            />
          )}

          {section === 'catalog' && (
            <AdminCatalogTab
              locale={locale}
              services={data.services}
              portfolio={data.portfolio}
              token={adminToken}
              onRefresh={handleRefreshAll}
            />
          )}

          {section === 'content' && (
            <AdminContentTab
              locale={locale}
              siteContent={data.siteContent}
              contactSettings={data.contactSettings}
              faqs={data.faqs}
              testimonials={data.testimonials}
              articles={data.articles}
              token={adminToken}
              onRefresh={handleRefreshAll}
            />
          )}
        </>
      )}
    </div>
  );
}
