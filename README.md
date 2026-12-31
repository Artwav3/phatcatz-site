# PhatCatz Restaurant & Bar — website

Source for the PhatCatz Restaurant & Bar single-page site in Buffalo, NY.

Built with React 19, TypeScript and Vite 7. Fonts and images are self-hosted in `public/`.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL that Vite prints (default `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

`npm run build` runs the TypeScript check and writes the production site to `dist/`.

## Where to edit

- `src/data/` — menu, brunch, reviews, gallery, FAQ and business info
- `src/styles/` — theme colours, fonts and layout
  - `base.css` — colour tokens, type, buttons
  - `header.css`, `menu.css`, `sections.css` — section styles
- `src/components/` — React sections and UI
  - `Logo.tsx` — header/footer logo lockup
- `public/images/` — photos and logo artwork
- `public/fonts/` — self-hosted web fonts (Archivo Black, Yellowtail, Plus Jakarta Sans)
- `public/_headers` — security and cache headers
- `worker/index.js` — Cloudflare worker entry used by the live host

## Current theme

Warm ivory background, charcoal ink, amber and burnt-orange accents, with dark espresso bands for Sunday brunch and the footer. The two-cat mascot in `public/images/logo-cats.webp` is a redrawn stand-in and is meant to be replaced with the original logo artwork when available.

## Live site

https://phatcatz-6gco0j.freebuff.site/
