# Bijoy.dev — Portfolio Website

A professional, dark-themed portfolio for **A H M Fazle Rabbi (Bijoy)**, built with Next.js 14 App Router, Tailwind CSS, Framer Motion, Cloudinary, and EmailJS.

---

## ✨ Features

- **Hero Section** — Animated profile with cyan/purple neon glow, floating badges, particle canvas
- **Experience Timeline** — Fetched from API with mock fallback; type-color badges
- **Projects Grid** — Filterable by category, image support via Cloudinary
- **Services & Pricing** — 3 tier cards (Frontend / Backend / UI/UX) linked to EmailJS contact form
- **Education** — Clean timeline + certifications panel
- **Achievements** — Image cards with Cloudinary upload support
- **Contact Form** — EmailJS integration, pre-filled from service selection
- **Admin Panel** — Protected, glassmorphism UI; full CRUD for Experiences, Projects, Achievements
- **API Routes** — `NextResponse` handlers ready for MongoDB (mock data fallback included)

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Same as above (client-side) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_ADMIN_SECRET` | Admin panel password (default: `bijoy2024`) |

> **Without MongoDB**, the site uses built-in mock data — fully functional for demo purposes.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)
Default password: `bijoy2024` (change via `NEXT_PUBLIC_ADMIN_SECRET`)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.js              # Root layout + Toaster
│   ├── page.js                # Home page (all sections)
│   ├── contact/page.js        # Standalone contact page
│   ├── admin/
│   │   ├── layout.js          # Admin layout + auth guard + sidebar
│   │   ├── page.js            # Dashboard overview
│   │   ├── experiences/page.js
│   │   ├── projects/page.js
│   │   └── achievements/page.js
│   └── api/
│       ├── experiences/route.js
│       ├── experiences/[id]/route.js
│       ├── projects/route.js
│       ├── projects/[id]/route.js
│       ├── achievements/route.js
│       ├── achievements/[id]/route.js
│       └── upload/route.js    # Cloudinary image upload
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── admin/
│   │   └── CrudPanel.jsx      # Reusable CRUD UI
│   └── sections/
│       ├── HeroSection.jsx
│       ├── ExperienceSection.jsx
│       ├── ProjectsSection.jsx
│       ├── ServicesSection.jsx
│       ├── EducationSection.jsx
│       ├── AchievementsSection.jsx
│       └── ContactSection.jsx
├── lib/
│   ├── mongodb.js             # DB connection with caching
│   ├── models.js              # Mongoose schemas
│   └── mockData.js            # Fallback data (no DB needed)
└── styles/
    └── globals.css            # Custom CSS vars, glass, neon utilities
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| `--cyan` | `#00e5ff` |
| `--purple` | `#bf00ff` |
| `--bg-primary` | `#020408` |
| `--font-display` | Syne |
| `--font-body` | DM Sans |
| `--font-mono` | JetBrains Mono |

CSS utilities: `.glass-card`, `.gradient-text`, `.neon-cyan`, `.neon-purple`, `.tech-badge`, `.section-tag`, `.btn-primary`, `.btn-outline`, `.input-dark`

---

## ☁️ EmailJS Setup

1. Create account at [emailjs.com](https://emailjs.com)
2. Add an **Email Service** (Gmail recommended)
3. Create a **Template** with these variables:
   - `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{service_requested}}`
4. Copy Service ID, Template ID, and Public Key into `.env.local`

---

## 🌐 Deployment (Vercel)

```bash
npx vercel
```

Add all `.env.local` variables in Vercel project settings → Environment Variables.

---

## 🔒 Admin Panel Security

The current admin auth uses `sessionStorage` + a plain password — suitable for a personal portfolio. For production hardening, replace with:
- **NextAuth.js** with credentials provider
- **Middleware-based** route protection using JWT

---

Built with ❤️ by A H M Fazle Rabbi (Bijoy)
