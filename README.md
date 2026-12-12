# B1X Shooting

A production-quality, single-page marketing site for **B1X Shooting** — a sports-tech platform for competitive shooters and shooting clubs in India.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, with a lazily loaded **Three.js** hero target, interactive product previews, a live founding-programme countdown, and a working monthly/yearly pricing toggle.

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Type-check only:

```bash
npm run typecheck
```

## Page structure

- Sticky nav with scroll progress, active-section state and a focus-trapped mobile menu
- Hero with a deferred, pointer-reactive 3D target (WebGL fallback included)
- Two-sided value split for athletes and clubs
- Three feature deep-dives with working product previews:
  - Interactive series log with per-series shot-group plots
  - Club range dashboard with skeleton loading and a live range switch
  - Performance chart with discipline filters and keyboard-focusable points
- Pricing with monthly/yearly billing toggle
- Dismissible founding programme banner with live countdown to **31 Dec 2026, 23:59 IST**
- Social proof, final download CTA with inline-validated email capture, and full footer

## Design system

- Cool near-black base `#0A0E13`, off-white paper `#F1F6FB`, and the logo's blue `#1C8CE7` as the single accent (soft `#6CB9F6` for small accent text)
- The brand mark and wordmark come from the supplied logo asset, inlined as vector so it stays sharp at every size and needs no extra request
- Inter (UI) + Barlow Condensed (display), self-hosted via Fontsource
- 8px spacing rhythm, 12-column layout, fluid `clamp()` typography
- Reusable buttons, segmented controls, fields, panels, store badges and phone frames
- Subtle target-ring, crosshair and range-grid textures — no stock imagery

## Accessibility & performance

- Semantic landmarks, skip link, labelled headings and sections
- WCAG 2.2 AA contrast targets and visible `:focus-visible` rings
- 44px minimum touch targets for controls and links
- `aria-pressed` / `aria-current` / `aria-live` states for interactive UI
- Full `prefers-reduced-motion` support; Three.js is skipped for reduced-motion and Save-Data users
- The Three.js scene is code-split and only requested on first pointer interaction (or tap) with the hero, so the static SVG target paints instantly and never blocks startup
- No autoplay video or carousels; all motion is short and purposeful
- Off-screen founding countdown pauses its timer and recomputes from the deadline when it returns

## Verification

Lighthouse 13 (Chrome headless, production preview) on the final build:

| Preset | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 97–98 | 100 | 100 | 100 |
| Mobile | 76–82 | 100 | 100 | 100 |

Desktop is comfortably above the 90 target. Mobile performance is limited by the harness rather than by the page: Lighthouse emulates a slow 4G connection with 4× CPU throttling, captures full-page screenshots of a ~13,000px document, and this machine has no GPU, so every frame is software-rastered. Across runs the page's own startup is stable — ~92 kB gzipped JS, FCP and LCP within a few milliseconds of each other at ~0.77s, CLS 0 — while total blocking time swings between 0.8s and 1.3s almost entirely from one long task in the simulated profile. Content, node count and layout are the same at both presets; only the viewport and throttling differ.

Manual QA covered 360–1920px layouts (no horizontal overflow), keyboard-only navigation, the focus-trapped mobile menu, pricing toggle, countdown, banner dismiss/restore, inline email validation, chart hover/click/keyboard interaction, reduced motion, and console cleanliness.

## Notes

Product screens, scores, clubs and testimonials are illustrative demo content. Support and legal links point to future production paths on `b1xshooting.com`.
