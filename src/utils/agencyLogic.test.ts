import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  computeDashboardStats,
  filterOrdersByStatus,
  filterPortfolioProjects,
  pickLocale,
  sanitizeExternalUrl,
  validateContactForm,
  validateServiceRequest,
} from './agencyLogic';
import { createInitialDatabase } from '../data/seedData';

test('validateServiceRequest rejects empty fields and honeypot spam', () => {
  const emptyResult = validateServiceRequest({
    clientName: '',
    companyName: '',
    phone: '123',
    email: 'invalid-email',
    serviceId: '',
    budget: '',
    details: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.clientName);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.serviceId);
  assert.ok(emptyResult.errors.budget);
  assert.ok(emptyResult.errors.details);

  const spamResult = validateServiceRequest({
    clientName: 'Ahmed',
    companyName: 'Test Co',
    phone: '+201001234567',
    email: 'ahmed@example.com',
    serviceId: 'srv-web-development',
    budget: '$1000 - $3000',
    details: 'We need a complete e-commerce website with admin dashboard.',
    honeypot: 'http://spam.example',
  });
  assert.equal(spamResult.valid, false);
  assert.ok(spamResult.errors.honeypot);
});

test('validateServiceRequest accepts complete valid payload', () => {
  const validResult = validateServiceRequest({
    clientName: 'سارة محمد',
    companyName: 'شركة النخبة',
    phone: '+201001234567',
    email: 'sara@company.example',
    serviceId: 'srv-digital-marketing',
    budget: '1000 - 3000 دولار',
    details: 'نحتاج إلى إدارة حملات Meta Ads وGoogle Ads مع خطة محتوى شهرية.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('validateContactForm enforces valid email, phone, and message', () => {
  const bad = validateContactForm({
    name: 'A',
    email: 'bad',
    phone: 'abc',
    subject: 'Test',
    message: 'hi',
  });
  assert.equal(bad.valid, false);

  const ok = validateContactForm({
    name: 'Karim Ali',
    email: 'karim@example.com',
    phone: '+971501234567',
    subject: 'Consultation',
    message: 'Interested in AI workflow automation for our sales team.',
  });
  assert.equal(ok.valid, true);
});

test('buildWhatsAppUrl strips formatting and encodes message', () => {
  const url = buildWhatsAppUrl('+20 100-555-1234', 'مرحباً AI FUTURE MARKETING');
  assert.ok(url.startsWith('https://wa.me/201005551234?text='));
  assert.ok(url.includes(encodeURIComponent('مرحباً AI FUTURE MARKETING')));
});

test('sanitizeExternalUrl blocks javascript: and data: schemes', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('data:text/html,<script>'), '');
  assert.equal(sanitizeExternalUrl('https://example.com/work'), 'https://example.com/work');
});

test('filterPortfolioProjects filters by category and search query', () => {
  const db = createInitialDatabase();
  const ecommerceOnly = filterPortfolioProjects(db.portfolio, 'ecommerce');
  assert.equal(ecommerceOnly.length, 1);
  assert.equal(ecommerceOnly[0].categoryId, 'ecommerce');

  const queryMatch = filterPortfolioProjects(db.portfolio, 'all', 'identity');
  assert.ok(queryMatch.length >= 1);
});

test('computeDashboardStats computes conversion rate and top services accurately', () => {
  const db = createInitialDatabase();
  const sampleOrders = [
    {
      id: 'ord-1',
      clientName: 'Client A',
      companyName: 'Co A',
      phone: '+201001112233',
      email: 'a@example.com',
      serviceId: 'srv-web-development',
      serviceTitle: 'تطوير المواقع',
      budget: '$2000',
      details: 'Website project',
      status: 'new' as const,
      internalNotes: '',
      createdAt: '2026-12-01T10:00:00Z',
      updatedAt: '2026-12-01T10:00:00Z',
    },
    {
      id: 'ord-2',
      clientName: 'Client B',
      companyName: 'Co B',
      phone: '+201001112244',
      email: 'b@example.com',
      serviceId: 'srv-web-development',
      serviceTitle: 'تطوير المواقع',
      budget: '$3000',
      details: 'Store project',
      status: 'completed' as const,
      internalNotes: 'Done',
      createdAt: '2026-12-01T12:00:00Z',
      updatedAt: '2026-12-02T12:00:00Z',
    },
  ];
  const stats = computeDashboardStats(200, sampleOrders);
  assert.equal(stats.totalVisits, 200);
  assert.equal(stats.totalOrders, 2);
  assert.equal(stats.newOrders, 1);
  assert.equal(stats.completedOrders, 1);
  assert.equal(stats.conversionRate, 1);
  assert.equal(stats.topServices[0].serviceTitle, 'تطوير المواقع');
  assert.equal(stats.topServices[0].count, 2);

  assert.equal(filterOrdersByStatus(sampleOrders, 'new').length, 1);
  assert.equal(pickLocale({ ar: 'عربي', en: 'English' }, 'en'), 'English');
});
