import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { PORTFOLIO_CATEGORY_LABELS } from '../data/seedData';
import { filterPortfolioProjects, pickLocale } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';
import type { PortfolioCategoryId } from '../types/agency';

export function PortfolioPage() {
  const { locale, portfolio } = useAgency();
  const [category, setCategory] = useState<PortfolioCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const filtered = filterPortfolioProjects(portfolio, category, query);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#E5A93C] mb-2">
            {isAr ? 'معرض الأعمال · AI FUTURE MARKETING' : 'Agency Portfolio'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {isAr ? 'أعمالنا ومشاريعنا' : 'Selected Works & Case Studies'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {isAr
              ? 'استعرض المشاريع حسب التصنيف. المشاريع الافتراضية الحالية نماذج تجريبية واضحة قابلة للتعديل والاستبدال من لوحة التحكم.'
              : 'Filter projects by discipline. Default entries are clearly labeled sample showcases customizable via the Admin Dashboard.'}
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="portfolio-search" className="sr-only">
            {isAr ? 'بحث في الأعمال' : 'Search portfolio'}
          </label>
          <Search
            className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
              isAr ? 'right-3.5' : 'left-3.5'
            }`}
            aria-hidden="true"
          />
          <input
            id="portfolio-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث باسم المشروع أو الخدمة...' : 'Search project or service...'}
            className={`w-full bg-[#11131B] border border-white/15 rounded-xl py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C] ${
              isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
            }`}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={isAr ? 'تصنيفات المعرض' : 'Portfolio Categories'}>
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            category === 'all'
              ? 'bg-[#E5A93C] text-[#090A0F]'
              : 'bg-[#141720] text-slate-300 border border-white/10 hover:text-white'
          }`}
        >
          {isAr ? 'جميع التصنيفات' : 'All Categories'}
        </button>
        {(Object.keys(PORTFOLIO_CATEGORY_LABELS) as PortfolioCategoryId[]).map((catKey) => (
          <button
            key={catKey}
            type="button"
            onClick={() => setCategory(catKey)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === catKey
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

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-12 text-center space-y-3">
          <p className="text-slate-300 text-sm">
            {isAr
              ? 'لا توجد مشاريع مطابقة لخيارات البحث الحالية.'
              : 'No projects matched your current filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
          >
            {isAr ? 'إعادة ضبط الفلتر' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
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
              <div className="p-6 flex-1 flex flex-col justify-between">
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
                  <h2 className="text-lg font-bold text-white">
                    <Link to={`/portfolio/${project.slug}`} className="hover:text-[#E5A93C] transition-colors">
                      {pickLocale(project.title, locale)}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-400">
                    {pickLocale(project.clientName, locale)}
                  </p>
                  <p className="mt-3 text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {pickLocale(project.shortDescription, locale)}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="font-semibold text-[#E5A93C] hover:text-[#f0bc5e] inline-flex items-center gap-1"
                  >
                    <span>{isAr ? 'التفاصيل ومعرض الصور' : 'Project Details'}</span>
                    <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  {project.isSampleShowcase && (
                    <span className="text-slate-500">{isAr ? 'نموذج تجريبي' : 'Sample'}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
