import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  buildWhatsAppUrl,
  pickLocale,
  validateServiceRequest,
} from '../utils/agencyLogic';
import type { ServiceOrder } from '../types/agency';

const BUDGET_OPTIONS_AR = [
  'أقل من 1,000 دولار',
  '1,000 - 3,000 دولار',
  '3,000 - 7,500 دولار',
  'أكثر من 7,500 دولار',
  'باقة شهرية متجددة',
];

const BUDGET_OPTIONS_EN = [
  'Under $1,000',
  '$1,000 - $3,000',
  '$3,000 - $7,500',
  'Over $7,500',
  'Monthly Retainer',
];

export function RequestServicePage() {
  const { locale, services, contactSettings } = useAgency();
  const [searchParams] = useSearchParams();
  const isAr = locale === 'ar';

  const initialServiceId = searchParams.get('service') || services[0]?.id || '';

  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<ServiceOrder | null>(null);

  useEffect(() => {
    const paramSrv = searchParams.get('service');
    if (paramSrv) {
      setServiceId(paramSrv);
    } else if (!serviceId && services.length > 0) {
      setServiceId(services[0].id);
    }
  }, [searchParams, services, serviceId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateServiceRequest(
      {
        clientName,
        companyName,
        phone,
        email,
        serviceId,
        budget,
        details,
        honeypot,
      },
      locale,
    );

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          companyName,
          phone,
          email,
          serviceId,
          budget,
          details,
          honeypot,
          locale,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setFieldErrors(json.errors);
        throw new Error(json.error || 'Failed to submit order');
      }
      setCreatedOrder(json.order as ServiceOrder);
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.'
            : 'Could not submit request. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (createdOrder) {
    const waText = isAr
      ? `مرحباً AI FUTURE MARKETING، أرسلت طلب خدمة رقم (${createdOrder.id}) باسم ${createdOrder.clientName} بخصوص ${createdOrder.serviceTitle}.`
      : `Hello AI FUTURE MARKETING, I submitted service request (${createdOrder.id}) under ${createdOrder.clientName} for ${createdOrder.serviceTitle}.`;
    const waUrl = buildWhatsAppUrl(contactSettings.whatsapp, waText);

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div
          className="bg-[#11131B] border border-emerald-500/30 rounded-2xl p-8 sm:p-10 text-center space-y-5"
          data-testid="order-confirmation"
        >
          <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {isAr ? 'تم استلام طلبك بنجاح' : 'Your Request Has Been Received'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isAr
              ? `شكراً لك ${createdOrder.clientName}. تم تسجيل طلبك في نظامنا برقم مرجعي (${createdOrder.id}) وسيتم مراجعته والتواصل معك في أقرب وقت.`
              : `Thank you ${createdOrder.clientName}. Your request (${createdOrder.id}) is saved in our system and our team will reach out shortly.`}
          </p>

          <div className="bg-[#0B0D13] border border-white/10 rounded-xl p-4 text-start text-xs sm:text-sm space-y-2 text-slate-300">
            <div>
              <span className="text-slate-400">{isAr ? 'الخدمة:' : 'Service:'}</span>{' '}
              <span className="font-semibold text-white">{createdOrder.serviceTitle}</span>
            </div>
            <div>
              <span className="text-slate-400">{isAr ? 'الميزانية:' : 'Budget:'}</span>{' '}
              <span className="font-semibold text-white">{createdOrder.budget}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'متابعة فورية عبر واتساب' : 'Continue on WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setCreatedOrder(null);
                setDetails('');
              }}
              className="px-5 py-3.5 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:border-white/35 cursor-pointer"
            >
              {isAr ? 'إرسال طلب آخر' : 'Submit Another Request'}
            </button>
            <Link
              to="/"
              className="px-5 py-3.5 rounded-xl text-sm font-semibold text-[#E5A93C] hover:underline"
            >
              {isAr ? 'العودة للرئيسية' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const budgetOptions = isAr ? BUDGET_OPTIONS_AR : BUDGET_OPTIONS_EN;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold text-[#E5A93C] mb-2">
          {isAr ? 'استشارة مجانية وطلب تنفيذ' : 'Consultation & Service Brief'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
          {isAr ? 'اطلب خدمتك الآن' : 'Request a Service'}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300">
          {isAr
            ? 'املأ بيانات مشروعك بدقة ليتم تسجيله فوراً ومراجعته من فريقنا المختص.'
            : 'Share your project details below to receive a tailored consultation and proposal.'}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-[#11131B] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6"
      >
        {/* Honeypot hidden anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url">Website</label>
          <input
            id="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {submitError && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300"
          >
            {submitError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="clientName" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'اسم العميل *' : 'Full Name *'}
            </label>
            <input
              id="clientName"
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder={isAr ? 'الاسم الكامل' : 'Your full name'}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C]"
            />
            {fieldErrors.clientName && (
              <p className="mt-1.5 text-xs text-red-400">{fieldErrors.clientName}</p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'اسم الشركة أو العلامة التجارية' : 'Company / Brand Name'}
            </label>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder={isAr ? 'اختياري' : 'Optional'}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
            </label>
            <input
              id="phone"
              type="tel"
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+20 100 000 0000"
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C]"
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
            </label>
            <input
              id="email"
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C]"
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="serviceId" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'الخدمة المطلوبة *' : 'Requested Service *'}
            </label>
            <select
              id="serviceId"
              required
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
            >
              <option value="">{isAr ? 'اختر الخدمة' : 'Select a service'}</option>
              {services.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {pickLocale(srv.title, locale)}
                </option>
              ))}
            </select>
            {fieldErrors.serviceId && (
              <p className="mt-1.5 text-xs text-red-400">{fieldErrors.serviceId}</p>
            )}
          </div>

          <div>
            <label htmlFor="budget" className="block text-sm font-semibold text-slate-200 mb-2">
              {isAr ? 'الميزانية المتوقعة *' : 'Estimated Budget *'}
            </label>
            <select
              id="budget"
              required
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
            >
              <option value="">{isAr ? 'حدد النطاق التقريبي' : 'Select budget range'}</option>
              {budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {fieldErrors.budget && (
              <p className="mt-1.5 text-xs text-red-400">{fieldErrors.budget}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="details" className="block text-sm font-semibold text-slate-200 mb-2">
            {isAr ? 'تفاصيل المشروع والأهداف *' : 'Project Details & Goals *'}
          </label>
          <textarea
            id="details"
            rows={5}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={
              isAr
                ? 'اشرح بإيجاز نشاطك التجاري، الخدمات المطلوبة، والجدول الزمني المفضل...'
                : 'Briefly describe your business, key deliverables needed, and timeline...'
            }
            className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5A93C]"
          />
          {fieldErrors.details && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.details}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-400">
            {isAr
              ? 'بياناتك محمية وفق سياسة الخصوصية ولن تُشارك مع أي طرف ثالث.'
              : 'Your details are protected and never shared with third parties.'}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="px-7 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting
              ? isAr
                ? 'جاري إرسال الطلب...'
                : 'Submitting...'
              : isAr
                ? 'إرسال طلب الخدمة'
                : 'Submit Service Request'}
          </button>
        </div>
      </form>
    </div>
  );
}
