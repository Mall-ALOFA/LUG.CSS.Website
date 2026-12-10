# LUG CSS Website

The official website of the **Computer Science Society (CSS)** at **Lancaster University Ghana**.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Decap CMS** (visual content editor).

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

### Content Management (Decap CMS)
1. Start the dev server: `npm run dev`
2. Visit [http://localhost:3000/admin](http://localhost:3000/admin)
3. Click "Login with GitHub" (requires repo access)
4. Edit content visually — changes save as JSON in `/content`

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── events/            # Events list & detail pages
│   ├── workshops/         # Workshops list & detail pages
│   ├── executives/        # Executive committee page
│   ├── contact/           # Contact & support page
│   ├── documents/         # Documents & resources page
│   └── admin/             # Decap CMS admin (git-gateway)
├── components/
│   ├── ui/                # Reusable UI components (Button, Card, Badge, Logo)
│   ├── layout/            # Header, Footer
│   └── sections/          # Page sections (Hero, EventCard, etc.)
├── lib/
│   ├── content.ts         # Content loading utilities (reads JSON from /content)
│   └── utils.ts           # Helper functions
├── types/
│   └── index.ts           # TypeScript interfaces
content/                   # Editable content (managed by Decap CMS)
├── site.json              # Site config, hero, social links, branding
├── contacts.json          # Support contacts (email, WhatsApp, Discord, location)
├── sponsors.json          # Sponsor tiers and sponsors
├── events/                # Individual event JSON files
├── workshops/             # Individual workshop JSON files
└── executives/            # Executive committee per academic year
public/
├── admin/                 # Decap CMS config & entry point
├── images/                # Static images (logo, events, workshops, exec photos)
└── favicon.ico
```

## ✨ Features

- **Visual CMS**: Decap CMS at `/admin` — edit content without code
- **Git-based**: All content stored as JSON in repo (version controlled)
- **No Database**: Zero backend costs, deploys to Vercel free tier
- **Responsive**: Mobile-first design with Tailwind CSS
- **Accessible**: WCAG 2.1 AA compliant
- **Type-Safe**: Full TypeScript with generated types
- **Fast**: Static generation + ISR for optimal performance

## 🎨 Customization

### Brand Colors
Edit `content/site.json` → `brand` section, or use Decap CMS > Site Configuration.

Primary colors (from logo):
- Primary: `#1E40AF` (blue)
- Primary Dark: `#1E3A8A`
- Primary Light: `#3B82F6`

### Logo
Replace `public/images/logo.jpg` with your vectorized SVG logo (recommended: `logo.svg`).

### Content Editing
All editable content is in `/content`:
- **Events**: Add/edit in Decap CMS > Events, or create JSON in `content/events/`
- **Workshops**: Decap CMS > Workshops, or `content/workshops/`
- **Executives**: Decap CMS > Executive Committee, or `content/executives/`
- **Contacts**: Decap CMS > Contact & Support, or `content/contacts.json`
- **Sponsors**: Decap CMS > Sponsors, or `content/sponsors.json`
- **Site Config**: Decap CMS > Site Configuration, or `content/site.json`

## 🌐 Deployment (Vercel)

### 1. Push to GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and import the repository
2. Vercel auto-detects Next.js — no config needed
3. Add environment variables (if needed):
   - `NEXT_PUBLIC_SITE_URL` = your production URL
4. Deploy!

### 3. Configure Decap CMS (Git Gateway)
1. In Vercel dashboard, go to **Settings > Environment Variables**
2. Add GitHub OAuth credentials (see below)
3. Redeploy

### GitHub OAuth for Decap CMS
1. Go to GitHub > Settings > Developer settings > OAuth Apps > New OAuth App
3. Application name: `LUG CMS`
4. Homepage URL: `https://your-site.vercel.app`
5. Authorization callback URL: `https://api.netlify.com/auth/done`
6. Copy **Client ID** and **Client Secret**
7. In Netlify (or Vercel), enable **Identity > Git Gateway** and add credentials

**Alternative**: Use Netlify for hosting (has built-in Git Gateway) or configure GitHub OAuth directly.

## 📝 Content Guide for Executives

### Adding an Event
1. Go to `/admin` > Events > "New Event"
2. Fill in: Title, Date, Time, Location, Category, Description
3. Upload image (saved to `public/images/events/`)
4. Add RSVP link (Google Form, Eventbrite, etc.)
5. Set tags, resources, organizers
6. Save as Draft or Publish

### Adding a Workshop
Similar to events, but with: Duration, Level (Beginner/Intermediate/Advanced), Instructor, Series

### Updating Executives
1. Go to `/admin` > Executive Committee
2. Edit the current year or create new academic year
3. Add each member: Name, Role, Pronouns, Bio, Photo, Social links, Display Order

### Updating Contacts
Go to `/admin` > Contact & Support — add/edit email, WhatsApp, Discord, location entries.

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
- **CMS**: Decap CMS (git-gateway backend)
- **Content**: JSON files in `/content`
- **Images**: Next.js Image Optimization
- **Deployment**: Vercel (recommended) / Netlify
- **Auth**: GitHub OAuth (for CMS)

## 📄 License

MIT License — feel free to use for your own society!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a Pull Request

## 📞 Support

- **Technical Issues**: Create a GitHub Issue
- **Content Updates**: Use `/admin` (Decap CMS)
- **General Questions**: mallo.alofa@gmail.com

---

Built with Neumotron 3 Ultra 550B A55B (Nvidia) by Mall from Lancaster University Ghana
