import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { loadDatabase, UPLOADS_DIR, updateDatabase } from './server/store.ts';
import {
  computeDashboardStats,
  slugifyTitle,
  validateContactForm,
  validateServiceRequest,
} from './src/utils/agencyLogic.ts';
import type {
  AgencyService,
  BlogArticle,
  FaqItem,
  OrderStatus,
  PortfolioProject,
  TestimonialItem,
} from './src/types/agency.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const VALID_ORDER_STATUSES: OrderStatus[] = [
  'new',
  'contacting',
  'in_progress',
  'completed',
  'rejected',
];

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = rateLimitMap.get(key);
  if (!existing || existing.resetAt < now) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) {
    return false;
  }
  existing.count += 1;
  return true;
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function signAdminToken(adminEmail: string): string {
  const payload = {
    role: 'admin',
    email: adminEmail,
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token: string): { email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      email?: string;
      exp?: number;
    };
    if (parsed.role !== 'admin' || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return { email: parsed.email || 'admin' };
  } catch {
    return null;
  }
}

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing admin token' });
  }
  const token = header.slice('Bearer '.length).trim();
  const verified = verifyAdminToken(token);
  if (!verified) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired session' });
  }
  next();
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  // Serve uploaded agency/portfolio images safely
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Public bootstrap payload (never exposes orders, messages, or adminAuth)
  app.get('/api/public/bootstrap', (_req, res) => {
    const db = loadDatabase();
    res.json({
      services: [...db.services].sort((a, b) => a.order - b.order),
      portfolio: db.portfolio,
      faqs: [...db.faqs].sort((a, b) => a.order - b.order),
      testimonials: db.testimonials,
      articles: db.articles,
      contactSettings: db.contactSettings,
      siteContent: db.siteContent,
    });
  });

  // Track anonymous page visits for real dashboard analytics
  app.post('/api/public/visit', (req, res) => {
    const rawPath = typeof req.body?.path === 'string' ? req.body.path.slice(0, 120) : '/';
    const safePath = rawPath.startsWith('/') ? rawPath : '/';
    updateDatabase((db) => {
      db.analytics.totalVisits += 1;
      db.analytics.pageViewsByPath[safePath] =
        (db.analytics.pageViewsByPath[safePath] || 0) + 1;
    });
    res.json({ ok: true });
  });

  // Public service request / consultation submission
  app.post('/api/orders', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`orders:${ip}`, 15, 10 * 60 * 1000)) {
      return res.status(429).json({
        error: 'تم إرسال عدد كبير من الطلبات مؤقتاً، يرجى المحاولة بعد قليل.',
      });
    }

    const body = req.body || {};
    const input = {
      clientName: String(body.clientName || '').trim(),
      companyName: String(body.companyName || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      serviceId: String(body.serviceId || '').trim(),
      budget: String(body.budget || '').trim(),
      details: String(body.details || '').trim(),
      honeypot: String(body.honeypot || '').trim(),
    };

    const validation = validateServiceRequest(input, body.locale === 'en' ? 'en' : 'ar');
    if (!validation.valid) {
      return res.status(400).json({ error: 'بيانات غير مكتملة أو غير صالحة', errors: validation.errors });
    }

    const order = updateDatabase((db) => {
      const matchedService = db.services.find(
        (s) => s.id === input.serviceId || s.slug === input.serviceId,
      );
      const now = new Date().toISOString();
      const created = {
        id: `ord-${crypto.randomUUID().slice(0, 8)}`,
        clientName: input.clientName.slice(0, 120),
        companyName: input.companyName.slice(0, 120),
        phone: input.phone.slice(0, 40),
        email: input.email.slice(0, 140),
        serviceId: matchedService ? matchedService.id : input.serviceId,
        serviceTitle: matchedService ? matchedService.title.ar : input.serviceId,
        budget: input.budget.slice(0, 80),
        details: input.details.slice(0, 2500),
        status: 'new' as OrderStatus,
        internalNotes: '',
        createdAt: now,
        updatedAt: now,
      };
      db.orders.unshift(created);
      return created;
    });

    res.status(201).json({ order });
  });

  // Public contact form submission
  app.post('/api/contact', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`contact:${ip}`, 15, 10 * 60 * 1000)) {
      return res.status(429).json({
        error: 'تم تجاوز الحد المسموح للرسائل، يرجى المحاولة لاحقاً.',
      });
    }

    const body = req.body || {};
    const input = {
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      phone: String(body.phone || '').trim(),
      subject: String(body.subject || '').trim(),
      message: String(body.message || '').trim(),
      honeypot: String(body.honeypot || '').trim(),
    };

    const validation = validateContactForm(input, body.locale === 'en' ? 'en' : 'ar');
    if (!validation.valid) {
      return res.status(400).json({ error: 'يرجى التحقق من الحقول المطلوبة', errors: validation.errors });
    }

    const created = updateDatabase((db) => {
      const entry = {
        id: `msg-${crypto.randomUUID().slice(0, 8)}`,
        name: input.name.slice(0, 120),
        email: input.email.slice(0, 140),
        phone: input.phone.slice(0, 40),
        subject: (input.subject || 'استفسار عام').slice(0, 160),
        message: input.message.slice(0, 2500),
        createdAt: new Date().toISOString(),
      };
      db.messages.unshift(entry);
      return entry;
    });

    res.status(201).json({ message: created });
  });

  // Admin auth status (never leaks secret or hashes)
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPass = getEnvPasscode();
    const db = loadDatabase();
    if (envPass.length > 0) {
      return res.json({
        configured: true,
        source: 'env',
        adminEmail: db.adminAuth.adminEmail,
      });
    }
    if (db.adminAuth.passwordHash && db.adminAuth.salt) {
      return res.json({
        configured: true,
        source: 'claimed',
        adminEmail: db.adminAuth.adminEmail,
      });
    }
    return res.json({
      configured: false,
      source: 'unclaimed',
      adminEmail: null,
    });
  });

  // One-time first-run admin setup (locks permanently once claimed or if ADMIN_PASSCODE is set)
  app.post('/api/admin/bootstrap', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`bootstrap:${ip}`, 10, 15 * 60 * 1000)) {
      return res.status(429).json({ error: 'Too many attempts. Please wait.' });
    }

    if (getEnvPasscode().length > 0) {
      return res.status(403).json({
        error: 'Admin passcode is managed via server environment configuration.',
      });
    }

    const password = String(req.body?.password || '');
    const adminEmail = String(req.body?.email || 'admin@aifuturemarketing.local').trim();

    if (password.length < 8) {
      return res.status(400).json({
        error: 'يجب أن تتكون كلمة المرور الإدارية من 8 أحرف على الأقل.',
      });
    }

    let alreadyClaimed = false;
    updateDatabase((db) => {
      if (db.adminAuth.passwordHash && db.adminAuth.salt) {
        alreadyClaimed = true;
        return;
      }
      const salt = crypto.randomBytes(16).toString('hex');
      const derived = crypto.scryptSync(password, salt, 64).toString('hex');
      db.adminAuth = {
        passwordHash: derived,
        salt,
        adminEmail: adminEmail.slice(0, 140),
        claimedAt: new Date().toISOString(),
      };
    });

    if (alreadyClaimed) {
      return res.status(403).json({
        error: 'تم إعداد حساب الإدارة مسبقاً. يرجى تسجيل الدخول.',
      });
    }

    const token = signAdminToken(adminEmail);
    res.status(201).json({ token, adminEmail });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`login:${ip}`, 12, 10 * 60 * 1000)) {
      return res.status(429).json({
        error: 'محاولات دخول متكررة، يرجى الانتظار عدة دقائق.',
      });
    }

    const password = String(req.body?.password || '');
    if (!password) {
      return res.status(400).json({ error: 'يرجى إدخال كلمة المرور.' });
    }

    const envPass = getEnvPasscode();
    const db = loadDatabase();

    let authenticated = false;
    if (envPass.length > 0) {
      authenticated = crypto.timingSafeEqual(
        sha256Buffer(password),
        sha256Buffer(envPass),
      );
    } else if (db.adminAuth.passwordHash && db.adminAuth.salt) {
      const candidate = crypto.scryptSync(password, db.adminAuth.salt, 64);
      const expected = Buffer.from(db.adminAuth.passwordHash, 'hex');
      if (candidate.length === expected.length) {
        authenticated = crypto.timingSafeEqual(candidate, expected);
      }
    } else {
      return res.status(400).json({
        error: 'لم يتم تهيئة كلمة مرور الإدارة بعد.',
      });
    }

    if (!authenticated) {
      return res.status(401).json({ error: 'كلمة المرور غير صحيحة.' });
    }

    const email = db.adminAuth.adminEmail || 'admin@aifuturemarketing.local';
    const token = signAdminToken(email);
    res.json({ token, adminEmail: email });
  });

  // Protected Admin Overview
  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const db = loadDatabase();
    const stats = computeDashboardStats(db.analytics.totalVisits, db.orders);
    res.json({
      stats,
      orders: db.orders,
      messages: db.messages,
      services: [...db.services].sort((a, b) => a.order - b.order),
      portfolio: db.portfolio,
      faqs: [...db.faqs].sort((a, b) => a.order - b.order),
      testimonials: db.testimonials,
      articles: db.articles,
      contactSettings: db.contactSettings,
      siteContent: db.siteContent,
    });
  });

  // Protected Image Upload (base64 data URL -> safe local file under data/uploads)
  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    const dataUrl = String(req.body?.dataUrl || '');
    const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      return res.status(400).json({
        error: 'صيغة الصورة غير مدعومة. يرجى رفع صورة PNG أو JPG أو WebP.',
      });
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 4 * 1024 * 1024) {
      return res.status(400).json({ error: 'حجم الصورة يتجاوز الحد الأقصى (4 ميجابايت).' });
    }

    const filename = `asset-${crypto.randomUUID()}.${ext}`;
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
      return res.status(400).json({ error: 'مسار غير صالح.' });
    }
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
    fs.writeFileSync(resolved, buffer);
    res.status(201).json({ url: `/uploads/${filename}` });
  });

  // Services CRUD
  app.post('/api/admin/services', requireAdmin, (req, res) => {
    const body = req.body as Partial<AgencyService>;
    if (!body.title?.ar || !body.shortDescription?.ar) {
      return res.status(400).json({ error: 'يرجى إدخال عنوان ووصف الخدمة.' });
    }
    const created = updateDatabase((db) => {
      const slugBase = slugifyTitle(body.slug || body.title?.en || body.title?.ar || 'service');
      const item: AgencyService = {
        id: `srv-${crypto.randomUUID().slice(0, 8)}`,
        slug: slugBase,
        categoryId: body.categoryId || 'digital-marketing',
        order: Number(body.order) || db.services.length + 1,
        title: {
          ar: body.title?.ar || '',
          en: body.title?.en || body.title?.ar || '',
        },
        shortDescription: {
          ar: body.shortDescription?.ar || '',
          en: body.shortDescription?.en || body.shortDescription?.ar || '',
        },
        fullDescription: {
          ar: body.fullDescription?.ar || body.shortDescription?.ar || '',
          en: body.fullDescription?.en || body.shortDescription?.en || '',
        },
        deliverables: {
          ar: Array.isArray(body.deliverables?.ar) ? body.deliverables.ar : [],
          en: Array.isArray(body.deliverables?.en) ? body.deliverables.en : [],
        },
        startingPrice: String(body.startingPrice || 'حسب نطاق المشروع'),
        timeline: {
          ar: body.timeline?.ar || 'حسب المتطلبات',
          en: body.timeline?.en || 'Custom Timeline',
        },
        imageUrl: String(
          body.imageUrl || '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        ),
        featured: body.featured ?? true,
      };
      db.services.push(item);
      return item;
    });
    res.status(201).json({ service: created });
  });

  app.put('/api/admin/services/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const body = req.body as Partial<AgencyService>;
    const updated = updateDatabase((db) => {
      const idx = db.services.findIndex((s) => s.id === id);
      if (idx === -1) return null;
      db.services[idx] = {
        ...db.services[idx],
        ...body,
        id,
      };
      return db.services[idx];
    });
    if (!updated) return res.status(404).json({ error: 'الخدمة غير موجودة' });
    res.json({ service: updated });
  });

  app.delete('/api/admin/services/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.services.length;
      db.services = db.services.filter((s) => s.id !== id);
      return db.services.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'الخدمة غير موجودة' });
    res.json({ ok: true });
  });

  // Portfolio CRUD
  app.post('/api/admin/portfolio', requireAdmin, (req, res) => {
    const body = req.body as Partial<PortfolioProject>;
    if (!body.title?.ar || !body.categoryId) {
      return res.status(400).json({ error: 'يرجى إدخال عنوان المشروع والتصنيف.' });
    }
    const created = updateDatabase((db) => {
      const item: PortfolioProject = {
        id: `prj-${crypto.randomUUID().slice(0, 8)}`,
        slug: slugifyTitle(body.slug || body.title?.en || body.title?.ar || 'project'),
        categoryId: body.categoryId!,
        clientName: {
          ar: body.clientName?.ar || 'مشروع جديد',
          en: body.clientName?.en || body.clientName?.ar || 'New Client',
        },
        serviceType: {
          ar: body.serviceType?.ar || 'حلول رقمية',
          en: body.serviceType?.en || body.serviceType?.ar || 'Digital Solution',
        },
        title: {
          ar: body.title?.ar || '',
          en: body.title?.en || body.title?.ar || '',
        },
        shortDescription: {
          ar: body.shortDescription?.ar || '',
          en: body.shortDescription?.en || body.shortDescription?.ar || '',
        },
        fullDescription: {
          ar: body.fullDescription?.ar || body.shortDescription?.ar || '',
          en: body.fullDescription?.en || body.shortDescription?.en || '',
        },
        coverImage: String(
          body.coverImage || '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
        ),
        galleryImages:
          Array.isArray(body.galleryImages) && body.galleryImages.length > 0
            ? body.galleryImages
            : [
                String(
                  body.coverImage ||
                    '/src/assets/images/portfolio_web_platform_1796258885704.jpg',
                ),
              ],
        liveUrl: String(body.liveUrl || ''),
        isSampleShowcase: Boolean(body.isSampleShowcase),
        createdAt: new Date().toISOString(),
      };
      db.portfolio.unshift(item);
      return item;
    });
    res.status(201).json({ project: created });
  });

  app.put('/api/admin/portfolio/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const body = req.body as Partial<PortfolioProject>;
    const updated = updateDatabase((db) => {
      const idx = db.portfolio.findIndex((p) => p.id === id);
      if (idx === -1) return null;
      db.portfolio[idx] = {
        ...db.portfolio[idx],
        ...body,
        id,
      };
      return db.portfolio[idx];
    });
    if (!updated) return res.status(404).json({ error: 'المشروع غير موجود' });
    res.json({ project: updated });
  });

  app.delete('/api/admin/portfolio/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.portfolio.length;
      db.portfolio = db.portfolio.filter((p) => p.id !== id);
      return db.portfolio.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'المشروع غير موجود' });
    res.json({ ok: true });
  });

  // Orders Management
  app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const status = req.body?.status as OrderStatus | undefined;
    const internalNotes =
      typeof req.body?.internalNotes === 'string' ? req.body.internalNotes : undefined;

    if (status && !VALID_ORDER_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'حالة الطلب غير صالحة' });
    }

    const updated = updateDatabase((db) => {
      const idx = db.orders.findIndex((o) => o.id === id);
      if (idx === -1) return null;
      db.orders[idx] = {
        ...db.orders[idx],
        ...(status ? { status } : {}),
        ...(internalNotes !== undefined ? { internalNotes: internalNotes.slice(0, 2000) } : {}),
        updatedAt: new Date().toISOString(),
      };
      return db.orders[idx];
    });
    if (!updated) return res.status(404).json({ error: 'الطلب غير موجود' });
    res.json({ order: updated });
  });

  app.delete('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.orders.length;
      db.orders = db.orders.filter((o) => o.id !== id);
      return db.orders.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'الطلب غير موجود' });
    res.json({ ok: true });
  });

  app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.messages.length;
      db.messages = db.messages.filter((m) => m.id !== id);
      return db.messages.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'الرسالة غير موجودة' });
    res.json({ ok: true });
  });

  // Site Content & Contact Settings
  app.put('/api/admin/content', requireAdmin, (req, res) => {
    const updated = updateDatabase((db) => {
      db.siteContent = {
        ...db.siteContent,
        ...req.body,
      };
      return db.siteContent;
    });
    res.json({ siteContent: updated });
  });

  app.put('/api/admin/contact-settings', requireAdmin, (req, res) => {
    const updated = updateDatabase((db) => {
      db.contactSettings = {
        ...db.contactSettings,
        ...req.body,
      };
      return db.contactSettings;
    });
    res.json({ contactSettings: updated });
  });

  // FAQs CRUD
  app.post('/api/admin/faqs', requireAdmin, (req, res) => {
    const body = req.body as Partial<FaqItem>;
    if (!body.question?.ar || !body.answer?.ar) {
      return res.status(400).json({ error: 'يرجى إدخال السؤال والإجابة.' });
    }
    const created = updateDatabase((db) => {
      const item: FaqItem = {
        id: `faq-${crypto.randomUUID().slice(0, 8)}`,
        order: Number(body.order) || db.faqs.length + 1,
        question: {
          ar: body.question?.ar || '',
          en: body.question?.en || body.question?.ar || '',
        },
        answer: {
          ar: body.answer?.ar || '',
          en: body.answer?.en || body.answer?.ar || '',
        },
      };
      db.faqs.push(item);
      return item;
    });
    res.status(201).json({ faq: created });
  });

  app.put('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const updated = updateDatabase((db) => {
      const idx = db.faqs.findIndex((f) => f.id === id);
      if (idx === -1) return null;
      db.faqs[idx] = { ...db.faqs[idx], ...req.body, id };
      return db.faqs[idx];
    });
    if (!updated) return res.status(404).json({ error: 'السؤال غير موجود' });
    res.json({ faq: updated });
  });

  app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.faqs.length;
      db.faqs = db.faqs.filter((f) => f.id !== id);
      return db.faqs.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'السؤال غير موجود' });
    res.json({ ok: true });
  });

  // Testimonials CRUD
  app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
    const body = req.body as Partial<TestimonialItem>;
    if (!body.authorName?.ar || !body.quote?.ar) {
      return res.status(400).json({ error: 'يرجى إدخال اسم العميل ونص التقييم.' });
    }
    const created = updateDatabase((db) => {
      const item: TestimonialItem = {
        id: `test-${crypto.randomUUID().slice(0, 8)}`,
        authorName: {
          ar: body.authorName?.ar || '',
          en: body.authorName?.en || body.authorName?.ar || '',
        },
        role: {
          ar: body.role?.ar || 'عميل',
          en: body.role?.en || body.role?.ar || 'Client',
        },
        company: {
          ar: body.company?.ar || '',
          en: body.company?.en || body.company?.ar || '',
        },
        quote: {
          ar: body.quote?.ar || '',
          en: body.quote?.en || body.quote?.ar || '',
        },
        rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
        isSampleShowcase: Boolean(body.isSampleShowcase),
      };
      db.testimonials.unshift(item);
      return item;
    });
    res.status(201).json({ testimonial: created });
  });

  app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const updated = updateDatabase((db) => {
      const idx = db.testimonials.findIndex((t) => t.id === id);
      if (idx === -1) return null;
      db.testimonials[idx] = { ...db.testimonials[idx], ...req.body, id };
      return db.testimonials[idx];
    });
    if (!updated) return res.status(404).json({ error: 'التقييم غير موجود' });
    res.json({ testimonial: updated });
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.testimonials.length;
      db.testimonials = db.testimonials.filter((t) => t.id !== id);
      return db.testimonials.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'التقييم غير موجود' });
    res.json({ ok: true });
  });

  // Blog Articles CRUD
  app.post('/api/admin/articles', requireAdmin, (req, res) => {
    const body = req.body as Partial<BlogArticle>;
    if (!body.title?.ar || !body.content?.ar) {
      return res.status(400).json({ error: 'يرجى إدخال عنوان ومحتوى المقال.' });
    }
    const created = updateDatabase((db) => {
      const item: BlogArticle = {
        id: `art-${crypto.randomUUID().slice(0, 8)}`,
        slug: slugifyTitle(body.slug || body.title?.en || body.title?.ar || 'article'),
        title: {
          ar: body.title?.ar || '',
          en: body.title?.en || body.title?.ar || '',
        },
        excerpt: {
          ar: body.excerpt?.ar || body.content?.ar?.slice(0, 140) || '',
          en: body.excerpt?.en || body.content?.en?.slice(0, 140) || '',
        },
        content: {
          ar: body.content?.ar || '',
          en: body.content?.en || body.content?.ar || '',
        },
        category: {
          ar: body.category?.ar || 'التسويق الرقمي',
          en: body.category?.en || 'Digital Marketing',
        },
        readTimeMinutes: Number(body.readTimeMinutes) || 4,
        publishedAt: new Date().toISOString().slice(0, 10),
        coverImage: String(
          body.coverImage || '/src/assets/images/hero_agency_showcase_1796258883622.jpg',
        ),
      };
      db.articles.unshift(item);
      return item;
    });
    res.status(201).json({ article: created });
  });

  app.delete('/api/admin/articles/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const deleted = updateDatabase((db) => {
      const before = db.articles.length;
      db.articles = db.articles.filter((a) => a.id !== id);
      return db.articles.length < before;
    });
    if (!deleted) return res.status(404).json({ error: 'المقال غير موجود' });
    res.json({ ok: true });
  });

  // Vite dev middleware or static dist serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI FUTURE MARKETING server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
