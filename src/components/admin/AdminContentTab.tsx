import React, { useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import type {
  BlogArticle,
  ContactSettings,
  FaqItem,
  Locale,
  SiteContent,
  TestimonialItem,
} from '../../types/agency';
import { pickLocale } from '../../utils/agencyLogic';

interface AdminContentTabProps {
  locale: Locale;
  siteContent: SiteContent;
  contactSettings: ContactSettings;
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  articles: BlogArticle[];
  token: string;
  onRefresh: () => Promise<void>;
}

export function AdminContentTab({
  locale,
  siteContent,
  contactSettings,
  faqs,
  testimonials,
  articles,
  token,
  onRefresh,
}: AdminContentTabProps) {
  const isAr = locale === 'ar';
  const [notice, setNotice] = useState<string | null>(null);

  const [contentForm, setContentForm] = useState<SiteContent>(siteContent);
  const [contactForm, setContactForm] = useState<ContactSettings>(contactSettings);

  // FAQ form
  const [faqQAr, setFaqQAr] = useState('');
  const [faqQEn, setFaqQEn] = useState('');
  const [faqAAr, setFaqAAr] = useState('');
  const [faqAEn, setFaqAEn] = useState('');

  // Testimonial form
  const [testAuthorAr, setTestAuthorAr] = useState('');
  const [testRoleAr, setTestRoleAr] = useState('');
  const [testQuoteAr, setTestQuoteAr] = useState('');
  const [testRating, setTestRating] = useState(5);

  // Article form
  const [artTitleAr, setArtTitleAr] = useState('');
  const [artCatAr, setArtCatAr] = useState('');
  const [artContentAr, setArtContentAr] = useState('');

  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const res = await fetch('/api/admin/content', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(contentForm),
    });
    if (res.ok) {
      await onRefresh();
      setNotice(isAr ? 'تم تحديث محتوى الموقع والبانرات.' : 'Site content updated.');
    }
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const res = await fetch('/api/admin/contact-settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(contactForm),
    });
    if (res.ok) {
      await onRefresh();
      setNotice(isAr ? 'تم حفظ بيانات التواصل.' : 'Contact settings saved.');
    }
  };

  const handleUploadBanner = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ filename: file.name, dataUrl: String(reader.result || '') }),
      });
      const json = await res.json();
      if (res.ok && json.url) {
        setContentForm((prev) => ({ ...prev, heroBannerImage: json.url }));
        setNotice(isAr ? 'تم رفع صورة البانر. اضغط حفظ المحتوى للتثبيت.' : 'Banner uploaded.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQAr || !faqAAr) return;
    const res = await fetch('/api/admin/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        question: { ar: faqQAr, en: faqQEn || faqQAr },
        answer: { ar: faqAAr, en: faqAEn || faqAAr },
      }),
    });
    if (res.ok) {
      setFaqQAr('');
      setFaqQEn('');
      setFaqAAr('');
      setFaqAEn('');
      await onRefresh();
      setNotice(isAr ? 'تمت إضافة السؤال الشائع.' : 'FAQ added.');
    }
  };

  const handleDeleteFaq = async (id: string) => {
    await fetch(`/api/admin/faqs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testAuthorAr || !testQuoteAr) return;
    const res = await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        authorName: { ar: testAuthorAr, en: testAuthorAr },
        role: { ar: testRoleAr || 'عميل', en: testRoleAr || 'Client' },
        company: { ar: 'شريك نجاح', en: 'Partner' },
        quote: { ar: testQuoteAr, en: testQuoteAr },
        rating: testRating,
        isSampleShowcase: false,
      }),
    });
    if (res.ok) {
      setTestAuthorAr('');
      setTestRoleAr('');
      setTestQuoteAr('');
      await onRefresh();
      setNotice(isAr ? 'تمت إضافة التقييم.' : 'Testimonial added.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    await fetch(`/api/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
  };

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitleAr || !artContentAr) return;
    const res = await fetch('/api/admin/articles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: { ar: artTitleAr, en: artTitleAr },
        category: { ar: artCatAr || 'التسويق الرقمي', en: artCatAr || 'Marketing' },
        content: { ar: artContentAr, en: artContentAr },
      }),
    });
    if (res.ok) {
      setArtTitleAr('');
      setArtCatAr('');
      setArtContentAr('');
      await onRefresh();
      setNotice(isAr ? 'تم نشر المقال بنجاح.' : 'Article published.');
    }
  };

  const handleDeleteArticle = async (id: string) => {
    await fetch(`/api/admin/articles/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
          {notice}
        </div>
      )}

      {/* Home & About Content Editor */}
      <form
        onSubmit={handleSaveSiteContent}
        className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-white">
          {isAr ? 'تعديل الصفحة الرئيسية ومن نحن والبانر' : 'Home, About & Banner Content'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              {isAr ? 'العنوان الرئيسي (عربي)' : 'Hero Title (AR)'}
            </label>
            <input
              type="text"
              value={contentForm.heroTitle.ar}
              onChange={(e) =>
                setContentForm((p) => ({ ...p, heroTitle: { ...p.heroTitle, ar: e.target.value } }))
              }
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              {isAr ? 'العنوان الرئيسي (إنجليزي)' : 'Hero Title (EN)'}
            </label>
            <input
              type="text"
              value={contentForm.heroTitle.en}
              onChange={(e) =>
                setContentForm((p) => ({ ...p, heroTitle: { ...p.heroTitle, en: e.target.value } }))
              }
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              {isAr ? 'العنوان الفرعي (عربي)' : 'Hero Subtitle (AR)'}
            </label>
            <textarea
              rows={2}
              value={contentForm.heroSubtitle.ar}
              onChange={(e) =>
                setContentForm((p) => ({
                  ...p,
                  heroSubtitle: { ...p.heroSubtitle, ar: e.target.value },
                }))
              }
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              {isAr ? 'صورة البانر الرئيسي' : 'Hero Banner Image'}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={contentForm.heroBannerImage}
                onChange={(e) =>
                  setContentForm((p) => ({ ...p, heroBannerImage: e.target.value }))
                }
                className="flex-1 bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
              <label className="px-3 py-2 rounded-xl bg-white/10 text-xs font-semibold text-white cursor-pointer inline-flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{isAr ? 'رفع' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleUploadBanner}
                />
              </label>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-300 mb-1">
            {isAr ? 'نبذة صفحة من نحن (عربي)' : 'About Story (AR)'}
          </label>
          <textarea
            rows={3}
            value={contentForm.aboutStory.ar}
            onChange={(e) =>
              setContentForm((p) => ({ ...p, aboutStory: { ...p.aboutStory, ar: e.target.value } }))
            }
            className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
        >
          {isAr ? 'حفظ تعديلات المحتوى' : 'Save Content Changes'}
        </button>
      </form>

      {/* Contact Settings Editor */}
      <form
        onSubmit={handleSaveContact}
        className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-white">
          {isAr ? 'إدارة بيانات التواصل والخريطة' : 'Contact & Social Settings'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-slate-300 mb-1">{isAr ? 'الهاتف' : 'Phone'}</label>
            <input
              type="text"
              dir="ltr"
              value={contactForm.phone}
              onChange={(e) => setContactForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">{isAr ? 'واتساب (أرقام)' : 'WhatsApp Digits'}</label>
            <input
              type="text"
              dir="ltr"
              value={contactForm.whatsapp}
              onChange={(e) => setContactForm((p) => ({ ...p, whatsapp: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">{isAr ? 'البريد الإلكتروني' : 'Email'}</label>
            <input
              type="email"
              dir="ltr"
              value={contactForm.email}
              onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">Facebook URL</label>
            <input
              type="url"
              dir="ltr"
              value={contactForm.facebookUrl}
              onChange={(e) => setContactForm((p) => ({ ...p, facebookUrl: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">Instagram URL</label>
            <input
              type="url"
              dir="ltr"
              value={contactForm.instagramUrl}
              onChange={(e) => setContactForm((p) => ({ ...p, instagramUrl: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">LinkedIn URL</label>
            <input
              type="url"
              dir="ltr"
              value={contactForm.linkedinUrl}
              onChange={(e) => setContactForm((p) => ({ ...p, linkedinUrl: e.target.value }))}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-slate-300 mb-1">{isAr ? 'العنوان (عربي)' : 'Address (AR)'}</label>
            <input
              type="text"
              value={contactForm.address.ar}
              onChange={(e) =>
                setContactForm((p) => ({ ...p, address: { ...p.address, ar: e.target.value } }))
              }
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Lat</label>
              <input
                type="number"
                step="0.0001"
                value={contactForm.mapLat}
                onChange={(e) => setContactForm((p) => ({ ...p, mapLat: Number(e.target.value) }))}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Lng</label>
              <input
                type="number"
                step="0.0001"
                value={contactForm.mapLng}
                onChange={(e) => setContactForm((p) => ({ ...p, mapLng: Number(e.target.value) }))}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
        >
          {isAr ? 'حفظ بيانات التواصل' : 'Save Contact Settings'}
        </button>
      </form>

      {/* FAQs & Testimonials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* FAQs */}
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white">
            {isAr ? 'إدارة الأسئلة الشائعة' : 'Manage FAQs'}
          </h2>
          <form onSubmit={handleAddFaq} className="space-y-3">
            <input
              type="text"
              required
              placeholder={isAr ? 'السؤال (عربي)' : 'Question (AR)'}
              value={faqQAr}
              onChange={(e) => setFaqQAr(e.target.value)}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
            <textarea
              rows={2}
              required
              placeholder={isAr ? 'الإجابة (عربي)' : 'Answer (AR)'}
              value={faqAAr}
              onChange={(e) => setFaqAAr(e.target.value)}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
            >
              {isAr ? 'إضافة سؤال' : 'Add FAQ'}
            </button>
          </form>

          <div className="divide-y divide-white/10 pt-2 border-t border-white/10">
            {faqs.map((f) => (
              <div
                key={f.id}
                className="py-3 flex items-start justify-between gap-3"
              >
                <div className="text-xs text-slate-200">{pickLocale(f.question, locale)}</div>
                <button
                  type="button"
                  onClick={() => handleDeleteFaq(f.id)}
                  className="text-red-400 hover:text-red-300 cursor-pointer shrink-0"
                  aria-label="Delete FAQ"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white">
            {isAr ? 'إدارة آراء العملاء' : 'Manage Testimonials'}
          </h2>
          <form onSubmit={handleAddTestimonial} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder={isAr ? 'اسم العميل' : 'Client Name'}
                value={testAuthorAr}
                onChange={(e) => setTestAuthorAr(e.target.value)}
                className="bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
              <input
                type="text"
                placeholder={isAr ? 'المسمى / القطاع' : 'Role / Company'}
                value={testRoleAr}
                onChange={(e) => setTestRoleAr(e.target.value)}
                className="bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder={isAr ? 'نص التقييم' : 'Review Quote'}
              value={testQuoteAr}
              onChange={(e) => setTestQuoteAr(e.target.value)}
              className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
            <div className="flex items-center justify-between">
              <select
                value={testRating}
                onChange={(e) => setTestRating(Number(e.target.value))}
                className="bg-[#090A0F] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white"
              >
                {[5, 4, 3].map((r) => (
                  <option key={r} value={r}>
                    {r} / 5
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
              >
                {isAr ? 'إضافة تقييم' : 'Add Review'}
              </button>
            </div>
          </form>

          <div className="divide-y divide-white/10 pt-2 border-t border-white/10">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="py-3 flex items-start justify-between gap-3"
              >
                <div className="text-xs text-slate-200">
                  <span className="font-bold text-white">{pickLocale(t.authorName, locale)}:</span>{' '}
                  {pickLocale(t.quote, locale)}
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteTestimonial(t.id)}
                  className="text-red-400 hover:text-red-300 cursor-pointer shrink-0"
                  aria-label="Delete testimonial"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Articles Manager */}
      <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-white">
          {isAr ? 'إدارة مقالات المدونة' : 'Manage Blog Articles'}
        </h2>
        <form onSubmit={handleAddArticle} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder={isAr ? 'عنوان المقال' : 'Article Title'}
              value={artTitleAr}
              onChange={(e) => setArtTitleAr(e.target.value)}
              className="bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              placeholder={isAr ? 'التصنيف (مثل: الذكاء الاصطناعي)' : 'Category'}
              value={artCatAr}
              onChange={(e) => setArtCatAr(e.target.value)}
              className="bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <textarea
            rows={3}
            required
            placeholder={isAr ? 'محتوى المقال' : 'Article Body'}
            value={artContentAr}
            onChange={(e) => setArtContentAr(e.target.value)}
            className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
          >
            {isAr ? 'نشر المقال' : 'Publish Article'}
          </button>
        </form>

        <div className="divide-y divide-white/10 pt-2 border-t border-white/10">
          {articles.map((art) => (
            <div
              key={art.id}
              className="py-3 flex items-start justify-between gap-2"
            >
              <div className="text-xs text-slate-200 font-semibold">
                {pickLocale(art.title, locale)}
              </div>
              <button
                type="button"
                onClick={() => handleDeleteArticle(art.id)}
                className="text-red-400 hover:text-red-300 cursor-pointer shrink-0"
                aria-label="Delete article"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
