import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { pickLocale } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';

export function BlogPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, articles } = useAgency();
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  if (slug) {
    const article = articles.find((a) => a.slug === slug || a.id === slug);
    if (!article) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
          <h1 className="text-2xl font-bold text-white">
            {isAr ? 'المقال غير موجود' : 'Article Not Found'}
          </h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold"
          >
            <span>{isAr ? 'العودة إلى المدونة' : 'Back to Blog'}</span>
          </Link>
        </div>
      );
    }

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
          <Link to="/" className="hover:text-white">
            {isAr ? 'الرئيسية' : 'Home'}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog" className="hover:text-white">
            {isAr ? 'المدونة' : 'Blog'}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#E5A93C] truncate">{pickLocale(article.title, locale)}</span>
        </nav>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-[#E5A93C] font-semibold">
              {pickLocale(article.category, locale)}
            </span>
            <span aria-hidden="true">·</span>
            <time className="tabular-nums">{article.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readTimeMinutes} {isAr ? 'دقائق قراءة' : 'min read'}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {pickLocale(article.title, locale)}
          </h1>
        </header>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#11131B]">
          <SafeImage
            src={article.coverImage}
            alt={pickLocale(article.title, locale)}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 sm:p-10 space-y-5 text-base text-slate-200 leading-loose whitespace-pre-line">
          {pickLocale(article.content, locale)}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
          <Link
            to="/blog"
            className="text-sm font-semibold text-slate-300 hover:text-white"
          >
            {isAr ? 'العودة لجميع المقالات' : 'Back to All Articles'}
          </Link>
          <Link
            to="/request-service"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold"
          >
            <span>{isAr ? 'احصل على استشارة لمشروعك' : 'Request Consultation'}</span>
            <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#E5A93C] mb-2">
          {isAr ? 'المعرفة والاستراتيجية' : 'Insights & Strategy'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
          {isAr ? 'المدونة والمقالات' : 'Blog & Articles'}
        </h1>
        <p className="mt-3 text-base text-slate-300">
          {isAr
            ? 'مقالات تطبيقية في التسويق الرقمي، هندسة المواقع والمتاجر، وتوظيف الذكاء الاصطناعي في نمو الأعمال.'
            : 'Practical guides on digital marketing, conversion web architecture, and applied AI for businesses.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <article
            key={article.id}
            className="bg-[#11131B] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#E5A93C]/40 transition-colors"
          >
            <Link to={`/blog/${article.slug}`} className="block aspect-[16/10] bg-[#0B0D13] overflow-hidden">
              <SafeImage
                src={article.coverImage}
                alt={pickLocale(article.title, locale)}
                className="w-full h-full object-cover"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span className="text-[#E5A93C] font-semibold">
                    {pickLocale(article.category, locale)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {article.readTimeMinutes} {isAr ? 'د' : 'min'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white leading-snug">
                  <Link to={`/blog/${article.slug}`} className="hover:text-[#E5A93C] transition-colors">
                    {pickLocale(article.title, locale)}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {pickLocale(article.excerpt, locale)}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/10">
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#f0bc5e]"
                >
                  <span>{isAr ? 'قراءة المقال' : 'Read Article'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
