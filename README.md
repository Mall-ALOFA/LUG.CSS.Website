# CSS Society Website — Lancaster University Ghana

The official website of the **Computer Science Society (CSS)** at **Lancaster University Ghana**.

## About the project

This repository holds the website for our society. It is a group project: society members work on it together to give the CSS a proper home online.

The website should:

- **Introduce the society**: who we are, what we do and how to join.
- **Show events and activities**: upcoming and past events, hackathons, talks and socials.
- **List workshops**: topics, dates, materials and how to register.
- **Present the executives**: photos, names, roles and short bios of the current committee.
- **Be easy to edit**: future committees must be able to update events, workshops and executives without rewriting the site.
- **Be well structured**: clean, readable code that works on phones as well as computers.

## Pages

| Page | Contents |
|------|----------|
| Home | Welcome message, highlights, next upcoming event, call to join |
| About | Society mission, history, what members get out of it |
| Events & Activities | Upcoming and past events with dates, places and photos |
| Workshops | Workshop list, descriptions, slides/resources, sign-up links |
| ETC Lab | Lab equipment inventory with categories, filtering (116+ items) |
| Executives | Committee members with photos, roles and contact links |
| Contact / Join | Email, social media links, membership form or link |

---

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**. Content managed via **JSON files** (edit on GitHub → auto-deploys to Vercel).

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── etc-lab/           # ETC Lab equipment page
│   ├── events/            # Events list & detail pages
│   ├── workshops/         # Workshops list & detail pages
│   ├── executives/        # Executive committee page
│   ├── contact/           # Contact & support page
│   ├── documents/         # Documents & resources page
│   └── admin/             # Decap CMS admin (optional)
├── components/
│   ├── ui/                # Reusable UI components (Button, Card, Badge, Logo)
│   ├── layout/            # Header, Footer
│   └── sections/          # Page sections (Hero, EventCard, etc.)
├── lib/
│   ├── content.ts         # Content loading utilities (reads JSON from /content)
│   └── utils.ts           # Helper functions
├── types/
│   └── index.ts           # TypeScript interfaces
content/                   # Editable content (JSON files)
├── site.json              # Site config, hero, social links, branding
├── contacts.json          # Support contacts (email, WhatsApp, location)
├── sponsors.json          # Sponsor tiers and sponsors
├── events/                # Individual event JSON files
├── workshops/             # Individual workshop JSON files
├── etc-lab/               # ETC Lab equipment (116+ JSON files!)
└── executives/            # Executive committee per academic year
public/
├── images/                # Static images (logo, events, workshops, exec, etc-lab)
└── favicon.ico
```

## ✨ Features

- **JSON-based Content**: Edit `.json` files on GitHub → Vercel auto-deploys in ~2 min
- **No Database**: Zero backend costs, deploys to Vercel free tier
- **Responsive**: Mobile-first design with Tailwind CSS
- **Accessible**: WCAG 2.1 AA compliant
- **Type-Safe**: Full TypeScript with generated types
- **Fast**: Static generation + ISR for optimal performance
- **ETC Lab Page**: 116+ equipment items with categories, filtering, consumable badges

## 🎨 Customization

### Brand Colors
Edit `content/site.json` → `brand` section.

Primary colors (from logo):
- Primary: `#1E40AF` (blue)
- Primary Dark: `#1E3A8A`
- Primary Light: `#3B82F6`

### Logo
Replace `public/images/logo.jpg` with your vectorized SVG logo (recommended: `logo.svg`).

### Content Editing
All editable content is in `/content` — edit JSON files directly on GitHub:

| Content | Location |
|---------|----------|
| Site config, hero, branding | `content/site.json` |
| Contacts (email, WhatsApp, office) | `content/contacts.json` |
| Sponsors | `content/sponsors.json` |
| Events | `content/events/*.json` |
| Workshops | `content/workshops/*.json` |
| **ETC Lab Equipment** | `content/etc-lab/*.json` (116 files) |
| Executives | `content/executives/2024-2025.json` |

## 🌐 Deployment (Vercel)

### 1. Push to GitHub
```bash
git add .
git commit -m "Your commit message"
git push origin main
```

### 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and import the repository
2. Vercel auto-detects Next.js — no config needed
3. Deploy!

**That's it.** Every push to `main` triggers a new deployment.

## 📝 Content Guide

### Adding an Event
1. Go to `content/events/` on GitHub
2. Click **"Add file"** → **"Create new file"**
3. Name: `YYYY-MM-DD-slug.json` (e.g., `2025-02-15-hackathon.json`)
4. Paste template (see below) → Commit
5. Live in ~2 minutes!

**Event Template:**
```json
{
  "slug": "hackathon-2025",
  "title": "CSS Hackathon 2025",
  "date": "2025-02-15",
  "time": "09:00",
  "location": "ETC Lab",
  "category": "Hackathon",
  "description": "24-hour hackathon with prizes!",
  "longDescription": "Full details here...",
  "image": "/images/events/hackathon-2025.jpg",
  "rsvpLink": "https://forms.gle/...",
  "capacity": 50,
  "tags": ["hackathon", "prizes", "team"],
  "resources": [],
  "organizers": ["president", "events-officer"],
  "status": "upcoming"
}
```

### Adding a Workshop
Same as events, but with:
```json
{
  "slug": "workshop-slug",
  "title": "Workshop Title",
  "date": "2025-02-20",
  "time": "14:00",
  "duration": "3 hours",
  "location": "CS Lab 1",
  "level": "Beginner",
  "description": "Short description",
  "longDescription": "Full details...",
  "image": "/images/workshops/workshop.jpg",
  "registrationLink": "https://forms.gle/...",
  "capacity": 30,
  "instructor": "Education Officer",
  "tags": ["tag1", "tag2"],
  "resources": [],
  "series": "Series Name (optional)",
  "status": "upcoming"
}
```

### Adding ETC Lab Equipment
1. Go to `content/etc-lab/` on GitHub
2. Click **"Add file"** → **"Create new file"**
2. Name: `equipment-slug.json`
3. Paste template → Commit

**Equipment Template:**
```json
{
  "slug": "equipment-slug",
  "name": "Equipment Name",
  "category": "Robotics & AI",  // or "3D Printing", "VR/AR", "Electronics & Prototyping", "Tools & Consumables", "Sensors & Modules", "Components & Parts", "Furniture & Infrastructure", "Displays & Visuals", "Other"
  "model": "Model Name",
  "serialNo": "SERIAL123",
  "quantity": 1,
  "location": "ETC Lab",
  "tagRef": "TAG-001",
  "description": "Description of the equipment",
  "remark": "Additional notes",
  "isConsumable": "NO",
  "image": "/images/etc-lab/photo.jpg",
  "status": "available",
  "assignedTo": "",
  "purchaseDate": "2025-01-15",
  "condition": "new"
}
```

### Updating Executives
Edit `content/executives/2024-2025.json` — add each member with name, role, pronouns, bio, photo, social links, display order.

### Updating Contacts
Edit `content/contacts.json` — add/edit email, WhatsApp, location entries.

### Adding Photos
1. Go to `public/images/events/` (or `workshops/`, `etc-lab/`, `exec/`)
2. **"Add file"** → **"Upload files"** → drag photo
3. Reference in JSON: `"/images/events/your-photo.jpg"`

## 🛠️ Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Content**: JSON files in `/content` (edit on GitHub)
- **Images**: Next.js Image Optimization
- **Deployment**: Vercel (auto-deploys on git push)

## 📄 License

MIT License — feel free to use for your own society!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a Pull Request

## 📞 Support

- **Technical Issues**: Create a GitHub Issue
- **Content Updates**: Edit JSON files on GitHub
- **General Questions**: css@lancaster.edu.gh

---

## Team

Built by **Gael Kabore, Alofa Mallory, Olayemi Olumuyi, and Lauren Djoua** at Lancaster University Ghana.