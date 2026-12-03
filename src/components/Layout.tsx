import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  X,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { buildWhatsAppUrl, pickLocale, sanitizeExternalUrl } from '../utils/agencyLogic';

export function Layout({ children }: { children: React.ReactNode }) {
  const { locale, toggleLocale, contactSettings } = useAgency();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = locale === 'ar';

  // Close mobile drawer and track anonymous page views on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!location.pathname.startsWith('/admin')) {
      fetch('/api/public/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: location.pathname }),
      }).catch(() => {});
    }
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: isAr ? 'الرئيسية' : 'Home' },
    { to: '/services', label: isAr ? 'خدماتنا' : 'Services' },
    { to: '/portfolio', label: isAr ? 'أعمالنا' : 'Portfolio' },
    { to: '/about', label: isAr ? 'من نحن' : 'About' },
    { to: '/contact', label: isAr ? 'تواصل معنا' : 'Contact' },
  ];

  const whatsappUrl = buildWhatsAppUrl(
    contactSettings.whatsapp,
    isAr
      ? 'مرحباً فريق AI FUTURE MARKETING، أود الاستفسار عن خدماتكم.'
      : 'Hello AI FUTURE MARKETING team, I would like to inquire about your services.',
  );

  const fbUrl = sanitizeExternalUrl(contactSettings.facebookUrl);
  const igUrl = sanitizeExternalUrl(contactSettings.instagramUrl);
  const liUrl = sanitizeExternalUrl(contactSettings.linkedinUrl);

  return (
    <div className="min-h-screen flex flex-col bg-[#090A0F] text-[#F8FAFC]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#090A0F]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E5A93C] rounded"
          >
            AI FUTURE MARKETING
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
          >
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#E5A93C] border-[#E5A93C]'
                      : 'border-transparent hover:text-white hover:border-white/30'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA Action (+ mobile drawer toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-service"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold text-[#090A0F] bg-[#E5A93C] rounded-lg hover:bg-[#f0bc5e] transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'اطلب استشارة' : 'Request Service'}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-slate-200 hover:bg-white/5 cursor-pointer"
              aria-label={
                mobileMenuOpen
                  ? isAr
                    ? 'إغلاق القائمة'
                    : 'Close menu'
                  : isAr
                    ? 'فتح القائمة'
                    : 'Open menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[#090A0F]/98 backdrop-blur-lg border-t border-white/10 p-6 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-3" aria-label={isAr ? 'قائمة الجوال' : 'Mobile Menu'}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-white/5 border border-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/blog"
              className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-white/5 border border-white/5"
            >
              {isAr ? 'المدونة والمقالات' : 'Blog & Insights'}
            </Link>
            <Link
              to="/request-service"
              className="mt-2 px-4 py-3.5 rounded-xl text-center text-base font-bold bg-[#E5A93C] text-[#090A0F]"
            >
              {isAr ? 'اطلب استشارة مجانية' : 'Request Free Consultation'}
            </Link>
          </nav>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-slate-200 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#E5A93C]" aria-hidden="true" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-slate-300"
            >
              <Shield className="w-4 h-4 text-[#E5A93C]" aria-hidden="true" />
              <span>{isAr ? 'لوحة التحكم' : 'Admin'}</span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0B0D14] text-slate-300 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-1">
              <Link to="/" className="text-lg font-bold text-white tracking-tight">
                AI FUTURE MARKETING
              </Link>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                {isAr
                  ? 'وكالة متخصصة في التسويق الرقمي، الهوية البصرية، تطوير المواقع والمتاجر، وحلول الذكاء الاصطناعي للشركات.'
                  : 'Digital marketing, brand identity, full-stack web platforms, and applied AI solutions for growth-focused brands.'}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'Switch to English' : 'التبديل إلى العربية'}</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">
                {isAr ? 'صفحات الشركة' : 'Company'}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    {isAr ? 'من نحن' : 'About Us'}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-white transition-colors">
                    {isAr ? 'خدماتنا المتكاملة' : 'Our Services'}
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-white transition-colors">
                    {isAr ? 'معرض الأعمال' : 'Portfolio'}
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    {isAr ? 'المدونة والمقالات' : 'Blog & Articles'}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">
                {isAr ? 'الطلبات والإدارة' : 'Action & Portal'}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/request-service" className="hover:text-white transition-colors">
                    {isAr ? 'اطلب خدمة أو استشارة' : 'Request a Service'}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    {isAr ? 'تواصل معنا' : 'Contact Us'}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-white transition-colors">
                    {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#E5A93C] transition-colors">
                    {isAr ? 'لوحة التحكم الإدارية' : 'Admin Dashboard'}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">
                {isAr ? 'بيانات التواصل' : 'Direct Contact'}
              </h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E5A93C] shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {contactSettings.phone}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E5A93C] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${contactSettings.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {contactSettings.email}
                  </a>
                </li>
                <li className="text-xs text-slate-400 leading-relaxed">
                  {pickLocale(contactSettings.address, locale)}
                </li>
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                {fbUrl && (
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {igUrl && (
                  <a
                    href={igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {liUrl && (
                  <a
                    href={liUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} AI FUTURE MARKETING.{' '}
              {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
            <p>{pickLocale(contactSettings.workingHours, locale)}</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Button (respects 15% mobile sticky cap) */}
      {!location.pathname.startsWith('/admin') && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? 'تواصل معنا عبر واتساب' : 'Chat on WhatsApp'}
          className={`fixed bottom-5 ${
            isAr ? 'left-5' : 'right-5'
          } z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-white`}
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
