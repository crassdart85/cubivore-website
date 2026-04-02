# Cubic Vore — Enterprise Software Solutions

Corporate website for **Cubic Vore**, a regional enterprise software company. Bilingual (English / Arabic with full RTL), built with Next.js 16, React 19, and Tailwind CSS v4.

Live: https://cubicvore.vercel.app

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve production build
```

---

## Project Structure

```
cubivore-website/
├── app/
│   ├── globals.css          # Global styles, CSS variables, animations
│   ├── layout.tsx           # Root layout — wraps LanguageProvider
│   └── page.tsx             # Page assembly — imports all sections
├── components/
│   ├── Header.tsx           # Fixed header: top bar + navbar with dropdowns
│   ├── Hero.tsx             # Full-viewport auto-sliding hero
│   ├── Services.tsx         # 4-col service cards with hover overlay
│   ├── Solutions.tsx        # 4-col solution cards
│   ├── Stats.tsx            # Parallax counter section
│   ├── Vision.tsx           # Vision text + partner carousel
│   ├── News.tsx             # Latest news (3-col)
│   ├── Careers.tsx          # Job listings
│   ├── Footer.tsx           # Multi-office footer
│   └── BackToTop.tsx        # Floating scroll-to-top button
├── context/
│   └── LanguageContext.tsx  # EN/AR toggle, RTL, localStorage persistence
└── lib/
    └── translations.ts      # All UI strings in English and Arabic
```

---

## Tech Stack

| Layer       | Technology                  |
|-------------|-----------------------------|
| Framework   | Next.js 16.1.1 (App Router) |
| UI Library  | React 19                    |
| Styling     | Tailwind CSS v4             |
| Language    | TypeScript 5                |
| Font        | Open Sans (Google Fonts)    |
| Deploy      | Vercel                      |

---

## Bilingual Support

Language is toggled via the **ع / EN** button in the top bar.

- State persisted in `localStorage` (key: `cv-lang`)
- On switch, `document.documentElement.lang` and `dir` are updated instantly
- All strings live in [lib/translations.ts](lib/translations.ts) — add new keys there for both `en` and `ar`
- RTL-specific CSS overrides use the `[dir='rtl']` selector in [app/globals.css](app/globals.css)

---

## Deployment

The site deploys to Vercel automatically on push to `main`.

Manual deploy:
```bash
vercel --prod
```
