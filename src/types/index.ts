export interface SiteConfig {
  name: string;
  shortName: string;
  university: string;
  tagline: string;
  description: string;
  hero: {
    headline: string;
    subheadline: string;
    primaryCTA: { text: string; href: string };
    secondaryCTA: { text: string; href: string };
  };
  social: {
    discord: string;
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    email: string;
  };
  contact: {
    address: string;
    office: string;
  };
  brand: {
    primaryColor: string;
    primaryColorDark: string;
    primaryColorLight: string;
  };
}

export interface ContactItem {
  id: string;
  type: 'email' | 'whatsapp' | 'discord' | 'location';
  label: string;
  value: string;
  link: string;
  description: string;
}

export interface ContactsData {
  support: ContactItem[];
}

export interface Sponsor {
  name: string;
  logo: string;
  website: string;
  description: string;
}

export interface SponsorTier {
  name: string;
  color: string;
  sponsors: Sponsor[];
}

export interface SponsorsData {
  tiers: SponsorTier[];
}

export interface EventResource {
  title: string;
  url: string;
  type: 'pdf' | 'video' | 'github' | 'link';
}

export interface Event {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  time: string;
  location: string;
  category: 'Hackathon' | 'Talk' | 'Workshop' | 'Social' | 'Game Jam' | 'Career' | 'AGM' | 'Other';
  description: string;
  longDescription: string;
  image: string;
  rsvpLink: string;
  capacity: number;
  tags: string[];
  resources: EventResource[];
  organizers: string[];
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface WorkshopResource {
  title: string;
  url: string;
  type: 'pdf' | 'video' | 'github' | 'link';
}

export interface Workshop {
  slug: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  category: 'Workshop';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  longDescription: string;
  image: string;
  registrationLink: string;
  capacity: number;
  instructor: string;
  tags: string[];
  resources: WorkshopResource[];
  series?: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface ExecutiveSocial {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  email?: string;
}

export interface Executive {
  id: string;
  name: string;
  role: string;
  pronouns: string;
  bio: string;
  photo: string;
  social: ExecutiveSocial;
  order: number;
}

export interface ExecutivesData {
  academicYear: string;
  executives: Executive[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface EtcLabEquipment {
  slug: string;
  name: string;
  category?: string;
  model?: string;
  serialNo?: string;
  quantity: number;
  location?: string;
  tagRef?: string;
  description?: string;
  remark?: string;
  isConsumable?: 'YES' | 'NO' | 'yes' | 'no' | boolean;
  image?: string;
  status?: 'available' | 'in-use' | 'maintenance' | 'retired';
  assignedTo?: string;
  purchaseDate?: string;
  condition?: 'new' | 'good' | 'fair' | 'needs-repair';
}

export type EtcLabCategory = 
  | 'Robotics & AI'
  | '3D Printing'
  | 'VR/AR'
  | 'Electronics & Prototyping'
  | 'Tools & Consumables'
  | 'Sensors & Modules'
  | 'Components & Parts'
  | 'Furniture & Infrastructure'
  | 'Displays & Visuals'
  | 'Other';