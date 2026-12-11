import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type {
  SiteConfig,
  ContactsData,
  SponsorsData,
  Event,
  Workshop,
  ExecutivesData,
  EtcLabEquipment,
  EtcLabCategory,
} from '@/types';

const contentDir = path.join(process.cwd(), 'content');

function readJsonFile<T>(filePath: string): T {
  const fullPath = path.join(contentDir, filePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${fullPath}`);
  }
  const fileContent = fs.readFileSync(fullPath, 'utf-8');
  return JSON.parse(fileContent) as T;
}

function readDirJsonFiles<T>(dirPath: string): T[] {
  const fullPath = path.join(contentDir, dirPath);
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  const files = fs.readdirSync(fullPath).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const fileContent = fs.readFileSync(path.join(fullPath, file), 'utf-8');
    return JSON.parse(fileContent) as T;
  });
}

export function getSiteConfig(): SiteConfig {
  return readJsonFile<SiteConfig>('site.json');
}

export function getContacts(): ContactsData {
  return readJsonFile<ContactsData>('contacts.json');
}

export function getSponsors(): SponsorsData {
  return readJsonFile<SponsorsData>('sponsors.json');
}

export function getAllEvents(): Event[] {
  const events = readDirJsonFiles<Event>('events');
  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getUpcomingEvents(): Event[] {
  const now = new Date();
  return getAllEvents().filter((e) => new Date(e.date) >= now && e.status !== 'cancelled');
}

export function getPastEvents(): Event[] {
  const now = new Date();
  return getAllEvents().filter((e) => new Date(e.date) < now || e.status === 'completed');
}

export function getEventBySlug(slug: string): Event | null {
  const events = getAllEvents();
  return events.find((e) => e.slug === slug) || null;
}

export function getAllWorkshops(): Workshop[] {
  const workshops = readDirJsonFiles<Workshop>('workshops');
  return workshops.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getUpcomingWorkshops(): Workshop[] {
  const now = new Date();
  return getAllWorkshops().filter((w) => new Date(w.date) >= now && w.status !== 'cancelled');
}

export function getPastWorkshops(): Workshop[] {
  const now = new Date();
  return getAllWorkshops().filter((w) => new Date(w.date) < now || w.status === 'completed');
}

export function getWorkshopBySlug(slug: string): Workshop | null {
  const workshops = getAllWorkshops();
  return workshops.find((w) => w.slug === slug) || null;
}

export function getExecutives(academicYear?: string): ExecutivesData {
  if (academicYear) {
    try {
      return readJsonFile<ExecutivesData>(`executives/${academicYear}.json`);
    } catch {
      return getExecutives(); // fallback to latest
    }
  }
  // Get the most recent executive file
  const execDir = path.join(contentDir, 'executives');
  if (!fs.existsSync(execDir)) {
    return { academicYear: '', executives: [] };
  }
  const files = fs.readdirSync(execDir).filter((f) => f.endsWith('.json')).sort().reverse();
  if (files.length === 0) {
    return { academicYear: '', executives: [] };
  }
  return readJsonFile<ExecutivesData>(`executives/${files[0]}`);
}

export function getAllExecutiveYears(): string[] {
  const execDir = path.join(contentDir, 'executives');
  if (!fs.existsSync(execDir)) return [];
  return fs
    .readdirSync(execDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace('.json', ''))
    .sort()
    .reverse();
}

export function getEventsByCategory(category: Event['category']): Event[] {
  return getAllEvents().filter((e) => e.category === category);
}

export function getWorkshopsBySeries(series: string): Workshop[] {
  return getAllWorkshops().filter((w) => w.series === series);
}

export function getEtcLabEquipment(): EtcLabEquipment[] {
  const equipment = readDirJsonFiles<EtcLabEquipment>('etc-lab');
  return equipment.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
}

export function getEtcLabCategories(): EtcLabCategory[] {
  const equipment = getEtcLabEquipment();
  const categories = new Set<string>();
  equipment.forEach((item) => {
    // This will be categorized client-side based on name/model
    // But we can also store explicit categories in the data
    if (item.category) categories.add(item.category);
  });
  return Array.from(categories).sort() as EtcLabCategory[];
}