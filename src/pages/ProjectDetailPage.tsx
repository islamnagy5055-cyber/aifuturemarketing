import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { PORTFOLIO_CATEGORY_LABELS } from '../data/seedData';
import { pickLocale, sanitizeExternalUrl } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, portfolio } = useAgency();
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const project = portfolio.find((p) => p.slug === slug || p.id === slug);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="text-2xl font-bold text-white">
          {isAr ? 'المشروع غير موجود' : 'Project Not Found'}
        </h1>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold"
        >
          <span>{isAr ? 'العودة إلى معرض الأعمال' : 'Back to Portfolio'}</span>
        </Link>
      </div>
    );
  }

  const gallery =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [project.coverImage];
  const currentHero = activeImage || project.coverImage || gallery[0];
  const safeLiveUrl = sanitizeExternalUrl(project.liveUrl);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
        <Link to="/" className="hover:text-white">
          {isAr ? 'الرئيسية' : 'Home'}
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/portfolio" className="hover:text-white">
          {isAr ? 'أعمالنا' : 'Portfolio'}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#E5A93C] font-semibold truncate">
          {pickLocale(project.title, locale)}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Gallery Showcase */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 bg-[#11131B]">
            <SafeImage
              src={currentHero}
              alt={pickLocale(project.title, locale)}
              className="w-full h-full object-cover"
              fallbackTitle={pickLocale(project.title, locale)}
            />
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border transition-colors cursor-pointer ${
                    currentHero === imgUrl
                      ? 'border-[#E5A93C]'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <SafeImage
                    src={imgUrl}
                    alt={`${pickLocale(project.title, locale)} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Project Metadata & Brief */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#E5A93C] mb-2">
              {isAr
                ? PORTFOLIO_CATEGORY_LABELS[project.categoryId]?.ar
                : PORTFOLIO_CATEGORY_LABELS[project.categoryId]?.en}
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              {pickLocale(project.title, locale)}
            </h1>
            {project.isSampleShowcase && (
              <p className="mt-2 text-xs text-amber-300/90">
                {isAr
                  ? 'ملاحظة: هذه بيانات عرض تجريبية يمكن استبدالها بمشروع حقيقي من لوحة التحكم.'
                  : 'Note: Sample showcase data that can be replaced with real client projects in the Admin Dashboard.'}
              </p>
            )}
          </div>

          <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <span className="text-slate-400">{isAr ? 'العميل / العلامة:' : 'Client:'}</span>
              <span className="text-white font-semibold text-end">
                {pickLocale(project.clientName, locale)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <span className="text-slate-400">{isAr ? 'نوع الخدمة:' : 'Service Type:'}</span>
              <span className="text-white font-semibold text-end">
                {pickLocale(project.serviceType, locale)}
              </span>
            </div>
            {safeLiveUrl && (
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400">{isAr ? 'رابط المشروع:' : 'Live URL:'}</span>
                <a
                  href={safeLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E5A93C] font-semibold hover:underline"
                >
                  <span>{isAr ? 'زيارة الموقع' : 'Visit Site'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              {isAr ? 'وصف المشروع' : 'Project Overview'}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {pickLocale(project.fullDescription, locale)}
            </p>
          </div>

          <div className="pt-4">
            <Link
              to="/request-service"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors"
            >
              <span>{isAr ? 'اطلب مشروعاً مشابهاً' : 'Request a Similar Project'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
