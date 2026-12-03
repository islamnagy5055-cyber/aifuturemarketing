import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { SERVICE_CATEGORY_LABELS } from '../data/seedData';
import { pickLocale } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';
import type { ServiceCategoryId } from '../types/agency';

export function ServicesPage() {
  const { locale, services } = useAgency();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>('all');
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const filtered =
    selectedCategory === 'all'
      ? services
      : services.filter((s) => s.categoryId === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#E5A93C] mb-2">
          {isAr ? 'خدمات AI FUTURE MARKETING' : 'Agency Services'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
          {isAr
            ? 'حلول تسويقية وإبداعية وتقنية متكاملة'
            : 'Integrated Marketing, Creative & Technology Services'}
        </h1>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">
          {isAr
            ? 'اختر القسم المناسب لنشاطك أو استكشف كافة الخدمات التي نقدمها لرفع المبيعات وبناء حضور رقمي قوي.'
            : 'Browse each capability pillar or filter by specialization to see detailed deliverables and request a custom proposal.'}
        </p>
      </div>

      {/* Category Filter */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={isAr ? 'أقسام الخدمات' : 'Service categories'}
      >
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#E5A93C] text-[#090A0F]'
              : 'bg-[#141720] text-slate-300 border border-white/10 hover:text-white'
          }`}
        >
          {isAr ? 'جميع الخدمات' : 'All Services'}
        </button>
        {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategoryId[]).map((catKey) => (
          <button
            key={catKey}
            type="button"
            onClick={() => setSelectedCategory(catKey)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === catKey
                ? 'bg-[#E5A93C] text-[#090A0F]'
                : 'bg-[#141720] text-slate-300 border border-white/10 hover:text-white'
            }`}
          >
            {isAr ? SERVICE_CATEGORY_LABELS[catKey].ar : SERVICE_CATEGORY_LABELS[catKey].en}
          </button>
        ))}
      </div>

      {/* Detailed Service Cards */}
      <div className="space-y-8">
        {filtered.map((service, idx) => {
          const items = isAr ? service.deliverables.ar : service.deliverables.en;
          return (
            <article
              key={service.id}
              className="bg-[#11131B] border border-white/10 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-[#0B0D13]">
                <SafeImage
                  src={service.imageUrl}
                  alt={pickLocale(service.title, locale)}
                  className="w-full h-full object-cover"
                  fallbackTitle={pickLocale(service.title, locale)}
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                    <span className="font-mono tabular-nums text-[#E5A93C]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isAr
                        ? SERVICE_CATEGORY_LABELS[service.categoryId]?.ar
                        : SERVICE_CATEGORY_LABELS[service.categoryId]?.en}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pickLocale(service.timeline, locale)}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    {pickLocale(service.title, locale)}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {pickLocale(service.fullDescription, locale)}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {items.map((deliv, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-200">
                        <Check className="w-4 h-4 text-[#E5A93C] mt-1 shrink-0" aria-hidden="true" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    {isAr ? 'التسعير:' : 'Pricing:'}{' '}
                    <span className="text-slate-200 font-semibold">{service.startingPrice}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="px-4 py-2.5 rounded-xl border border-white/15 text-sm font-semibold text-white hover:border-white/35 transition-colors whitespace-nowrap"
                    >
                      {isAr ? 'عرض الصفحة المستقلة' : 'Full Details'}
                    </Link>
                    <Link
                      to={`/request-service?service=${encodeURIComponent(service.id)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors whitespace-nowrap"
                    >
                      <span>{isAr ? 'اطلب هذه الخدمة' : 'Request Service'}</span>
                      <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
