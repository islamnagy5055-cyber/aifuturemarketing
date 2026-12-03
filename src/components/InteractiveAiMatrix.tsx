import { useState } from 'react';
import { ArrowUpRight, Bot, Cpu, Globe, Layers, Megaphone, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAgency } from '../context/AgencyContext';
import type { ServiceCategoryId } from '../types/agency';

interface InteractiveNode {
  id: ServiceCategoryId;
  slug: string;
  icon: typeof Megaphone;
  labelAr: string;
  labelEn: string;
  inputAr: string;
  inputEn: string;
  processAr: string;
  processEn: string;
  outputAr: string;
  outputEn: string;
}

const INTERACTIVE_NODES: InteractiveNode[] = [
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    icon: Megaphone,
    labelAr: 'الحملات الممولة',
    labelEn: 'Paid Acquisition',
    inputAr: 'أهداف المبيعات وشرائح الجمهور',
    inputEn: 'Sales targets & buyer segments',
    processAr: 'توجيه Meta & Google Ads بتحليل الأداء',
    processEn: 'AI-assisted Meta & Google Ads optimization',
    outputAr: 'تدفق مستمر للعملاء المحتملين المؤهلين',
    outputEn: 'Predictable qualified lead pipeline',
  },
  {
    id: 'design-creative',
    slug: 'design-creative',
    icon: PenTool,
    labelAr: 'الهوية والتغليف',
    labelEn: 'Brand & Packaging',
    inputAr: 'تموضع العلامة وقيمتها السوقية',
    inputEn: 'Brand positioning & market edge',
    processAr: 'بناء نظام بصري وهوية وتغليف متكامل',
    processEn: 'Cohesive identity, catalog & packaging system',
    outputAr: 'انطباع احترافي يرفع ثقة وقرار الشراء',
    outputEn: 'Distinctive presence that accelerates trust',
  },
  {
    id: 'content-production',
    slug: 'content-production',
    icon: Layers,
    labelAr: 'المحتوى والفيديو',
    labelEn: 'Content & Video',
    inputAr: 'مزايا المنتج وسيناريو الإقناع',
    inputEn: 'Product differentiators & story angle',
    processAr: 'إنتاج UGC وفيديوهات وStoryboards ذكية',
    processEn: 'UGC ads, product reels & AI storyboards',
    outputAr: 'تفاعل أعلى وتكلفة نقرة أقل في الإعلانات',
    outputEn: 'Higher retention and lower ad fatigue',
  },
  {
    id: 'web-development',
    slug: 'web-development',
    icon: Globe,
    labelAr: 'المواقع والمتاجر',
    labelEn: 'Web & Commerce',
    inputAr: 'كتالوج الخدمات وتجربة المستخدم UI/UX',
    inputEn: 'Catalog structure & conversion UX',
    processAr: 'تطوير سريع متجاوب وربط API وواتساب',
    processEn: 'Fast full-stack platform with CRM & WhatsApp',
    outputAr: 'منصة قابلة للإدارة والتوسع والتحويل المباشر',
    outputEn: 'Scalable storefront with admin control',
  },
  {
    id: 'ai-solutions',
    slug: 'ai-solutions',
    icon: Bot,
    labelAr: 'حلول الذكاء الاصطناعي',
    labelEn: 'Applied AI',
    inputAr: 'الاستفسارات المتكررة وبيانات الحملات',
    inputEn: 'Customer inquiries & campaign data',
    processAr: 'مساعدات ذكية وأتمتة مسارات التسويق',
    processEn: 'Custom AI assistants & workflow automation',
    outputAr: 'استجابة فورية وكفاءة تشغيلية مضاعفة',
    outputEn: '24/7 lead response and sharper decisions',
  },
];

export function InteractiveAiMatrix() {
  const { locale } = useAgency();
  const [activeId, setActiveId] = useState<ServiceCategoryId>('ai-solutions');
  const active = INTERACTIVE_NODES.find((n) => n.id === activeId) || INTERACTIVE_NODES[0];
  const isAr = locale === 'ar';

  return (
    <div
      className="bg-[#11131B] border border-white/10 rounded-2xl p-6 lg:p-7"
      data-testid="interactive-ai-matrix"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/15 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C]">
            <Cpu className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              {isAr
                ? 'منظومة التسويق والذكاء الاصطناعي التفاعلية'
                : 'Interactive AI & Marketing Architecture'}
            </h2>
            <p className="text-xs text-slate-400">
              {isAr
                ? 'اختر مساراً لاستكشاف آلية العمل والنتائج المتوقعة'
                : 'Select a capability track to inspect the execution pipeline'}
            </p>
          </div>
        </div>
        <Link
          to={`/services/${active.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#f0bc5e] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isAr ? 'استعراض تفاصيل المسار' : 'Inspect Capability'}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Interactive Track Selector */}
      <div
        className="flex flex-wrap gap-2 mt-5"
        role="tablist"
        aria-label={isAr ? 'مسارات الحلول الرقمية' : 'Digital solution tracks'}
      >
        {INTERACTIVE_NODES.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(node.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#E5A93C] text-[#090A0F]'
                  : 'bg-[#181B26] text-slate-300 border border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? node.labelAr : node.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Stage Mechanism Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-white/10">
        <div>
          <div className="text-xs font-mono tabular-nums text-slate-400 mb-1.5">
            01 · {isAr ? 'المدخلات والاستراتيجية' : 'Input & Alignment'}
          </div>
          <p className="text-sm font-semibold text-slate-100 leading-relaxed">
            {isAr ? active.inputAr : active.inputEn}
          </p>
        </div>

        <div className="md:border-s md:border-white/10 md:ps-6">
          <div className="text-xs font-mono tabular-nums text-[#E5A93C] mb-1.5">
            02 · {isAr ? 'المعالجة والتنفيذ الذكي' : 'AI & Studio Execution'}
          </div>
          <p className="text-sm font-semibold text-slate-100 leading-relaxed">
            {isAr ? active.processAr : active.processEn}
          </p>
        </div>

        <div className="md:border-s md:border-white/10 md:ps-6">
          <div className="text-xs font-mono tabular-nums text-emerald-400 mb-1.5">
            03 · {isAr ? 'الأثر والنمو التجاري' : 'Commercial Outcome'}
          </div>
          <p className="text-sm font-semibold text-slate-100 leading-relaxed">
            {isAr ? active.outputAr : active.outputEn}
          </p>
        </div>
      </div>
    </div>
  );
}
