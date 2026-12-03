import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  MessageCircle,
  Shield,
  Star,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  PORTFOLIO_CATEGORY_LABELS,
  WHY_US_PILLARS,
  WORKFLOW_STEPS,
} from '../data/seedData';
import {
  buildWhatsAppUrl,
  filterPortfolioProjects,
  pickLocale,
} from '../utils/agencyLogic';
import { InteractiveAiMatrix } from '../components/InteractiveAiMatrix';
import { SafeImage } from '../components/SafeImage';
import type { PortfolioCategoryId } from '../types/agency';

export function HomePage() {
  const {
    locale,
    toggleLocale,
    services,
    portfolio,
    faqs,
    testimonials,
    contactSettings,
    siteContent,
  } = useAgency();

  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioCategoryId | 'all'>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const whatsappUrl = buildWhatsAppUrl(
    contactSettings.whatsapp,
    isAr
      ? 'مرحباً AI FUTURE MARKETING، أرغب في طلب استشارة مجانية لمشروعي.'
      : 'Hello AI FUTURE MARKETING, I would like to request a free consultation.',
  );

  const visibleProjects = filterPortfolioProjects(portfolio, portfolioFilter).slice(0, 6);

  return (
    <div className="space-y-24 pb-10">
      {/* Hero Section */}
      <section className="pt-8 lg:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Workspace / Language Utility Strip (below header contract) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <p className="text-xs sm:text-sm font-medium text-slate-400">
              {pickLocale(siteContent.heroBadge, locale)}
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#E5A93C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-[#E5A93C]" aria-hidden="true" />
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>
              <span className="text-slate-700" aria-hidden="true">
                ·
              </span>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#E5A93C] transition-colors whitespace-nowrap"
              >
                <Shield className="w-3.5 h-3.5 text-[#E5A93C]" aria-hidden="true" />
                <span>{isAr ? 'لوحة التحكم' : 'Admin Portal'}</span>
              </Link>
            </div>
          </div>

          {/* Balanced 2-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] font-bold text-white leading-[1.15] tracking-tight">
                {pickLocale(siteContent.heroTitle, locale)}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {pickLocale(siteContent.heroSubtitle, locale)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/request-service"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{isAr ? 'اطلب استشارة مجانية' : 'Request Free Consultation'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#141720] border border-white/15 text-slate-100 text-sm font-semibold hover:border-white/35 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{isAr ? 'اكتشف خدماتنا' : 'Explore Services'}</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{isAr ? 'تواصل معنا عبر واتساب' : 'Chat on WhatsApp'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-[#141720]">
                <SafeImage
                  src={siteContent.heroBannerImage}
                  alt={isAr ? 'استوديو AI FUTURE MARKETING للتسويق الرقمي' : 'AI FUTURE MARKETING Digital Studio'}
                  className="w-full h-full object-cover"
                  fallbackTitle="AI FUTURE MARKETING"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/80 via-[#090A0F]/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-4 text-xs text-slate-200">
                  <span className="font-semibold">
                    {isAr
                      ? 'استراتيجية · إبداع · برمجة · ذكاء اصطناعي'
                      : 'Strategy · Creative · Web Engineering · AI'}
                  </span>
                  <span className="font-mono tabular-nums text-[#E5A93C]">
                    AI FUTURE MARKETING
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive AI & Digital Marketing Scene */}
          <div className="mt-10">
            <InteractiveAiMatrix />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#E5A93C] mb-2">
                {isAr ? 'منظومة الخدمات المتكاملة' : 'Core Agency Capabilities'}
              </p>
              <h2 id="services-heading" className="text-2xl sm:text-4xl font-bold text-white">
                {isAr
                  ? 'حلول متخصصة لكل مرحلة من مراحل نمو علامتك'
                  : 'Specialized Capabilities Across Every Growth Stage'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93C] hover:text-[#f0bc5e] whitespace-nowrap shrink-0"
            >
              <span>{isAr ? 'عرض جميع الخدمات والتفاصيل' : 'View All Services'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {services.map((service, idx) => {
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              const items = isAr ? service.deliverables.ar : service.deliverables.en;
              return (
                <article
                  key={service.id}
                  className={`${spanClass} bg-[#11131B] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#E5A93C]/40 transition-colors`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400 mb-3">
                      <span className="font-mono tabular-nums text-[#E5A93C]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{pickLocale(service.timeline, locale)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {pickLocale(service.title, locale)}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {pickLocale(service.shortDescription, locale)}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm text-slate-300">
                      {items.slice(0, idx < 2 ? 6 : 4).map((deliv, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#E5A93C] mt-0.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5A93C] hover:text-[#f0bc5e] whitespace-nowrap"
                    >
                      <span>{isAr ? 'تفاصيل الخدمة' : 'Service Details'}</span>
                      <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/request-service?service=${encodeURIComponent(service.id)}`}
                      className="text-xs font-semibold text-slate-300 hover:text-white whitespace-nowrap"
                    >
                      {isAr ? 'اطلب الخدمة' : 'Request'}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase Section */}
      <section aria-labelledby="portfolio-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#E5A93C] mb-2">
                {isAr ? 'معرض الأعمال والنماذج' : 'Selected Portfolio & Showcases'}
              </p>
              <h2 id="portfolio-heading" className="text-2xl sm:text-4xl font-bold text-white">
                {isAr ? 'أعمالنا ومشاريعنا الرقمية' : 'Our Creative & Technical Work'}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                {isAr
                  ? 'مشاريع ونماذج عرض تجريبية قابلة للتعديل والإضافة والحذف بالكامل من لوحة التحكم.'
                  : 'Customizable sample showcases that can be added, edited, or replaced directly from the Admin Dashboard.'}
              </p>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93C] hover:text-[#f0bc5e] whitespace-nowrap shrink-0"
            >
              <span>{isAr ? 'استعراض المعرض الكامل' : 'Full Portfolio'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            className="flex flex-wrap gap-2 mb-8"
            role="tablist"
            aria-label={isAr ? 'تصنيفات الأعمال' : 'Portfolio categories'}
          >
            <button
              type="button"
              onClick={() => setPortfolioFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                portfolioFilter === 'all'
                  ? 'bg-[#E5A93C] text-[#090A0F]'
                  : 'bg-[#141720] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {isAr ? 'الكل' : 'All'}
            </button>
            {(Object.keys(PORTFOLIO_CATEGORY_LABELS) as PortfolioCategoryId[]).map((catKey) => (
              <button
                key={catKey}
                type="button"
                onClick={() => setPortfolioFilter(catKey)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  portfolioFilter === catKey
                    ? 'bg-[#E5A93C] text-[#090A0F]'
                    : 'bg-[#141720] text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                {isAr
                  ? PORTFOLIO_CATEGORY_LABELS[catKey].ar
                  : PORTFOLIO_CATEGORY_LABELS[catKey].en}
              </button>
            ))}
          </div>

          {visibleProjects.length === 0 ? (
            <div className="bg-[#11131B] border border-white/10 rounded-2xl p-10 text-center">
              <p className="text-slate-300 text-sm">
                {isAr
                  ? 'لا توجد مشاريع مضافة في هذا التصنيف حالياً. يمكنك إضافتها من لوحة التحكم.'
                  : 'No projects in this category yet. Add new projects via the Admin Dashboard.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#11131B] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#E5A93C]/40 transition-colors"
                >
                  <Link to={`/portfolio/${project.slug}`} className="block aspect-[4/3] bg-[#0B0D13] overflow-hidden">
                    <SafeImage
                      src={project.coverImage}
                      alt={pickLocale(project.title, locale)}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      fallbackTitle={pickLocale(project.title, locale)}
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                        <span className="text-[#E5A93C] font-semibold">
                          {isAr
                            ? PORTFOLIO_CATEGORY_LABELS[project.categoryId]?.ar
                            : PORTFOLIO_CATEGORY_LABELS[project.categoryId]?.en}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{pickLocale(project.serviceType, locale)}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="hover:text-[#E5A93C] transition-colors"
                        >
                          {pickLocale(project.title, locale)}
                        </Link>
                      </h3>
                      <p className="mt-2 text-xs text-slate-400">
                        {pickLocale(project.clientName, locale)}
                      </p>
                      <p className="mt-2.5 text-sm text-slate-300 line-clamp-2 leading-relaxed">
                        {pickLocale(project.shortDescription, locale)}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="font-semibold text-[#E5A93C] hover:text-[#f0bc5e] inline-flex items-center gap-1"
                      >
                        <span>{isAr ? 'استعراض المشروع' : 'View Project'}</span>
                        <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {project.isSampleShowcase && (
                        <span className="text-slate-500">
                          {isAr ? 'بيانات تجريبية' : 'Sample Data'}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why AI FUTURE MARKETING */}
      <section aria-labelledby="why-us-heading" className="bg-[#0D0F16] border-y border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#E5A93C] mb-2">
              {isAr ? 'لماذا يختارنا رواد الأعمال؟' : 'Why AI FUTURE MARKETING'}
            </p>
            <h2 id="why-us-heading" className="text-2xl sm:text-4xl font-bold text-white">
              {isAr ? 'لماذا AI FUTURE MARKETING؟' : 'Why Partner With AI FUTURE MARKETING?'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_US_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={`bg-[#11131B] border border-white/10 rounded-2xl p-6 ${
                  idx === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="text-xs font-mono tabular-nums text-[#E5A93C] mb-2">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-base font-bold text-white">
                  {isAr ? item.arTitle : item.enTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {isAr ? item.arDesc : item.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Step Workflow */}
      <section aria-labelledby="workflow-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#E5A93C] mb-2">
              {isAr ? 'منهجية التنفيذ' : 'Execution Methodology'}
            </p>
            <h2 id="workflow-heading" className="text-2xl sm:text-4xl font-bold text-white">
              {isAr ? 'خطوات العمل من الفكرة إلى النتائج' : 'How We Deliver Projects in 6 Steps'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="bg-[#11131B] border border-white/10 rounded-2xl p-6"
              >
                <div className="text-2xl font-mono font-bold tabular-nums text-[#E5A93C] mb-3">
                  {wf.step}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {isAr ? wf.arTitle : wf.enTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {isAr ? wf.arDesc : wf.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & FAQs */}
      <section aria-labelledby="social-proof-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Client Reviews (Editable from Admin) */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#E5A93C] mb-2">
              {isAr ? 'آراء العملاء' : 'Client Feedback'}
            </p>
            <h2 id="social-proof-heading" className="text-2xl font-bold text-white mb-6">
              {isAr ? 'انطباعات العملاء' : 'Testimonials'}
            </h2>
            <div className="space-y-4">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-[#11131B] border border-white/10 rounded-2xl p-6"
                >
                  <div className="flex items-center gap-1 text-[#E5A93C] mb-3" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    "{pickLocale(item.quote, locale)}"
                  </p>
                  <footer className="mt-4 pt-3 border-t border-white/10 text-xs text-slate-400">
                    <div className="font-bold text-white">
                      {pickLocale(item.authorName, locale)}
                    </div>
                    <div>
                      {pickLocale(item.role, locale)} · {pickLocale(item.company, locale)}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#E5A93C] mb-2">
              {isAr ? 'إجابات سريعة' : 'Common Questions'}
            </p>
            <h2 className="text-2xl font-bold text-white mb-6">
              {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-[#11131B] border border-white/10 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-start font-semibold text-sm sm:text-base text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span>{pickLocale(faq.question, locale)}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#E5A93C] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/5">
                        {pickLocale(faq.answer, locale)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Band */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#141720] border border-[#E5A93C]/30 rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {isAr
                  ? 'هل أنت مستعد لنقل علامتك التجارية إلى المرحلة التالية؟'
                  : 'Ready to Scale Your Brand With Precision?'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {isAr
                  ? 'أرسل تفاصيل مشروعك الآن واحصل على استشارة مخصصة وخطة عمل مبدئية تناسب أهدافك وميزانيتك.'
                  : 'Submit your project brief and receive a tailored consultation and strategic roadmap aligned with your budget.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/request-service"
                className="px-6 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors whitespace-nowrap"
              >
                {isAr ? 'اطلب خدمتك الآن' : 'Request Service Now'}
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl border border-white/15 text-white text-sm font-semibold hover:border-white/35 transition-colors whitespace-nowrap"
              >
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
