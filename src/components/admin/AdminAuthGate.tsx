import React, { useEffect, useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { useAgency } from '../../context/AgencyContext';
import type { AdminAuthStatus } from '../../types/agency';

export function AdminAuthGate({ onAuthenticated }: { onAuthenticated: (token: string) => void }) {
  const { locale } = useAgency();
  const isAr = locale === 'ar';

  const [status, setStatus] = useState<AdminAuthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status')
      .then((res) => res.json())
      .then((data: AdminAuthStatus) => {
        if (active) setStatus(data);
      })
      .catch(() => {
        if (active) setError(isAr ? 'تعذر التحقق من حالة المصادقة.' : 'Failed to check auth status.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAr]);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError(
        isAr
          ? 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.'
          : 'Password must be at least 8 characters.',
      );
      return;
    }
    if (password !== confirmPassword) {
      setError(isAr ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email || 'admin@aifuturemarketing.local', password }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Setup failed');
      }
      onAuthenticated(json.token);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Setup failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password) {
      setError(isAr ? 'يرجى إدخال كلمة المرور.' : 'Please enter your password.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Login failed');
      }
      onAuthenticated(json.token);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-md mx-auto my-20 px-4">
        <div className="bg-[#11131B] border border-white/10 rounded-2xl p-8 text-center text-sm text-slate-400">
          {isAr ? 'جاري التحقق من أمان الجلسة...' : 'Verifying security configuration...'}
        </div>
      </div>
    );
  }

  const isUnclaimed = status?.source === 'unclaimed';

  return (
    <div className="max-w-md mx-auto my-14 sm:my-20 px-4">
      <div className="bg-[#11131B] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#E5A93C]/15 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C]">
            {isUnclaimed ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              {isUnclaimed
                ? isAr
                  ? 'تهيئة لوحة التحكم لأول مرة'
                  : 'First-Run Admin Setup'
                : isAr
                  ? 'تسجيل دخول لوحة التحكم'
                  : 'Admin Dashboard Sign-In'}
            </h1>
            <p className="text-xs text-slate-400">
              {isUnclaimed
                ? isAr
                  ? 'أنشئ كلمة مرور المدير لحماية لوحة التحكم'
                  : 'Create the initial administrator password'
                : isAr
                  ? 'أدخل كلمة المرور الإدارية للمتابعة'
                  : 'Enter your administrator passcode'}
            </p>
          </div>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
            {error}
          </div>
        )}

        {isUnclaimed ? (
          <form onSubmit={handleBootstrap} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? 'البريد الإداري' : 'Admin Email'}
              </label>
              <input
                id="admin-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@company.com"
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
              />
            </div>

            <div>
              <label htmlFor="admin-new-pass" className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? 'كلمة المرور الإدارية (8 أحرف فأكثر) *' : 'Admin Password (min 8 chars) *'}
              </label>
              <input
                id="admin-new-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
              />
            </div>

            <div>
              <label htmlFor="admin-confirm-pass" className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? 'تأكيد كلمة المرور *' : 'Confirm Password *'}
              </label>
              <input
                id="admin-confirm-pass"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting
                ? isAr
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : isAr
                  ? 'حفظ كلمة المرور والدخول'
                  : 'Set Password & Enter'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? 'كلمة المرور الإدارية *' : 'Admin Password *'}
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#090A0F] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5A93C]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-[#E5A93C] text-[#090A0F] text-sm font-bold hover:bg-[#f0bc5e] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting
                ? isAr
                  ? 'جاري التحقق...'
                  : 'Signing In...'
                : isAr
                  ? 'دخول لوحة التحكم'
                  : 'Sign In'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
