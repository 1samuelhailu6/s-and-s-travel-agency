# S&S Travel Agent — Website

A sleek, cinematic multi-page website for **S&S Travel Agent**, Addis Ababa.
_"Your connection to your favorite destination."_

Built with **Vite** (vanilla JS + CSS). The "3D" is GPU-light CSS 3D + parallax
(card tilt, a flight-route hero map, scroll-reveals, a starfield) — smooth on mobile,
no heavy WebGL.

## Run it

```bash
npm install      # first time only
npm run dev      # start the dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

> **Note on the folder name.** Because this folder contains `&` (`s&s travel agency`),
> the npm scripts call Vite via `node node_modules/vite/bin/vite.js` instead of the
> `vite` shim — the `&` breaks Windows' shim path resolution. The scripts already
> handle this; just use `npm run dev` / `npm run build` as normal.

## Project structure

```
index.html        Home — hero, destinations, services preview, why-us, stats, CTA
services.html     All services + airlines
about.html        Story + office photo gallery
reviews.html      Real 5.0★ Google rating (no invented testimonials)
contact.html      Call/WhatsApp/visit, hours, quote form → WhatsApp, map embed
src/
  main.js         Shared header/footer, theme toggle, tilt, parallax, reveals, starfield
  data.js         Business details, destinations, services  ← edit content here
  styles.css      Design system (violet/fuchsia + gold, Clash Display / Satoshi)
public/assets/    logo.jpg + office-1…7.jpg (your photos)
```

## Editing content

Almost everything lives in **`src/data.js`** — phone numbers, WhatsApp, address,
opening hours, destinations and services. Change it there and every page updates.

## Things to confirm before going fully live

- **Destination photos** are hotlinked from Unsplash (license-clean, free). Swap the
  `img` URLs in `src/data.js` for your own photos any time (each card has a gradient
  fallback if an image fails).
- **Map pin** — open `contact.html` and check the embedded Google map lands on the
  right building; replace the iframe `src` with the official embed if needed.
- **Reviews** — the Reviews page shows the real 5.0★ rating and links to Google. If
  you gather permission to quote real reviews, add them to `reviews.html`.
- **Email / socials** — no email was on the profile, so contact routes to phone +
  WhatsApp. Add Facebook/Telegram/Instagram links in `src/data.js` + footer if wanted.
```
