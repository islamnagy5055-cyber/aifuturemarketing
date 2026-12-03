import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createInitialDatabase } from '../src/data/seedData.ts';
import type { AgencyDatabase } from '../src/types/agency.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'agency-store.json');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

function ensureDirectories(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export function loadDatabase(): AgencyDatabase {
  ensureDirectories();
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialDatabase();
    saveDatabase(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AgencyDatabase>;
    const defaults = createInitialDatabase();
    return {
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : defaults.portfolio,
      orders: Array.isArray(parsed.orders) ? parsed.orders : defaults.orders,
      messages: Array.isArray(parsed.messages) ? parsed.messages : defaults.messages,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
      articles: Array.isArray(parsed.articles) ? parsed.articles : defaults.articles,
      contactSettings: parsed.contactSettings
        ? { ...defaults.contactSettings, ...parsed.contactSettings }
        : defaults.contactSettings,
      siteContent: parsed.siteContent
        ? { ...defaults.siteContent, ...parsed.siteContent }
        : defaults.siteContent,
      analytics: parsed.analytics
        ? {
            totalVisits: Number(parsed.analytics.totalVisits) || 0,
            pageViewsByPath: parsed.analytics.pageViewsByPath || {},
          }
        : defaults.analytics,
      adminAuth: parsed.adminAuth
        ? { ...defaults.adminAuth, ...parsed.adminAuth }
        : defaults.adminAuth,
    };
  } catch (err) {
    console.error('Failed to read store, resetting to defaults:', err);
    const initial = createInitialDatabase();
    saveDatabase(initial);
    return initial;
  }
}

export function saveDatabase(db: AgencyDatabase): void {
  ensureDirectories();
  const tempPath = path.resolve(DATA_DIR, `agency-store.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tempPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

export function updateDatabase<T>(updater: (db: AgencyDatabase) => T): T {
  const db = loadDatabase();
  const result = updater(db);
  saveDatabase(db);
  return result;
}
