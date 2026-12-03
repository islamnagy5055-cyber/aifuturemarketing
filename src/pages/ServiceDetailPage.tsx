import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { SERVICE_CATEGORY_LABELS, WORKFLOW_STEPS } from '../data/seedData';
import { buildWhatsAppUrl, pickLocale } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, services, contactSettings } = useAgency();
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const service = services.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="text-2xl font-bold text-white">
          {isAr ? 'الخدمة غير موجودة' : 'Service Not Found'}
        </h1>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold"
        >
          <span>{isAr ? 'العودة إلى الخدمات' : 'Back to Services'}</span>
        </Link>
      </div>
    );
  }

  const items = isAr ? service.deliverables.ar : service.deliverables.en;
  const whatsappUrl = buildWhatsAppUrl(
    contactSettings.whatsapp,
    isAr
      ? `مرحباً، أرغب في الاستفسار عن خدمة: ${service.title.ar}`
      : `Hello, I would like to inquire about: ${service.title.en}`,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-white">
          {isAr ? 'الرئيسية' : 'Home'}
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/services" className="hover:text-white">
          {isAr ? 'خدماتنا' : 'Services'}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#E5A93C] font-semibold">{pickLocale(service.title, locale)}</span>
      </nav>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#E5A93C] mb-2">
            {isAr
              ? SERVICE_CATEGORY_LABELS[service.categoryId]?.ar
              : SERVICE_CATEGORY_LABELS[service.categoryId]?.en}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {pickLocale(service.title, locale)}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            {pickLocale(service.fullDescription, locale)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-300 border-y border-white/10 py-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#E5A93C]" aria-hidden="true" />
              <span>{pickLocale(service.timeline, locale)}</span>
            </div>
            <div>
              <span className="text-slate-400">{isAr ? 'التكلفة:' : 'Investment:'}</span>{' '}
              <span className="font-semibold text-white">{service.startingPrice}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`/request-service?service=${encodeURIComponent(service.id)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors"
            >
              <span>{isAr ? 'اطلب هذه الخدمة الآن' : 'Request This Service'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'استفسر عبر واتساب' : 'WhatsApp Inquiry'}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-[#11131B]">
            <SafeImage
              src={service.imageUrl}
              alt={pickLocale(service.title, locale)}
              className="w-full h-full object-cover"
              fallbackTitle={pickLocale(service.title, locale)}
            />
          </div>
        </div>
      </div>

      {/* Deliverables Grid */}
      <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          {isAr ? 'ما الذي تتضمنه الخدمة؟' : 'What Is Included'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 pt-4 border-t border-white/10">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="py-2 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How we execute */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">
          {isAr ? 'كيف ننفذ هذه الخدمة؟' : 'Execution Roadmap'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORKFLOW_STEPS.slice(0, 3).map((wf) => (
            <div key={wf.step} className="bg-[#11131B] border border-white/10 rounded-2xl p-6">
              <div className="font-mono font-bold text-[#E5A93C] mb-2">{wf.step}</div>
              <h3 className="text-base font-bold text-white">{isAr ? wf.arTitle : wf.enTitle}</h3>
              <p className="mt-2 text-sm text-slate-400">{isAr ? wf.arDesc : wf.enDesc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
