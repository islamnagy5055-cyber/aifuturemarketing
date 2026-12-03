import type { AgencyDatabase, PortfolioCategoryId, ServiceCategoryId } from '../types/agency.ts';

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategoryId, { ar: string; en: string }> = {
  'digital-marketing': { ar: 'التسويق الإلكتروني', en: 'Digital Marketing' },
  'design-creative': { ar: 'التصميم والإبداع', en: 'Design & Creative' },
  'content-production': { ar: 'صناعة المحتوى والإنتاج الإعلاني', en: 'Content & Ad Production' },
  'web-development': { ar: 'تصميم وتطوير المواقع الإلكترونية', en: 'Web Design & Development' },
  'ai-solutions': { ar: 'حلول الذكاء الاصطناعي', en: 'AI Solutions' },
};

export const PORTFOLIO_CATEGORY_LABELS: Record<PortfolioCategoryId, { ar: string; en: string }> = {
  'ad-campaigns': { ar: 'الحملات الإعلانية', en: 'Ad Campaigns' },
  'social-media-designs': { ar: 'تصميمات السوشيال ميديا', en: 'Social Media Designs' },
  'brand-identity': { ar: 'الهويات التجارية', en: 'Brand Identities' },
  'web-design': { ar: 'تصميم المواقع', en: 'Web Design' },
  'ecommerce': { ar: 'المتاجر الإلكترونية', en: 'E-Commerce Stores' },
  'product-packaging': { ar: 'تصميم المنتجات والتغليف', en: 'Product & Packaging' },
  'promo-videos': { ar: 'الفيديوهات الإعلانية', en: 'Promotional Videos' },
};

export const WHY_US_PILLARS = [
  {
    id: 'one-stop',
    arTitle: 'حلول متكاملة في مكان واحد',
    enTitle: 'All-in-One Integrated Solutions',
    arDesc: 'نجمع بين التخطيط التسويقي والهوية البصرية وتطوير المواقع وحلول الذكاء الاصطناعي تحت سقف فريق واحد متناغم.',
    enDesc: 'Marketing strategy, visual identity, web engineering, and AI automation delivered by one cohesive team.',
  },
  {
    id: 'creative-ideas',
    arTitle: 'أفكار إبداعية غير تقليدية',
    enTitle: 'Non-Traditional Creative Concepts',
    arDesc: 'نصيغ زوايا إعلانية ومفاهيم بصرية تخرج علامتك من التكرار وتضعها في صدارة انتباه جمهورك المستهدف.',
    enDesc: 'Campaign concepts and creative angles engineered to stand out from market noise and capture attention.',
  },
  {
    id: 'ai-tech',
    arTitle: 'دمج التكنولوجيا والذكاء الاصطناعي',
    enTitle: 'AI & Modern Tech Integration',
    arDesc: 'نوظف أدوات الذكاء الاصطناعي في تحليل السلوك الإعلاني وإنتاج المحتوى وأتمتة مسارات خدمة العملاء.',
    enDesc: 'Leveraging AI workflows for predictive ad analytics, scalable content production, and customer automation.',
  },
  {
    id: 'pro-design',
    arTitle: 'تصميمات احترافية',
    enTitle: 'Agency-Grade Visual Craft',
    arDesc: 'كل واجهة موقع وكل حملة إعلانية تُبنى بمعايير تصميم عالمية توازن بين الجاذبية البصرية وسهولة التحويل.',
    enDesc: 'Every interface and campaign asset is built with precision typography, balance, and conversion clarity.',
  },
  {
    id: 'goal-driven',
    arTitle: 'استراتيجيات مبنية على أهداف العملاء',
    enTitle: 'Goal-Aligned Strategies',
    arDesc: 'لا نبدأ بالتنفيذ قبل ربط كل قناة تسويقية بمؤشر أداء واضح ينعكس على المبيعات وجودة العملاء المحتملين.',
    enDesc: 'Every channel plan is anchored to measurable business KPIs, lead quality, and revenue objectives.',
  },
  {
    id: 'performance-tracking',
    arTitle: 'متابعة وتحليل الأداء',
    enTitle: 'Continuous Performance Tracking',
    arDesc: 'تقارير دقيقة وقراءة مستمرة لبيانات الحملات وسلوك الزوار لتحسين العائد وتقليل تكلفة الاستحواذ.',
    enDesc: 'Transparent campaign telemetry and ongoing iteration to lower acquisition costs and lift conversion rates.',
  },
  {
    id: 'scalable-solutions',
    arTitle: 'حلول قابلة للتطوير',
    enTitle: 'Built for Long-Term Scale',
    arDesc: 'بنية تقنية وتسويقية مرنة تنمو مع توسع منتجاتك وأسواقك دون الحاجة لإعادة البناء من الصفر.',
    enDesc: 'Modular websites, dashboards, and marketing funnels designed to scale smoothly as your brand expands.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    arTitle: 'فهم نشاط العميل واحتياجاته',
    enTitle: 'Discovery & Business Alignment',
    arDesc: 'جلسة تحليل متعمقة لنموذج العمل، المنتجات، الجمهور المستهدف، والتحديات التسويقية والتقنية الحالية.',
    enDesc: 'Deep-dive audit of your business model, offerings, target audience, and growth bottlenecks.',
  },
  {
    step: '02',
    arTitle: 'دراسة السوق والمنافسين',
    enTitle: 'Market & Competitor Intelligence',
    arDesc: 'تحليل تمركز المنافسين، الفرص غير المستغلة، والرسائل الإعلانية الأكثر تأثيراً في قطاعك.',
    enDesc: 'Benchmarking competitor positioning, channel gaps, and high-converting messaging angles.',
  },
  {
    step: '03',
    arTitle: 'وضع الاستراتيجية المناسبة',
    enTitle: 'Strategic Roadmap Design',
    arDesc: 'إعداد خطة تنفيذية واضحة تحدد القنوات، الميزانيات، الهوية البصرية، والجدول الزمني للإطلاق.',
    enDesc: 'Structuring the actionable blueprint covering channels, budgets, visual direction, and milestones.',
  },
  {
    step: '04',
    arTitle: 'تنفيذ التصميمات والحلول',
    enTitle: 'Creative & Technical Execution',
    arDesc: 'تصميم الهوية والمحتوى الإعلاني وبرمجة الموقع أو المتجر الإلكتروني وربط أنظمة الذكاء الاصطناعي.',
    enDesc: 'Crafting brand visuals, ad creatives, full-stack web platforms, and AI-enabled customer workflows.',
  },
  {
    step: '05',
    arTitle: 'الإطلاق والتشغيل',
    enTitle: 'Launch & Campaign Activation',
    arDesc: 'اختبار الجودة والأداء قبل الإطلاق الفعلي ثم تشغيل الحملات الإعلانية وأنظمة التتبع والتحويل.',
    enDesc: 'Rigorous QA and speed checks before going live with tracked ad campaigns and lead capture funnels.',
  },
  {
    step: '06',
    arTitle: 'متابعة الأداء والتطوير المستمر',
    enTitle: 'Optimization & Continuous Growth',
    arDesc: 'مراقبة النتائج يومياً، إجراء اختبارات A/B، وتطوير الصفحات والحملات لتحقيق نمو مستدام.',
    enDesc: 'Ongoing telemetry monitoring, A/B experimentation, and funnel refinement for compounding returns.',
  },
];

export function createInitialDatabase(): AgencyDatabase {
  const now = new Date().toISOString();
  return {
    services: [
      {
        id: 'srv-digital-marketing',
        slug: 'digital-marketing',
        categoryId: 'digital-marketing',
        order: 1,
        title: {
          ar: 'التسويق الإلكتروني وإدارة الحملات',
          en: 'Digital Marketing & Paid Media',
        },
        shortDescription: {
          ar: 'إدارة شاملة لحسابات التواصل الاجتماعي والحملات الإعلانية الممولة على Meta وGoogle Ads لزيادة المبيعات والانتشار.',
          en: 'End-to-end social media management and high-ROAS Meta & Google Ads campaigns engineered for measurable growth.',
        },
        fullDescription: {
          ar: 'نبني منظومة تسويق رقمي متكاملة تبدأ بدراسة شرائح الجمهور وتنتهي بتحسين تكلفة الاستحواذ ورفع معدل التحويل. ندير صفحات Facebook وInstagram باحترافية، ونصمم استراتيجيات نشر وتفاعل، مع تشغيل حملات إعلانية ممولة دقيقة الاستهداف عبر Meta Ads وGoogle Ads ومراقبة الأداء لحظياً.',
          en: 'We architect complete digital acquisition pipelines—from audience segmentation and editorial calendars for Facebook and Instagram to precision-targeted Meta Ads and Google Ads campaigns optimized daily for reach, engagement, and sales.',
        },
        deliverables: {
          ar: [
            'إدارة صفحات Facebook وInstagram',
            'إدارة حسابات السوشيال ميديا',
            'إعداد الخطط والاستراتيجيات التسويقية',
            'إدارة الحملات الإعلانية الممولة',
            'إعلانات Meta Ads',
            'إعلانات Google Ads',
            'استهداف الجمهور وتحليل النتائج',
            'زيادة الوصول والتفاعل والمبيعات',
          ],
          en: [
            'Facebook & Instagram Page Management',
            'Full Social Media Account Operations',
            'Marketing Plans & Growth Strategies',
            'Paid Advertising Campaign Management',
            'Meta Ads Optimization',
            'Google Ads Search & Display',
            'Audience Targeting & Performance Analytics',
            'Reach, Engagement & Sales Growth',
          ],
        },
        startingPrice: 'تُحدد حسب نطاق الحملة',
        timeline: { ar: 'باقات شهرية مرنة', en: 'Flexible Monthly Retainers' },
        imageUrl: '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        featured: true,
      },
      {
        id: 'srv-design-creative',
        slug: 'design-creative',
        categoryId: 'design-creative',
        order: 2,
        title: {
          ar: 'التصميم والإبداع والهوية البصرية',
          en: 'Design, Branding & Packaging',
        },
        shortDescription: {
          ar: 'بناء الهويات التجارية والشعارات وتصميمات السوشيال ميديا والكتالوجات وتغليف المنتجات بمعايير عالمية.',
          en: 'Distinctive brand identities, logo systems, social creatives, corporate catalogs, and tactile product packaging.',
        },
        fullDescription: {
          ar: 'الهوية البصرية القوية هي الفارق الأول في قرار الشراء. يصمم فريقنا الإبداعي شعارات وهويات تجارية متكاملة، إلى جانب بوستات السوشيال ميديا والحملات الإعلانية والكتالوجات التعريفية وتصميم العبوات والتغليف والمطبوعات التجارية بتناسق بصري يرسخ علامتك في ذهن العميل.',
          en: 'Your visual identity shapes trust before a single word is read. Our creative studio crafts memorable logos, comprehensive brand guidelines, high-impact social media and ad visuals, corporate profiles, packaging structures, and print collateral.',
        },
        deliverables: {
          ar: [
            'تصميم بوستات السوشيال ميديا',
            'تصميم الحملات الإعلانية',
            'تصميم الهوية التجارية Brand Identity',
            'تصميم الشعارات Logo Design',
            'تصميم الكتالوجات والبروفايلات',
            'تصميم العبوات والتغليف Packaging Design',
            'تصميم المطبوعات والإعلانات التجارية',
          ],
          en: [
            'Social Media Post Design',
            'Advertising Campaign Visuals',
            'Complete Brand Identity Systems',
            'Logo Design & Typography',
            'Corporate Catalogs & Company Profiles',
            'Product & Packaging Design',
            'Commercial Print & Billboard Art',
          ],
        },
        startingPrice: 'باقات مخصصة حسب المشروع',
        timeline: { ar: '7 إلى 21 يوم عمل', en: '7–21 Business Days' },
        imageUrl: '/src/assets/images/portfolio_brand_identity_1796258885135.jpg',
        featured: true,
      },
      {
        id: 'srv-content-production',
        slug: 'content-production',
        categoryId: 'content-production',
        order: 3,
        title: {
          ar: 'صناعة المحتوى والإنتاج الإعلاني',
          en: 'Content Creation & Ad Production',
        },
        shortDescription: {
          ar: 'كتابة إعلانية مقنعة وإنتاج فيديوهات المنتجات وإعلانات UGC وتطوير Storyboards مدعومة بأدوات الذكاء الاصطناعي.',
          en: 'Persuasive copywriting, product video production, UGC ads, storyboards, and AI-accelerated creative output.',
        },
        fullDescription: {
          ar: 'نصنع محتوى يتحدث بلغة عميلك ويدفعه لاتخاذ القرار. من صياغة النصوص التسويقية والسيناريوهات الإعلانية وخطط الأفكار، وصولاً إلى إنتاج فيديوهات المنتجات وإعلانات UGC ورسم الـ Storyboards وتوليد المشاهد البصرية المتقدمة بأدوات الذكاء الاصطناعي.',
          en: 'We craft conversion-focused narratives tailored to your buyers—covering marketing copywriting, ad scripting, campaign ideation, product video production, authentic UGC ads, detailed storyboards, and AI-assisted production pipelines.',
        },
        deliverables: {
          ar: [
            'كتابة المحتوى التسويقي',
            'كتابة الإعلانات الاحترافية',
            'صناعة أفكار الحملات',
            'إنتاج الفيديوهات الإعلانية',
            'فيديوهات المنتجات',
            'إعلانات UGC',
            'Storyboards',
            'إنتاج المحتوى باستخدام أدوات الذكاء الاصطناعي',
          ],
          en: [
            'Marketing & Editorial Copywriting',
            'High-Converting Ad Copy',
            'Campaign Concept Ideation',
            'Commercial Video Production',
            'Product Showcase Videos',
            'UGC-Style Performance Ads',
            'Visual Storyboards',
            'AI-Assisted Content Production',
          ],
        },
        startingPrice: 'باقات إنتاج مرنة',
        timeline: { ar: '5 إلى 14 يوم عمل', en: '5–14 Business Days' },
        imageUrl: '/src/assets/images/portfolio_product_campaign_1796258885390.jpg',
        featured: true,
      },
      {
        id: 'srv-web-development',
        slug: 'web-development',
        categoryId: 'web-development',
        order: 4,
        title: {
          ar: 'تصميم وتطوير المواقع الإلكترونية',
          en: 'Web Design & Full-Stack Development',
        },
        shortDescription: {
          ar: 'برمجة مواقع الشركات والمتاجر الإلكترونية وصفحات الهبوط ولوحات التحكم مع ربط قواعد البيانات وواتساب.',
          en: 'Custom corporate websites, e-commerce stores, landing pages, admin dashboards, APIs, and WhatsApp integrations.',
        },
        fullDescription: {
          ar: 'نطور منصات ويب سريعة ومتجاوبة تركز على تجربة المستخدم UI/UX والتحويل التجاري. نصمم مواقع الشركات والمتاجر الإلكترونية وكتالوجات المنتجات وصفحات الهبوط، ونبرمج لوحات التحكم الإدارية وأنظمة إدارة المنتجات والأسعار وربطها بقواعد البيانات وواجهات API وواتساب ونماذج الطلبات مع تحسين السرعة وتطوير المواقع القائمة.',
          en: 'We engineer fast, responsive web platforms built around crisp UI/UX and lead conversion: corporate websites, e-commerce storefronts, digital product catalogs, landing pages, custom admin dashboards, pricing/inventory systems, WhatsApp & order pipelines, API/database integrations, and speed upgrades for existing sites.',
        },
        deliverables: {
          ar: [
            'تصميم مواقع الشركات',
            'تصميم المتاجر الإلكترونية',
            'تصميم مواقع عرض المنتجات والكتالوجات',
            'تصميم صفحات الهبوط Landing Pages',
            'تطوير واجهات المستخدم UI/UX',
            'تطوير مواقع متجاوبة مع الموبايل',
            'برمجة لوحات التحكم الإدارية',
            'تطوير أنظمة إدارة المنتجات والأسعار',
            'ربط المواقع بواتساب',
            'ربط المواقع بنماذج استقبال الطلبات',
            'ربط المواقع بقواعد البيانات وواجهات API',
            'تحسين سرعة وأداء المواقع',
            'تطوير وتحسين المواقع القائمة',
          ],
          en: [
            'Corporate & Agency Websites',
            'E-Commerce Storefronts',
            'Product Catalog & Showcase Portals',
            'High-Converting Landing Pages',
            'UI/UX Interface Engineering',
            'Mobile-First Responsive Development',
            'Custom Admin Dashboards',
            'Product & Pricing Management Systems',
            'WhatsApp Direct Lead Integration',
            'Order & Inquiry Form Pipelines',
            'Database & REST/API Integrations',
            'Core Web Vitals & Speed Optimization',
            'Upgrading & Redesigning Existing Sites',
          ],
        },
        startingPrice: 'تُحدد حسب المتطلبات التقنية',
        timeline: { ar: '14 إلى 35 يوم عمل', en: '14–35 Business Days' },
        imageUrl: '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
        featured: true,
      },
      {
        id: 'srv-ai-solutions',
        slug: 'ai-solutions',
        categoryId: 'ai-solutions',
        order: 5,
        title: {
          ar: 'حلول الذكاء الاصطناعي والأتمتة',
          en: 'AI Solutions & Marketing Automation',
        },
        shortDescription: {
          ar: 'توظيف الذكاء الاصطناعي في التسويق وبناء المساعدات الذكية وأتمتة المهام وتحليل بيانات الحملات.',
          en: 'Applied AI for marketing workflows, custom business assistants, campaign analytics, and bespoke digital tools.',
        },
        fullDescription: {
          ar: 'نحول الذكاء الاصطناعي من فكرة نظرية إلى أداة عملية ترفع إنتاجية فريقك وتضاعف دقة قراراتك التسويقية. نصمم مساعدات ذكية مخصصة للشركات، ونؤتمت المهام التسويقية المتكررة، ونبني حلول تحليل بيانات الحملات وإنتاج المحتوى بالذكاء الاصطناعي وتطوير حلول رقمية مخصصة لطبيعة عملك.',
          en: 'We turn AI into practical operational leverage: deploying custom business assistants, automating repetitive marketing and lead-routing tasks, analyzing campaign telemetry, scaling AI-assisted content pipelines, and building tailored digital software solutions.',
        },
        deliverables: {
          ar: [
            'توظيف الذكاء الاصطناعي في التسويق',
            'صناعة المحتوى بالذكاء الاصطناعي',
            'إنشاء مساعدات ذكية للشركات',
            'أتمتة المهام التسويقية',
            'تحليل بيانات الحملات',
            'تطوير حلول رقمية مخصصة',
          ],
          en: [
            'Applied AI in Marketing Strategy',
            'AI-Powered Content Workflows',
            'Custom Business AI Assistants',
            'Marketing Task & Funnel Automation',
            'Intelligent Campaign Data Analysis',
            'Bespoke Digital Software Solutions',
          ],
        },
        startingPrice: 'حسب نطاق الحل التقني',
        timeline: { ar: '10 إلى 30 يوم عمل', en: '10–30 Business Days' },
        imageUrl: '/src/assets/images/portfolio_ecommerce_luxury_1796258885643.jpg',
        featured: true,
      },
    ],
    portfolio: [
      {
        id: 'prj-sample-ecommerce',
        slug: 'sample-luxury-ecommerce-platform',
        categoryId: 'ecommerce',
        clientName: {
          ar: 'نموذج عرض تجريبي — علامة منتجات عناية فاخرة',
          en: 'Sample Showcase — Luxury Care Brand (Demo)',
        },
        serviceType: {
          ar: 'متجر إلكتروني وتصميم تغليف',
          en: 'E-Commerce Store & Packaging Design',
        },
        title: {
          ar: 'متجر إلكتروني متكامل وهوية تغليف فاخرة (نموذج تجريبي)',
          en: 'Bespoke E-Commerce & Luxury Packaging Concept (Sample)',
        },
        shortDescription: {
          ar: 'بيانات عرض تجريبية توضح بنية متجر إلكتروني متجاوب مع نظام إدارة منتجات وربط واتساب وتغليف تجاري قابل للاستبدال من لوحة التحكم.',
          en: 'Customizable sample showcase demonstrating a responsive storefront, product management architecture, WhatsApp checkout flow, and packaging art direction.',
        },
        fullDescription: {
          ar: 'يمثل هذا المشروع نموذجاً تجريبياً جاهزاً للاستبدال من لوحة التحكم بأعمالك الفعلية. يبرز تكامل واجهة المتجر الإلكتروني الحديثة مع تصميم العبوات الفاخرة وصفحات عرض المنتجات والربط المباشر مع طلبات العملاء.',
          en: 'This entry serves as a structured sample case study ready to be replaced from the Admin Dashboard with your real client deliverables. It illustrates full-stack e-commerce UI/UX paired with luxury packaging presentation.',
        },
        coverImage: '/src/assets/images/portfolio_ecommerce_luxury_1796258885643.jpg',
        galleryImages: [
          '/src/assets/images/portfolio_ecommerce_luxury_1796258885643.jpg',
          '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
        ],
        liveUrl: '',
        isSampleShowcase: true,
        createdAt: now,
      },
      {
        id: 'prj-sample-brand-identity',
        slug: 'sample-corporate-brand-identity',
        categoryId: 'brand-identity',
        clientName: {
          ar: 'نموذج عرض تجريبي — شركة تقنية واستشارات',
          en: 'Sample Showcase — Tech Consultancy (Demo)',
        },
        serviceType: {
          ar: 'تصميم الهوية التجارية والشعار',
          en: 'Brand Identity & Logo System',
        },
        title: {
          ar: 'منظومة هوية تجارية متكاملة ودليل استخدام (نموذج تجريبي)',
          en: 'Corporate Visual Identity & Guidelines Book (Sample)',
        },
        shortDescription: {
          ar: 'نموذج استرشادي لبناء الهوية التجارية والشعار والمطبوعات الرسمية والكتالوجات التعريفية، قابل للتعديل والإزالة من لوحة الإدارة.',
          en: 'Sample portfolio entry illustrating cohesive monogram design, executive stationery, and brand guideline documentation.',
        },
        fullDescription: {
          ar: 'يوضح هذا النموذج التجريبي كيفية عرض مشاريع الهوية التجارية داخل معرض الأعمال، متضمناً الشعار، نظام الألوان والخطوط، المطبوعات، والكتالوج التعريفي للشركة.',
          en: 'Structured sample entry showcasing how brand identity engagements are presented—covering logo geometry, typography hierarchy, stationery, and brand books.',
        },
        coverImage: '/src/assets/images/portfolio_brand_identity_1796258885135.jpg',
        galleryImages: [
          '/src/assets/images/portfolio_brand_identity_1796258885135.jpg',
          '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        ],
        liveUrl: '',
        isSampleShowcase: true,
        createdAt: now,
      },
      {
        id: 'prj-sample-web-platform',
        slug: 'sample-analytics-web-platform',
        categoryId: 'web-design',
        clientName: {
          ar: 'نموذج عرض تجريبي — منصة أعمال رقمية',
          en: 'Sample Showcase — Digital Enterprise Platform (Demo)',
        },
        serviceType: {
          ar: 'تصميم مواقع ولوحات تحكم',
          en: 'Web Design & Admin Dashboard',
        },
        title: {
          ar: 'منصة ويب احترافية ولوحة تحكم تفاعلية (نموذج تجريبي)',
          en: 'Enterprise Web Interface & Control Panel (Sample)',
        },
        shortDescription: {
          ar: 'نموذج تجريبي يوضح جودة تصميم واجهات المستخدم UI/UX ولوحات إدارة البيانات وربط واجهات API.',
          en: 'Customizable sample showcase presenting modern dark-mode web engineering, tabular analytics views, and responsive UI.',
        },
        fullDescription: {
          ar: 'مثال تطبيقي تجريبي يمكن استبداله بمشاريع المواقع الحقيقية لشركتك، يركز على سرعة الأداء وتنظيم البيانات وسهولة وصول العميل للخدمة المطلوبة.',
          en: 'Customizable demonstration project highlighting high-speed responsive layouts, clean dashboard information architecture, and direct API workflows.',
        },
        coverImage: '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
        galleryImages: [
          '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
          '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        ],
        liveUrl: '',
        isSampleShowcase: true,
        createdAt: now,
      },
      {
        id: 'prj-sample-product-campaign',
        slug: 'sample-hardware-ad-campaign',
        categoryId: 'ad-campaigns',
        clientName: {
          ar: 'نموذج عرض تجريبي — علامة أجهزة صوتية',
          en: 'Sample Showcase — Consumer Audio Brand (Demo)',
        },
        serviceType: {
          ar: 'حملة إعلانية وتصميم منتجات',
          en: 'Ad Campaign & Product Packaging',
        },
        title: {
          ar: 'حملة إطلاق منتج تقني وتغليف إعلاني (نموذج تجريبي)',
          en: 'Product Launch Campaign & Art Direction (Sample)',
        },
        shortDescription: {
          ar: 'نموذج عرض تجريبي لحملة إعلانية متكاملة تشمل إعلانات Meta وGoogle وتصميم العبوات ومحتوى الإطلاق.',
          en: 'Customizable sample campaign combining studio product direction, packaging design, and multi-channel paid ad creatives.',
        },
        fullDescription: {
          ar: 'نموذج تجريبي لعرض حملات الإطلاق التجارية، يجمع بين التصوير الإعلاني للمنتج، تصميم العبوة، وصياغة الرسائل الإعلانية عبر المنصات الممولة.',
          en: 'Customizable demo project showing how product launch campaigns integrate packaging art direction with targeted Meta and Google Ads creative sets.',
        },
        coverImage: '/src/assets/images/portfolio_product_campaign_1796258885390.jpg',
        galleryImages: [
          '/src/assets/images/portfolio_product_campaign_1796258885390.jpg',
          '/src/assets/images/portfolio_ecommerce_luxury_1796258885643.jpg',
        ],
        liveUrl: '',
        isSampleShowcase: true,
        createdAt: now,
      },
      {
        id: 'prj-sample-social-creative',
        slug: 'sample-social-media-creative-kit',
        categoryId: 'social-media-designs',
        clientName: {
          ar: 'نموذج عرض تجريبي — قطاع الضيافة والخدمات',
          en: 'Sample Showcase — Hospitality & Services (Demo)',
        },
        serviceType: {
          ar: 'تصميمات السوشيال ميديا وإنتاج الفيديو',
          en: 'Social Media Design & Video Ads',
        },
        title: {
          ar: 'حزمة محتوى وتصميمات سوشيال ميديا وفيديو إعلاني (نموذج تجريبي)',
          en: 'Social Media Visual Kit & Promo Video Storyboard (Sample)',
        },
        shortDescription: {
          ar: 'بيانات تجريبية توضح تنسيق قوالب السوشيال ميديا وسيناريوهات الفيديوهات الإعلانية القصيرة وإعلانات UGC.',
          en: 'Sample showcase illustrating cohesive social feed templates, short-form product video storyboards, and UGC creative scripting.',
        },
        fullDescription: {
          ar: 'يقدم هذا النموذج مثالاً لهيكل عرض أعمال السوشيال ميديا والفيديوهات الإعلانية داخل الموقع مع إمكانية تعديله بالكامل من لوحة التحكم.',
          en: 'Demonstrates how social design kits and promotional video productions are structured and managed directly through the Admin Dashboard.',
        },
        coverImage: '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        galleryImages: [
          '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
          '/src/assets/images/about_creative_team_1796258887373.jpg',
        ],
        liveUrl: '',
        isSampleShowcase: true,
        createdAt: now,
      },
    ],
    orders: [],
    messages: [],
    faqs: [
      {
        id: 'faq-1',
        order: 1,
        question: {
          ar: 'كم تستغرق مدة تصميم وتطوير موقع إلكتروني أو متجر متكامل؟',
          en: 'How long does it take to design and launch a custom website or e-commerce store?',
        },
        answer: {
          ar: 'تتراوح المدة عادة بين 14 و35 يوم عمل حسب حجم الموقع، عدد الصفحات، التكاملات المطلوبة مع قواعد البيانات أو بوابات الدفع، وجاهزية المحتوى.',
          en: 'Most corporate websites and e-commerce builds take 14 to 35 business days depending on page complexity, API/database integrations, and content readiness.',
        },
      },
      {
        id: 'faq-2',
        order: 2,
        question: {
          ar: 'هل يمكنني إدارة خدمات ومشاريع وطلبات الموقع بنفسي دون مبرمج؟',
          en: 'Can our team manage services, portfolio items, and client inquiries without touching code?',
        },
        answer: {
          ar: 'نعم، نوفر لوحة تحكم إدارية آمنة وسهلة الاستخدام تتيح لك تعديل النصوص، إضافة الخدمات والمشاريع، متابعة طلبات العملاء، وتحديث بيانات التواصل مباشرة.',
          en: 'Yes. Every platform includes a secure Admin Dashboard allowing you to add or edit services, upload portfolio work, manage client orders, and update contact details live.',
        },
      },
      {
        id: 'faq-3',
        order: 3,
        question: {
          ar: 'كيف توظف AI FUTURE MARKETING الذكاء الاصطناعي في التسويق؟',
          en: 'How does AI FUTURE MARKETING apply AI in marketing and operations?',
        },
        answer: {
          ar: 'نستخدم الذكاء الاصطناعي في تحليل أنماط بيانات الحملات الإعلانية، تسريع إنتاج الأفكار والمحتوى، أتمتة الردود وتأهيل العملاء، وبناء مساعدات ذكية مخصصة للشركات.',
          en: 'We deploy AI for campaign pattern analysis, rapid creative prototyping, lead qualification automation, and custom business assistants integrated directly into your workflows.',
        },
      },
      {
        id: 'faq-4',
        order: 4,
        question: {
          ar: 'هل تديرون الحملات الإعلانية على Meta وGoogle Ads مع توفير التقارير؟',
          en: 'Do you manage both Meta Ads and Google Ads with performance reporting?',
        },
        answer: {
          ar: 'بالتأكيد، نجهز هيكل الحملات الإعلانية والجمهور المستهدف والتصاميم والرسائل الإعلانية مع متابعة مستمرة وتقارير واضحة للأداء وتكلفة النتائج.',
          en: 'Yes. We handle campaign architecture, audience targeting, creative production, and continuous telemetry reporting to optimize cost per lead and return on ad spend.',
        },
      },
    ],
    testimonials: [
      {
        id: 'test-sample-1',
        authorName: {
          ar: 'نموذج تقييم تجريبي — مدير تسويق',
          en: 'Sample Review — Marketing Director (Demo)',
        },
        role: { ar: 'قطاع التجارة الإلكترونية', en: 'E-Commerce Sector' },
        company: { ar: 'بيانات تجريبية قابلة للتعديل', en: 'Editable Sample Entry' },
        quote: {
          ar: 'هذا تقييم تجريبي يوضح شكل عرض آراء العملاء داخل الموقع؛ يمكنك تعديله أو حذفه وإضافة شهادات عملائك الحقيقيين من لوحة التحكم.',
          en: 'This is a customizable sample testimonial demonstrating layout and attribution. Replace or remove it anytime from the Admin Dashboard.',
        },
        rating: 5,
        isSampleShowcase: true,
      },
      {
        id: 'test-sample-2',
        authorName: {
          ar: 'نموذج تقييم تجريبي — مؤسس علامة تجارية',
          en: 'Sample Review — Brand Founder (Demo)',
        },
        role: { ar: 'قطاع الخدمات الرقمية', en: 'Digital Services Sector' },
        company: { ar: 'بيانات تجريبية قابلة للتعديل', en: 'Editable Sample Entry' },
        quote: {
          ar: 'الجمع بين تطوير الموقع والهوية البصرية وإدارة الحملات في فريق واحد يختصر وقت الإطلاق ويحافظ على وحدة الرسالة التسويقية.',
          en: 'Combining web engineering, brand identity, and paid media under one roof keeps messaging consistent and speeds up market launch.',
        },
        rating: 5,
        isSampleShowcase: true,
      },
    ],
    articles: [
      {
        id: 'art-ai-marketing-2026',
        slug: 'how-ai-transforms-digital-marketing-workflows',
        title: {
          ar: 'كيف تعيد حلول الذكاء الاصطناعي تشكيل مسارات التسويق الرقمي الحديثة؟',
          en: 'How Applied AI Reshapes Modern Digital Marketing Workflows',
        },
        excerpt: {
          ar: 'نظرة عملية على دمج التحليل الذكي للبيانات وأتمتة المحتوى مع الاستراتيجية البشرية لتحقيق نمو حقيقي دون عشوائية.',
          en: 'A practical look at pairing AI data analysis and workflow automation with human creative strategy for measurable growth.',
        },
        content: {
          ar: 'لم يعد الذكاء الاصطناعي مجرد أداة لتوليد النصوص السريعة، بل أصبح بنية مساعدة متكاملة تبدأ من قراءة سلوك الجمهور وتحديد الشرائح الأكثر قابلية للشراء، وصولاً إلى اختبار عشرات الصياغات الإعلانية وتوجيه الميزانية نحو القنوات الأعلى عائداً.\n\nفي AI FUTURE MARKETING نركز على ثلاث ركائز عملية: أولاً، أتمتة مسارات استلام الطلبات والرد الفوري على العملاء عبر المواقع وواتساب. ثانياً، تحليل بيانات الحملات عبر Meta وGoogle Ads لاكتشاف نقاط الهدر وتقليل تكلفة الاستحواذ. ثالثاً، تسريع إنتاج النماذج الأولية للمحتوى المرئي والإعلاني مع الحفاظ على الصوت الحقيقي للعلامة التجارية.',
          en: 'Applied AI has moved far beyond quick text generation—it now powers audience intent modeling, creative experimentation, and automated customer routing.\n\nAt AI FUTURE MARKETING, we focus on three operational pillars: automating lead capture and instant WhatsApp follow-ups, auditing Meta and Google Ads data to eliminate wasted spend, and accelerating storyboard and visual production while preserving authentic brand voice.',
        },
        category: { ar: 'الذكاء الاصطناعي والتسويق', en: 'AI & Marketing' },
        readTimeMinutes: 5,
        publishedAt: '2026-11-18',
        coverImage: '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
      },
      {
        id: 'art-high-converting-websites',
        slug: 'architecture-of-high-converting-company-websites',
        title: {
          ar: 'هندسة مواقع الشركات والمتاجر: لماذا تفشل التصاميم التقليدية في التحويل؟',
          en: 'High-Converting Web Architecture: Why Traditional Sites Fail to Convert',
        },
        excerpt: {
          ar: 'المبادئ التقنية وتجربة المستخدم UI/UX التي تحوّل الزائر العابر إلى عميل يطلب الخدمة أو يتمم الشراء.',
          en: 'The core UI/UX, page speed, and lead-capture principles that turn passive visitors into qualified inquiries.',
        },
        content: {
          ar: 'الكثير من المواقع تبدو جميلة ظاهرياً لكنها تفشل في تحقيق مبيعات أو طلبات خدمة لأنها تفتقد لتسلسل الإقناع الواضح وسرعة الاستجابة على الموبايل.\n\nبناء موقع احترافي يتطلب: وضوح عرض القيمة خلال أول 3 ثوانٍ، سرعة تحميل فائقة، نماذج طلبات ذكية مربوطة بلوحة تحكم وواتساب، وبنية برمجية نظيفة مهيأة لمحركات البحث SEO وقابلة للتوسع مستقبلاً.',
          en: 'Many visually busy websites fail to generate pipeline because they lack narrative clarity, mobile responsiveness, and frictionless inquiry paths.\n\nConversion-ready architecture requires communicating core value within three seconds, fast loading across devices, direct WhatsApp and form routing into a centralized dashboard, and clean SEO foundations.',
        },
        category: { ar: 'تطوير المواقع وUI/UX', en: 'Web & UI/UX' },
        readTimeMinutes: 4,
        publishedAt: '2026-11-09',
        coverImage: '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
      },
      {
        id: 'art-brand-identity-trust',
        slug: 'visual-identity-and-packaging-impact-on-sales',
        title: {
          ar: 'تأثير الهوية البصرية وتصميم التغليف على قيمة العلامة التجارية',
          en: 'How Visual Identity and Packaging Drive Perceived Brand Value',
        },
        excerpt: {
          ar: 'كيف يرفع التناغم بين الشعار والعبوات والمحتوى الإعلاني ثقة العميل ويزيد فعالية الحملات الممولة.',
          en: 'Aligning logo geometry, product packaging, and ad creatives to elevate trust and ad performance.',
        },
        content: {
          ar: 'عندما يرى العميل إعلاناً ثم ينتقل إلى صفحة الهبوط أو يستلم المنتج بتغليف متقن، تتشكل لديه تجربة متماسكة ترفع الثقة ومعدل تكرار الشراء.\n\nالاستثمار في دليل هوية بصرية واضح وتصميم عبوات مدروس يختصر نصف مجهود الإقناع في الحملات الإعلانية المدفوعة.',
          en: 'When ad creatives, landing pages, and physical packaging speak the same visual language, customer trust compounds across every touchpoint—lowering resistance in paid acquisition campaigns.',
        },
        category: { ar: 'الهوية والإبداع', en: 'Branding & Design' },
        readTimeMinutes: 4,
        publishedAt: '2026-10-28',
        coverImage: '/src/assets/images/portfolio_brand_identity_1796258885135.jpg',
      },
    ],
    contactSettings: {
      phone: '+20 100 000 0000',
      whatsapp: '201000000000',
      email: 'info@aifuturemarketing.example',
      address: {
        ar: 'القاهرة — التجمع الخامس (يمكن تعديل العنوان وإحداثيات الخريطة من لوحة التحكم)',
        en: 'New Cairo — Fifth Settlement (Editable from Admin Dashboard)',
      },
      mapLat: 30.0074,
      mapLng: 31.4913,
      facebookUrl: 'https://facebook.com',
      instagramUrl: 'https://instagram.com',
      linkedinUrl: 'https://linkedin.com',
      workingHours: {
        ar: 'الأحد – الخميس: 9:00 صباحاً – 6:00 مساءً',
        en: 'Sun – Thu: 9:00 AM – 6:00 PM',
      },
    },
    siteContent: {
      heroTitle: {
        ar: 'نصنع مستقبلك الرقمي',
        en: 'We Engineer Your Digital Future',
      },
      heroSubtitle: {
        ar: 'حلول تسويقية وإبداعية وتقنية تساعد علامتك التجارية على الانتشار وتحقيق نتائج حقيقية.',
        en: 'Marketing, creative, and technical solutions that help your brand scale visibility and achieve measurable growth.',
      },
      heroBadge: {
        ar: 'AI FUTURE MARKETING — وكالة التسويق الرقمي والحلول الذكية',
        en: 'AI FUTURE MARKETING — Digital Agency & AI Solutions',
      },
      heroBannerImage: '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
      aboutHeadline: {
        ar: 'شريكك المتكامل في التسويق الرقمي وبناء الأنظمة الذكية',
        en: 'Your Integrated Partner in Digital Marketing & Intelligent Systems',
      },
      aboutStory: {
        ar: 'تجمع AI FUTURE MARKETING بين الخبرة التسويقية الاستراتيجية، والإبداع البصري، والهندسة البرمجية الحديثة لبناء حضور رقمي متكامل للشركات والمتاجر والعلامات الطموحة. نؤمن أن النجاح الرقمي الحديث لا يأتي من خدمة منفصلة، بل من تناغم الهوية البصرية والموقع السريع والحملات الإعلانية الموجهة بالبيانات والذكاء الاصطناعي.',
        en: 'AI FUTURE MARKETING unites strategic growth marketing, brand design, and full-stack engineering to build scalable digital ecosystems for ambitious companies. Lasting growth comes when brand identity, high-speed web engineering, and AI-guided advertising operate as a single system.',
      },
      aboutImage: '/src/assets/images/about_creative_team_1796258887373.jpg',
      aboutMission: {
        ar: 'تمكين الشركات والعلامات التجارية من تحقيق نمو حقيقي ومستدام عبر حلول تسويقية وتقنية مبتكرة قابلة للقياس والتطوير.',
        en: 'Empowering businesses with measurable, scalable marketing and technology solutions built for sustainable growth.',
      },
      aboutVision: {
        ar: 'أن نكون الوكالة الرائدة في دمج التسويق الإبداعي وتطوير المواقع وتطبيقات الذكاء الاصطناعي العملية في العالم العربي.',
        en: 'Setting the regional standard for integrating creative marketing, web architecture, and practical AI automation.',
      },
    },
    analytics: {
      totalVisits: 0,
      pageViewsByPath: {},
    },
    adminAuth: {
      passwordHash: null,
      salt: null,
      adminEmail: null,
      claimedAt: null,
    },
  };
}
