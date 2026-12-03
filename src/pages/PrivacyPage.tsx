import { useAgency } from '../context/AgencyContext';

export function PrivacyPage() {
  const { locale, contactSettings } = useAgency();
  const isAr = locale === 'ar';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#E5A93C] mb-2">
          {isAr ? 'الشروط والخصوصية' : 'Legal & Privacy'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-white">
          {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
        </h1>
      </div>

      <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">
            {isAr ? '1. جمع البيانات واستخدامها' : '1. Data Collection & Usage'}
          </h2>
          <p>
            {isAr
              ? 'نجمع فقط البيانات التي يزودنا بها العميل طواعية عبر نماذج طلب الخدمات أو التواصل (مثل الاسم، اسم الشركة، البريد الإلكتروني، رقم الهاتف، وتفاصيل المشروع) لغرض تقديم الاستشارة وإعداد عروض الأسعار والتنفيذ.'
              : 'We only collect information voluntarily submitted through our consultation and contact forms (name, company, email, phone, and project details) strictly to evaluate inquiries and deliver requested services.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">
            {isAr ? '2. حماية البيانات وعدم مشاركتها' : '2. Data Security & Non-Disclosure'}
          </h2>
          <p>
            {isAr
              ? 'لا تقوم شركة AI FUTURE MARKETING ببيع أو تأجير أو مشاركة بيانات العملاء مع أي جهات خارجية، وتُحفظ الطلبات داخل قاعدة بيانات محمية بصلاحيات إدارية مقيدة.'
              : 'AI FUTURE MARKETING never sells, rents, or distributes client data to third parties. All submitted inquiries are stored securely with role-restricted administrative access.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">
            {isAr ? '3. حقوق التعديل والحذف' : '3. Access & Deletion Rights'}
          </h2>
          <p>
            {isAr
              ? `يحق لك طلب تحديث بياناتك أو حذف سجل استفساراتك في أي وقت عبر مراسلتنا على البريد الإلكتروني: ${contactSettings.email}`
              : `You may request updates or deletion of your inquiry records at any time by contacting us at: ${contactSettings.email}`}
          </p>
        </section>
      </div>
    </div>
  );
}
