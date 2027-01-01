# Ayushman Giri — Portfolio

A premium, dark-themed single-page portfolio for **Ayushman Giri (Ayush)** — Creative Developer & Visual Storyteller.

Built with React, TypeScript, Tailwind CSS v4, Framer Motion and Vite. Every visual (project art, gallery pieces, hero orb, favicon) is bespoke inline SVG/CSS — there are no external images, icon fonts or CDN requests, so the site works fully offline and stays fast.

---

## Quick start

Requires **Node.js 22+** (or 20.19+).

```bash
npm install
npm run dev       # start the local dev server → http://localhost:5173
npm run build     # type-check (tsc --noEmit) + production build → dist/
npm run preview   # preview the production build → http://localhost:4173
```

| Script            | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Vite dev server with HMR                            |
| `npm run build`   | Type-checks, then bundles the production site       |
| `npm run preview` | Serves `dist/` locally                              |

---

## What's inside

| Section                | Highlights                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Hero**               | Exact headline/copy, availability pill, orbital SVG stage with mouse parallax, scroll cue                   |
| **Marquee**            | Areas of focus — Web Development, Motion Graphics, Video Editing, UI/UX, Creative Technology, Thumbnails     |
| **About**              | Point of view, interests, approach — no invented stats or history                                            |
| **Skills & Expertise** | 8 disciplines with honest, tool-level descriptions (no proficiency bars or certifications)                   |
| **Featured Projects**  | OURSGPT, OURSNOTES, SPIDERX, GANGSTA EDITZ — unique SVG artwork, alternating layout, case-study modal         |
| **Creative Showcase**  | Filterable masonry gallery (10 pieces, 5 categories), hover motion, accessible lightbox with ←/→ navigation  |
| **Experience & Journey** | Horizontal 4-step timeline on desktop, vertical on mobile — personal projects & practical learning only     |
| **Contact**            | "Have an idea? Let's build something." — copy-to-clipboard email, social links, validated form               |
| **Footer**             | "A little creativity goes a long way.", nav, socials, dynamic copyright, back-to-top, oversized wordmark     |

### Interactions & accessibility

- Skip-to-content link is the first tab stop; landmark regions and labelled sections throughout.
- Project case-study modal and showcase lightbox are portaled to `<body>`, trap focus, lock background scroll, close on `Esc` or backdrop click, support ←/→ keys in the lightbox, and restore focus to the trigger.
- Mobile menu locks scroll, focuses the close button, closes on `Esc`, and restores focus to the menu trigger.
- Contact form validates on submit (name, email, message), marks fields with `aria-invalid` + `aria-describedby`, focuses the first invalid field, and announces status via `aria-live`.
- `prefers-reduced-motion` turns off smooth scrolling, marquees, parallax and reveal animations.
- Tested with keyboard, at 320–1920 px widths with no horizontal overflow, and against `prefers-reduced-motion`.

### Performance & SEO

- Self-hosted variable fonts (Inter Tight, Instrument Serif, Geist Mono) bundled via Fontsource.
- All artwork is inline SVG/CSS — tiny payload, crisp at any DPR.
- Full SEO metadata in `index.html`: title, description, canonical, Open Graph, Twitter card, JSON-LD `Person`, `noscript` fallback, `theme-color`.
- `public/og-image.png` (1200×630) is a matching social share card; `public/favicon.svg`, `public/robots.txt`.

---

## Project structure

```
public/
  favicon.svg            brand favicon
  og-image.png           1200×630 social share card
  robots.txt
src/
  main.tsx               entry — fonts + styles
  App.tsx                page composition
  index.css              Tailwind v4 theme tokens, component classes, keyframes
  data/
    content.ts           ← all copy, projects, gallery items, journey steps, links
  hooks/
    useDialog.ts         focus trap, scroll lock, Esc close, focus restore
  components/
    Ambient.tsx          grain, grid, cursor aura
    Navbar.tsx           sticky nav, scroll-spy, scroll progress, mobile menu
    Hero.tsx             hero copy + orbital stage
    Marquee.tsx          focus-area marquee
    About.tsx            about + interests
    Skills.tsx           skills grid
    Projects.tsx         featured project cards
    ProjectVisuals.tsx   SVG artwork for the 4 projects
    ProjectModal.tsx     case-study dialog
    Showcase.tsx         filterable masonry gallery
    ShowcaseArt.tsx      SVG artwork for the 10 gallery pieces
    ShowcaseLightbox.tsx full-screen artwork viewer
    Journey.tsx          timeline
    Contact.tsx          contact details + form
    Footer.tsx           footer
    BrandIcons.tsx       Instagram / YouTube / GitHub icons
    ui.tsx               Reveal, SectionTag, shared easing
```

### Editing content

Almost everything lives in **`src/data/content.ts`**:

- `site` — name, role, email, socials
- `navLinks`, `marqueeItems`, `interests`, `skills`
- `projects` — title, tagline, overview, focus, approach, tags, `liveUrl` (+ optional `liveLabel` for the link text), visual theme
- `showcaseCategories`, `showcaseItems` — category, title, caption, artwork key
- `journeySteps` — number, kicker, title, body

Colours, fonts and shared classes live in the `@theme` block at the top of `src/index.css`.

---

## Before you deploy — replace the placeholders

Nothing here should be presented as real until these are swapped:

| Placeholder                                   | Where                                                   |
| --------------------------------------------- | ------------------------------------------------------- |
| `hello@ayushman.dev`                         | `src/data/content.ts` → `site.email` (and `index.html` noscript) |
| `@your-handle` / `your-handle` social URLs   | `src/data/content.ts` → `site.socials`                  |
| `https://oursgpt.example.com`, `https://oursnotes.example.com`, `https://spiderx.example.com` | `src/data/content.ts` → those projects' `liveUrl` (reserved `.example` domains). **GANGSTA EDITZ** already links to its real YouTube channel (`@GangstaEditz127`). |
| `https://example.com/` canonical              | `index.html` → `<link rel="canonical">`                 |
| `/og-image.png` social image                  | `index.html` → make `og:image` / `twitter:image` absolute after you have a live domain |
| Gallery captions & journey copy               | `src/data/content.ts` — refine with real work as it ships |

> Deployment note: after adding a real domain, update the canonical URL, use absolute URLs for `og:image` / `twitter:image`, and add the sitemap URL to `public/robots.txt`.

### Contact form

There is no backend. On a valid submit, the form opens the visitor's email app with a pre-filled `mailto:` to `hello@ayushman.dev` and shows an inline confirmation with the address as a fallback. To collect submissions server-side instead, wire `handleSubmit` in `src/components/Contact.tsx` to your form endpoint and keep the existing validation/status UI.

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8** (`@vitejs/plugin-react`)
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **Framer Motion 15**
- **lucide-react** (UI icons; brand marks are custom SVGs)
- **Fontsource** — Inter Tight (variable), Instrument Serif, Geist Mono (variable)

## Design notes

- **Palette:** ink `#070708`, panel `#0d0d10`, surface `#131317`, raised `#1a1a20`, paper `#f4f3ef`, mist `#a6a6af`, smoke `#74747f`, electric blue accent `#5b8cff` with `#93b2ff` / `#2c55e6` support.
- **Type:** Inter Tight for display/UI, Instrument Serif italic for editorial accents, Geist Mono for labels and metadata.
- **Restraint:** single accent hue, glow used sparingly, generous whitespace, artwork that is art-directed per project rather than templated.
- **No fake social proof:** no testimonials, invented metrics, job titles or dates. The journey copy focuses on projects and practical learning as described.
