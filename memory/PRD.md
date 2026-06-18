# 45 Detailing GVA — Premium Landing Page

## Original Problem Statement
Premium bilingual (FR/EN) landing page for "45 Detailing GVA" (Geneva) — a mobile, autonomous car & motorcycle detailing + valet service. Requirements: keep the provided heraldic logo unchanged and integrate it smartly; interactive pricing lists for auto & moto reworked from provided PDFs; downloadable recto-verso business card; downloadable 3-fold accordion flyer (15×18 cm) whose front shows the Mercedes; before/after gallery; placeholder for a future HD panoramic "autonomous setup" photo; instant FR/EN language switch; high-quality automotive visuals.

## Architecture
- **Frontend only** (React 19 + Tailwind + framer-motion + lucide-react). No backend logic required; default FastAPI/Mongo template left untouched.
- `src/i18n.jsx` — LanguageProvider/useLang context with full FR/EN dictionary, CONTACT and ASSETS constants.
- `src/data.jsx` — pricing matrices derived from the two provided PDFs (Auto interior/exterior + combo, Moto 4 tiers).
- `src/components/` — Header, Hero, About, Pricing (+PriceMatrix), Gallery, Panoramic, Downloads (+BusinessCard, +Flyer), Contact, Footer.
- Brand assets downloaded to `/app/frontend/public/assets/` (logo.png, mercedes.png, ducati.png).
- PNG export of card & flyer via **html2canvas** (solid gold text used in captured nodes for reliable rendering; hidden full-size capture nodes at scale 3).

## Design
- Luxury dark theme (#050505), metallic gold (#d4af37), royal red (#7a1010), vivid yellow accent.
- Fonts: Cormorant Garamond (display), Outfit (body), JetBrains Mono (overlines).

## Contact (live data)
- Phone +41 76 578 79 14 · Email 45detaillinggva@gmail.com · IG @45detaillinggva · Geneva, mobile/autonomous valet.

## Implemented (2026-06-18)
- Sticky glass header w/ logo + nav + instant FR/EN toggle + Book CTA.
- Cinematic hero with Mercedes visual and animated entrance.
- About / 4 service feature cards (valet, autonomous unit, concours finish, auto & moto).
- Interactive pricing: Auto (Interior/Exterior sub-tabs + Combo cards w/ −25%) and Moto (4 tiers) comparison matrices with per-tier Book buttons.
- Before/After draggable comparison slider + 4-image detailing gallery.
- HD panoramic placeholder section ("coming soon").
- Downloads: recto-verso business card + 3-fold accordion flyer (Mercedes front panel, Ducati panel), each downloadable as high-quality PNG.
- Contact section (WhatsApp CTA, clickable phone/email/IG) + footer.

## Backlog / Next Tasks
- P1: Replace panoramic placeholder with the real HD panoramic photo once provided.
- P1: Add real before/after photo pairs from actual jobs (currently uses one comparison image + stock gallery).
- P2: Optional booking form / WhatsApp prefilled message with selected formula.
- P2: SEO meta/OpenGraph + favicon using the brand logo.
- P2: Generate flyer/card as print-ready PDF (currently high-quality PNG per user choice).

## Iteration (2026-06-18, r2)
- Header: larger logo + stylized gold "45 Detailling / Geneva · Genève" wordmark.
- Pricing: higher-contrast framed panels, gradient highlighted tiers, stronger borders/shadows, more visual dynamism.
- Médias section simplified: removed card/flyer visual previews — now compact downloadable links only (PNG export retained via hidden capture nodes).

## Notes
- No auth, no DB usage. Pricing matrix inclusion flags are a business-sensible interpretation of the provided PDFs (higher tier = cumulative inclusions).
