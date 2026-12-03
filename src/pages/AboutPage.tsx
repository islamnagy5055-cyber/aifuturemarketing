import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { WHY_US_PILLARS, WORKFLOW_STEPS } from '../data/seedData';
import { pickLocale } from '../utils/agencyLogic';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { locale, siteContent } = useAgency();
  const isAr = locale === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Header & Team Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#E5A93C] mb-2">
            {isAr ? 'من نحن · AI FUTURE MARKETING' : 'About AI FUTURE MARKETING'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {pickLocale(siteContent.aboutHeadline, locale)}
          </h1>
          <p className="mt-5 text-base text-slate-300 leading-relaxed">
            {pickLocale(siteContent.aboutStory, locale)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/request-service"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] transition-colors"
            >
              <span>{isAr ? 'ابدأ مشروعك معنا' : 'Start Your Project'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-white text-sm font-semibold hover:border-white/35 transition-colors"
            >
              <span>{isAr ? 'شاهد أعمالنا' : 'View Portfolio'}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-[#11131B]">
            <SafeImage
              src={siteContent.aboutImage}
              alt={isAr ? 'فريق AI FUTURE MARKETING' : 'AI FUTURE MARKETING Team'}
              className="w-full h-full object-cover"
              fallbackTitle="AI FUTURE MARKETING Team"
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-3">
            {isAr ? 'رسالتنا' : 'Our Mission'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {pickLocale(siteContent.aboutMission, locale)}
          </p>
        </div>
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-3">
            {isAr ? 'رؤيتنا' : 'Our Vision'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {pickLocale(siteContent.aboutVision, locale)}
          </p>
        </div>
      </div>

      {/* Core Pillars */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          {isAr ? 'ركائز التميز في عملنا' : 'What Sets Us Apart'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-[#11131B] border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 text-[#E5A93C] mb-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold text-white">
                  {isAr ? pillar.arTitle : pillar.enTitle}
                </h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {isAr ? pillar.arDesc : pillar.enDesc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow Overview */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          {isAr ? 'دورة تنفيذ المشاريع' : 'Our 6-Step Delivery Process'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WORKFLOW_STEPS.map((wf) => (
            <div key={wf.step} className="bg-[#11131B] border border-white/10 rounded-2xl p-6">
              <div className="text-lg font-mono font-bold tabular-nums text-[#E5A93C] mb-2">
                {wf.step}
              </div>
              <h3 className="text-base font-bold text-white">
                {isAr ? wf.arTitle : wf.enTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {isAr ? wf.arDesc : wf.enDesc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
