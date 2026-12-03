import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import {
  buildWhatsAppUrl,
  pickLocale,
  sanitizeExternalUrl,
  validateContactForm,
} from '../utils/agencyLogic';

export function ContactPage() {
  const { locale, contactSettings } = useAgency();
  const isAr = locale === 'ar';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    contactSettings.whatsapp,
    isAr
      ? 'مرحباً فريق AI FUTURE MARKETING، لدي استفسار عبر صفحة التواصل.'
      : 'Hello AI FUTURE MARKETING team, I have an inquiry.',
  );

  const fbUrl = sanitizeExternalUrl(contactSettings.facebookUrl);
  const igUrl = sanitizeExternalUrl(contactSettings.instagramUrl);
  const liUrl = sanitizeExternalUrl(contactSettings.linkedinUrl);

  const hasCoordinates =
    Number.isFinite(contactSettings.mapLat) &&
    Number.isFinite(contactSettings.mapLng) &&
    contactSettings.mapLat !== 0 &&
    contactSettings.mapLng !== 0;

  const osmEmbedUrl = hasCoordinates
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${contactSettings.mapLng - 0.02}%2C${contactSettings.mapLat - 0.015}%2C${contactSettings.mapLng + 0.02}%2C${contactSettings.mapLat + 0.015}&layer=mapnik&marker=${contactSettings.mapLat}%2C${contactSettings.mapLng}`
    : '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateContactForm(
      { name, email, phone, subject, message, honeypot },
      locale,
    );
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          honeypot,
          locale,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || 'Failed to send message');
      }
      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر إرسال الرسالة حالياً.'
            : 'Could not send message right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#E5A93C] mb-2">
          {isAr ? 'قنوات التواصل المباشر' : 'Direct Communication'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
          {isAr ? 'تواصل معنا' : 'Contact Us'}
        </h1>
        <p className="mt-3 text-base text-slate-300">
          {isAr
            ? 'أرسل استفسارك عبر النموذج أو تواصل معنا مباشرة عبر واتساب والهاتف والبريد الإلكتروني.'
            : 'Reach out using the contact form or connect directly via WhatsApp, phone, or email.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-white">
              {isAr ? 'بيانات الشركة' : 'Agency Contact Details'}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E5A93C] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400">{isAr ? 'الهاتف' : 'Phone'}</div>
                  <a
                    href={`tel:${contactSettings.phone}`}
                    dir="ltr"
                    className="font-semibold text-white hover:text-[#E5A93C] tabular-nums"
                  >
                    {contactSettings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E5A93C] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <a
                    href={`mailto:${contactSettings.email}`}
                    className="font-semibold text-white hover:text-[#E5A93C] break-all"
                  >
                    {contactSettings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5A93C] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400">{isAr ? 'العنوان' : 'Address'}</div>
                  <p className="font-medium text-slate-200 leading-relaxed">
                    {pickLocale(contactSettings.address, locale)}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'محادثة فورية عبر واتساب' : 'Chat via WhatsApp'}</span>
              </a>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-slate-300">
                {fbUrl && (
                  <a href={fbUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E5A93C]">
                    Facebook
                  </a>
                )}
                {igUrl && (
                  <a href={igUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E5A93C]">
                    Instagram
                  </a>
                )}
                {liUrl && (
                  <a href={liUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E5A93C]">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          {hasCoordinates && (
            <div className="bg-[#11131B] border border-white/10 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-white/10 text-xs font-semibold text-slate-300">
                {isAr ? 'خريطة الموقع' : 'Location Map'}
              </div>
              <iframe
                title={isAr ? 'خريطة موقع الشركة' : 'Agency Location Map'}
                src={osmEmbedUrl}
                className="w-full h-56 border-0 grayscale contrast-125 opacity-90"
                loading="lazy"
              />
            </div>
          )}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="bg-[#11131B] border border-emerald-500/30 rounded-2xl p-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white">
                {isAr ? 'تم استلام رسالتك بنجاح' : 'Message Received'}
              </h2>
              <p className="text-sm text-slate-300">
                {isAr
                  ? 'شكراً لتواصلك مع AI FUTURE MARKETING، سيتواصل معك فريقنا قريباً.'
                  : 'Thank you for reaching out. Our team will respond shortly.'}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
              >
                {isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#11131B] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact_hp">Website</label>
                <input
                  id="contact_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {submitError && (
                <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-semibold text-slate-200 mb-2">
                    {isAr ? 'الاسم *' : 'Name *'}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-sm font-semibold text-slate-200 mb-2">
                    {isAr ? 'رقم الهاتف *' : 'Phone *'}
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-slate-200 mb-2">
                    {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-sm font-semibold text-slate-200 mb-2">
                    {isAr ? 'الموضوع' : 'Subject'}
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-sm font-semibold text-slate-200 mb-2">
                  {isAr ? 'الرسالة *' : 'Message *'}
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? isAr
                    ? 'جاري الإرسال...'
                    : 'Sending...'
                  : isAr
                    ? 'إرسال الرسالة'
                    : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
