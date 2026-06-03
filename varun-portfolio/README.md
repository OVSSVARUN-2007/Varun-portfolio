# Varun Oruganti — Portfolio (Next.js)

World-class developer portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
# 1. Navigate into the project
cd varun-portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and connect the repo on [vercel.com](https://vercel.com) — auto-deploys on every push.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| 3D | React Three Fiber + Drei |
| Icons | Lucide React |
| Fonts | Inter + JetBrains Mono |
| Deployment | Vercel |

## 📁 Structure

```
src/
  app/
    layout.tsx       # Root layout, metadata, fonts
    page.tsx         # Home page (all sections)
    globals.css      # Global styles, animations
  components/
    CustomCursor.tsx
    ParticlesBackground.tsx
    Navbar.tsx
    Hero.tsx
    About.tsx
    Education.tsx
    Skills.tsx
    Projects.tsx
    Experience.tsx
    Certifications.tsx
    Hackathons.tsx
    Connect.tsx
    Contact.tsx
    Footer.tsx
  lib/
    data.ts          # All content data — edit here
public/
  photo.jpeg         # Profile photo
  Varun resume - Copy.docx
```

## ✏️ Customizing Content

All text, projects, skills, and links live in **`src/lib/data.ts`** — edit that single file to update anything on the site.
