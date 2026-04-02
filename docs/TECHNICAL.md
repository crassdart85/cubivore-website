# Cubic Vore — Technical Documentation

## Architecture

### Rendering Strategy

All pages are statically pre-rendered (SSG) at build time. Language switching is client-side only — no i18n routing is used. This keeps the site fully static and CDN-cacheable with zero server overhead.

```
Build → Static HTML per route → CDN edge cache → Client hydrates → Language context activates
```

### Language Context

[context/LanguageContext.tsx](../context/LanguageContext.tsx) is a React Context that:

1. Reads saved language from `localStorage` on mount
2. Applies `lang` and `dir` attributes to `<html>` element
3. Provides `t` (translation object), `lang`, `isRTL`, and `toggleLang` to all children

Access it in any component:
```tsx
import { useLang } from '@/context/LanguageContext';

function MyComponent() {
  const { t, isRTL, toggleLang } = useLang();
  return <p>{t.someKey}</p>;
}
```

### Adding Translations

Open [lib/translations.ts](../lib/translations.ts). Every key must exist in **both** `en` and `ar` objects:

```ts
// lib/translations.ts
en: {
  myNewKey: 'Hello',
},
ar: {
  myNewKey: 'مرحبا',
}
```

### CSS Architecture

[app/globals.css](../app/globals.css) follows this structure:

| Section | Purpose |
|---------|---------|
| `@import` | Google Fonts → Tailwind |
| `:root` | CSS custom properties (colors) |
| `@theme inline` | Exposes CSS vars to Tailwind utilities |
| Named component classes | `.btn-main`, `.service-card`, `.nav-dropdown`, etc. |
| Animations | `@keyframes fadeInUp`, `fadeInDown`, `fadeIn`, `countUp` |
| RTL overrides | `[dir='rtl']` selectors |

#### Color System

```css
--accent:       #00afd1   /* cyan — primary brand color */
--accent-hover: #0095b3
--text:         #666666   /* body text */
--heading:      #444444   /* headings */
--bg-light:     #f7f7f7   /* alternate section backgrounds */
--bg-dark:      #2c2c2c   /* footer */
```

---

## Component Reference

### Header

- Two-tier fixed header: cyan top bar + white navbar
- Navbar dropdowns are CSS hover-based (`.nav-item:hover .nav-dropdown`)
- Mobile breakpoint at 900px — hamburger replaces desktop nav
- Language toggle button calls `toggleLang()` from context

### Hero

- Cycles through 3 slides every 5 seconds via `setInterval`
- SVG cube pattern overlay rendered inline (no external assets)
- Dot indicators + mouse scroll cue
- Slide background is a CSS gradient that transitions on slide change

### Stats (Parallax Counter)

- Uses `IntersectionObserver` to trigger count-up animation when section enters viewport
- `useCountUp(target, duration, trigger)` — custom hook, increments by step every 16ms
- `background-attachment: fixed` provides the parallax scroll effect

### Vision (Partner Carousel)

- Auto-rotates through 5 partner entries every 2.5 seconds
- No external images — partner names rendered as styled text with brand colors

---

## Performance Notes

- All components are `'use client'` — hero, animations, language context all require browser APIs
- Open Sans is loaded from Google Fonts with `display=swap` to prevent FOUT
- Static export means no cold starts; all pages are CDN-cacheable
- `background-attachment: fixed` (parallax) is disabled on iOS Safari — not a bug

---

## Local Development

```bash
npm run dev     # Turbopack dev server, HMR
npm run build   # Production build (Turbopack)
npm run start   # Serve .next build locally
npx tsc --noEmit  # Type-check without emitting
```

---

## Adding a New Section

1. Create `components/MySection.tsx` with `'use client'` if it uses state/effects
2. Add all strings to both `en` and `ar` in `lib/translations.ts`
3. Import and add `<MySection />` to `app/page.tsx`
4. Add section CSS to `app/globals.css` if needed
