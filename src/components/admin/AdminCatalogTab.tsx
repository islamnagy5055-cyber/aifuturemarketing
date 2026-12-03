import React, { useState } from 'react';
import { Edit3, Plus, Trash2, Upload } from 'lucide-react';
import { PORTFOLIO_CATEGORY_LABELS, SERVICE_CATEGORY_LABELS } from '../../data/seedData';
import type {
  AgencyService,
  Locale,
  PortfolioCategoryId,
  PortfolioProject,
  ServiceCategoryId,
} from '../../types/agency';
import { pickLocale } from '../../utils/agencyLogic';
import { SafeImage } from '../SafeImage';

interface AdminCatalogTabProps {
  locale: Locale;
  services: AgencyService[];
  portfolio: PortfolioProject[];
  token: string;
  onRefresh: () => Promise<void>;
}

async function uploadImageFile(file: File, token: string): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ filename: file.name, dataUrl }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Upload failed');
  return json.url as string;
}

export function AdminCatalogTab({
  locale,
  services,
  portfolio,
  token,
  onRefresh,
}: AdminCatalogTabProps) {
  const isAr = locale === 'ar';
  const [subTab, setSubTab] = useState<'services' | 'portfolio'>('services');
  const [notice, setNotice] = useState<string | null>(null);

  // Service Form State
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [srvCat, setSrvCat] = useState<ServiceCategoryId>('digital-marketing');
  const [srvTitleAr, setSrvTitleAr] = useState('');
  const [srvTitleEn, setSrvTitleEn] = useState('');
  const [srvShortAr, setSrvShortAr] = useState('');
  const [srvShortEn, setSrvShortEn] = useState('');
  const [srvPrice, setSrvPrice] = useState('');
  const [srvTimelineAr, setSrvTimelineAr] = useState('');
  const [srvImage, setSrvImage] = useState('/src/assets/images/hero_agency_showcase_1796258883622.jpg');
  const [srvDeliverablesAr, setSrvDeliverablesAr] = useState('');

  // Portfolio Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [prjCat, setPrjCat] = useState<PortfolioCategoryId>('web-design');
  const [prjTitleAr, setPrjTitleAr] = useState('');
  const [prjTitleEn, setPrjTitleEn] = useState('');
  const [prjClientAr, setPrjClientAr] = useState('');
  const [prjClientEn, setPrjClientEn] = useState('');
  const [prjServiceAr, setPrjServiceAr] = useState('');
  const [prjDescAr, setPrjDescAr] = useState('');
  const [prjImage, setPrjImage] = useState('/src/assets/images/portfolio_web_platform_1796258885704.jpg');
  const [prjLiveUrl, setPrjLiveUrl] = useState('');
  const [prjIsSample, setPrjIsSample] = useState(false);

  const resetServiceForm = () => {
    setEditingServiceId(null);
    setSrvTitleAr('');
    setSrvTitleEn('');
    setSrvShortAr('');
    setSrvShortEn('');
    setSrvPrice('');
    setSrvTimelineAr('');
    setSrvDeliverablesAr('');
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setPrjTitleAr('');
    setPrjTitleEn('');
    setPrjClientAr('');
    setPrjClientEn('');
    setPrjServiceAr('');
    setPrjDescAr('');
    setPrjLiveUrl('');
    setPrjIsSample(false);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const payload = {
      categoryId: srvCat,
      title: { ar: srvTitleAr, en: srvTitleEn || srvTitleAr },
      shortDescription: { ar: srvShortAr, en: srvShortEn || srvShortAr },
      fullDescription: { ar: srvShortAr, en: srvShortEn || srvShortAr },
      startingPrice: srvPrice || 'حسب نطاق المشروع',
      timeline: { ar: srvTimelineAr || '7-21 يوم عمل', en: srvTimelineAr || '7-21 Days' },
      imageUrl: srvImage,
      deliverables: {
        ar: srvDeliverablesAr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        en: srvDeliverablesAr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };

    const url = editingServiceId
      ? `/api/admin/services/${editingServiceId}`
      : '/api/admin/services';
    const method = editingServiceId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await onRefresh();
      resetServiceForm();
      setNotice(isAr ? 'تم حفظ الخدمة بنجاح.' : 'Service saved.');
    }
  };

  const handleEditService = (srv: AgencyService) => {
    setEditingServiceId(srv.id);
    setSrvCat(srv.categoryId);
    setSrvTitleAr(srv.title.ar);
    setSrvTitleEn(srv.title.en);
    setSrvShortAr(srv.shortDescription.ar);
    setSrvShortEn(srv.shortDescription.en);
    setSrvPrice(srv.startingPrice);
    setSrvTimelineAr(srv.timeline.ar);
    setSrvImage(srv.imageUrl);
    setSrvDeliverablesAr(srv.deliverables.ar.join('\n'));
  };

  const handleDeleteService = async (id: string) => {
    await fetch(`/api/admin/services/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
    setNotice(isAr ? 'تم حذف الخدمة.' : 'Service deleted.');
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const payload = {
      categoryId: prjCat,
      title: { ar: prjTitleAr, en: prjTitleEn || prjTitleAr },
      clientName: { ar: prjClientAr || 'عميل جديد', en: prjClientEn || prjClientAr || 'Client' },
      serviceType: { ar: prjServiceAr || 'حلول رقمية', en: prjServiceAr || 'Digital Solution' },
      shortDescription: { ar: prjDescAr, en: prjDescAr },
      fullDescription: { ar: prjDescAr, en: prjDescAr },
      coverImage: prjImage,
      galleryImages: [prjImage],
      liveUrl: prjLiveUrl,
      isSampleShowcase: prjIsSample,
    };

    const url = editingProjectId
      ? `/api/admin/portfolio/${editingProjectId}`
      : '/api/admin/portfolio';
    const method = editingProjectId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await onRefresh();
      resetProjectForm();
      setNotice(isAr ? 'تم حفظ المشروع في معرض الأعمال.' : 'Project saved.');
    }
  };

  const handleEditProject = (prj: PortfolioProject) => {
    setEditingProjectId(prj.id);
    setPrjCat(prj.categoryId);
    setPrjTitleAr(prj.title.ar);
    setPrjTitleEn(prj.title.en);
    setPrjClientAr(prj.clientName.ar);
    setPrjClientEn(prj.clientName.en);
    setPrjServiceAr(prj.serviceType.ar);
    setPrjDescAr(prj.shortDescription.ar);
    setPrjImage(prj.coverImage);
    setPrjLiveUrl(prj.liveUrl);
    setPrjIsSample(prj.isSampleShowcase);
  };

  const handleDeleteProject = async (id: string) => {
    await fetch(`/api/admin/portfolio/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefresh();
    setNotice(isAr ? 'تم حذف المشروع.' : 'Project deleted.');
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (url: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const uploadedUrl = await uploadImageFile(file, token);
      setter(uploadedUrl);
      setNotice(isAr ? 'تم رفع الصورة بنجاح.' : 'Image uploaded.');
    } catch (err: unknown) {
      setNotice(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('services')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subTab === 'services'
                ? 'bg-[#E5A93C] text-[#090A0F]'
                : 'bg-[#141720] text-slate-300 border border-white/10'
            }`}
          >
            {isAr ? `إدارة الخدمات (${services.length})` : `Services (${services.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('portfolio')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subTab === 'portfolio'
                ? 'bg-[#E5A93C] text-[#090A0F]'
                : 'bg-[#141720] text-slate-300 border border-white/10'
            }`}
          >
            {isAr ? `إدارة الأعمال (${portfolio.length})` : `Portfolio (${portfolio.length})`}
          </button>
        </div>

        {notice && <span className="text-xs font-semibold text-emerald-400">{notice}</span>}
      </div>

      {subTab === 'services' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveService}
            className="lg:col-span-5 bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4"
          >
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#E5A93C]" />
              <span>
                {editingServiceId
                  ? isAr
                    ? 'تعديل الخدمة'
                    : 'Edit Service'
                  : isAr
                    ? 'إضافة خدمة جديدة'
                    : 'Add New Service'}
              </span>
            </h3>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'القسم' : 'Category'}
              </label>
              <select
                value={srvCat}
                onChange={(e) => setSrvCat(e.target.value as ServiceCategoryId)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              >
                {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategoryId[]).map((k) => (
                  <option key={k} value={k}>
                    {isAr ? SERVICE_CATEGORY_LABELS[k].ar : SERVICE_CATEGORY_LABELS[k].en}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'العنوان (عربي) *' : 'Title (AR) *'}
                </label>
                <input
                  type="text"
                  required
                  value={srvTitleAr}
                  onChange={(e) => setSrvTitleAr(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'العنوان (إنجليزي)' : 'Title (EN)'}
                </label>
                <input
                  type="text"
                  value={srvTitleEn}
                  onChange={(e) => setSrvTitleEn(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'الوصف (عربي) *' : 'Description (AR) *'}
              </label>
              <textarea
                rows={3}
                required
                value={srvShortAr}
                onChange={(e) => setSrvShortAr(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'السعر المبدئي' : 'Starting Price'}
                </label>
                <input
                  type="text"
                  value={srvPrice}
                  onChange={(e) => setSrvPrice(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'المدة' : 'Timeline'}
                </label>
                <input
                  type="text"
                  value={srvTimelineAr}
                  onChange={(e) => setSrvTimelineAr(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'بنود الخدمة (سطر لكل بند)' : 'Deliverables (one per line)'}
              </label>
              <textarea
                rows={3}
                value={srvDeliverablesAr}
                onChange={(e) => setSrvDeliverablesAr(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'صورة الخدمة' : 'Service Image'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={srvImage}
                  onChange={(e) => setSrvImage(e.target.value)}
                  className="flex-1 bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
                <label className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer inline-flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isAr ? 'رفع' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e, setSrvImage)}
                  />
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
              >
                {editingServiceId
                  ? isAr
                    ? 'حفظ التعديلات'
                    : 'Save Changes'
                  : isAr
                    ? 'إضافة الخدمة'
                    : 'Add Service'}
              </button>
              {editingServiceId && (
                <button
                  type="button"
                  onClick={resetServiceForm}
                  className="px-4 py-2.5 rounded-xl border border-white/15 text-xs text-slate-300 cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="bg-[#11131B] border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-[#090A0F]">
                    <SafeImage src={srv.imageUrl} alt={srv.title.ar} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">
                      {pickLocale(srv.title, locale)}
                    </h4>
                    <p className="text-xs text-slate-400 truncate">
                      {srv.startingPrice} · {pickLocale(srv.timeline, locale)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditService(srv)}
                    aria-label={`Edit ${srv.title.ar}`}
                    className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteService(srv.id)}
                    aria-label={`Delete ${srv.title.ar}`}
                    className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveProject}
            className="lg:col-span-5 bg-[#11131B] border border-white/10 rounded-2xl p-6 space-y-4"
          >
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#E5A93C]" />
              <span>
                {editingProjectId
                  ? isAr
                    ? 'تعديل المشروع'
                    : 'Edit Project'
                  : isAr
                    ? 'إضافة مشروع جديد'
                    : 'Add New Project'}
              </span>
            </h3>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'التصنيف' : 'Category'}
              </label>
              <select
                value={prjCat}
                onChange={(e) => setPrjCat(e.target.value as PortfolioCategoryId)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              >
                {(Object.keys(PORTFOLIO_CATEGORY_LABELS) as PortfolioCategoryId[]).map((k) => (
                  <option key={k} value={k}>
                    {isAr ? PORTFOLIO_CATEGORY_LABELS[k].ar : PORTFOLIO_CATEGORY_LABELS[k].en}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'اسم المشروع (عربي) *' : 'Project Title (AR) *'}
                </label>
                <input
                  type="text"
                  required
                  value={prjTitleAr}
                  onChange={(e) => setPrjTitleAr(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'اسم المشروع (إنجليزي)' : 'Project Title (EN)'}
                </label>
                <input
                  type="text"
                  value={prjTitleEn}
                  onChange={(e) => setPrjTitleEn(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'اسم العميل / العلامة' : 'Client Name'}
                </label>
                <input
                  type="text"
                  value={prjClientAr}
                  onChange={(e) => setPrjClientAr(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  {isAr ? 'نوع الخدمة' : 'Service Type'}
                </label>
                <input
                  type="text"
                  value={prjServiceAr}
                  onChange={(e) => setPrjServiceAr(e.target.value)}
                  className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'وصف المشروع *' : 'Project Description *'}
              </label>
              <textarea
                rows={3}
                required
                value={prjDescAr}
                onChange={(e) => setPrjDescAr(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'صورة المشروع (رفع أو رابط)' : 'Cover Image'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={prjImage}
                  onChange={(e) => setPrjImage(e.target.value)}
                  className="flex-1 bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
                <label className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer inline-flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e, setPrjImage)}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                {isAr ? 'رابط المشروع الحي (اختياري)' : 'Live URL (optional)'}
              </label>
              <input
                type="url"
                dir="ltr"
                value={prjLiveUrl}
                onChange={(e) => setPrjLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={prjIsSample}
                onChange={(e) => setPrjIsSample(e.target.checked)}
              />
              <span>{isAr ? 'تمييز كنموذج تجريبي' : 'Mark as sample showcase'}</span>
            </label>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#090A0F] text-xs font-bold cursor-pointer"
              >
                {editingProjectId
                  ? isAr
                    ? 'حفظ التعديلات'
                    : 'Save Changes'
                  : isAr
                    ? 'إضافة المشروع'
                    : 'Add Project'}
              </button>
              {editingProjectId && (
                <button
                  type="button"
                  onClick={resetProjectForm}
                  className="px-4 py-2.5 rounded-xl border border-white/15 text-xs text-slate-300 cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {portfolio.map((prj) => (
              <div
                key={prj.id}
                className="bg-[#11131B] border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-[#090A0F]">
                    <SafeImage src={prj.coverImage} alt={prj.title.ar} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">
                      {pickLocale(prj.title, locale)}
                    </h4>
                    <p className="text-xs text-slate-400 truncate">
                      {isAr
                        ? PORTFOLIO_CATEGORY_LABELS[prj.categoryId]?.ar
                        : PORTFOLIO_CATEGORY_LABELS[prj.categoryId]?.en}{' '}
                      · {pickLocale(prj.clientName, locale)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditProject(prj)}
                    aria-label={`Edit ${prj.title.ar}`}
                    className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(prj.id)}
                    aria-label={`Delete ${prj.title.ar}`}
                    className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
