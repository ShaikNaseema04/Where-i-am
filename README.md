# Where I Am — Offline-First Indian Administrative Location Tracker (PWA)

**Where I Am** is a mobile-first Progressive Web App (PWA) built with React, Vite, and Tailwind CSS that pinpoints your exact Indian administrative location hierarchy—**Village / Locality**, **Mandal / Tehsil / Taluk**, **District**, **State**, and **6-digit Pincode**—even without mobile internet.

Designed with a daylight-readable **Outdoor Compass (Soft Sage & Deep Pine)** interface for `360px–430px` smartphone screens, it combines device satellite GPS, an offline Pan-India spatial database, multilingual Indian script rendering, voice readout, and cellular SMS emergency sharing.

---

## Key Features

- **Offline-First Spatial Engine (`src/services/spatialEngine.js`)**
  - Uses Haversine great-circle distance, compass bearing, and nearest-neighbor matching against the bundled Pan-India spatial database (`public/india_offline_geo.json` + `src/data/offlineLocations.js`).
  - Persists resolved records and custom user-added villages locally in IndexedDB and `localStorage`.
  - Includes a **Force Offline Mode** switch to test or operate purely on the on-device database.

- **Live Online Reverse Geocoding & Pincode Lookup**
  - Resolves live coordinates via OpenStreetMap Nominatim when online and caches results locally for offline reuse.
  - Supports manual lookup by **6-digit Indian PIN Code** (`api.postalpincode.in`) or exact **Latitude / Longitude** coordinates.

- **10 Indian Languages with Native Script Rendering (`src/i18n/translations.js`, `src/services/offlineTransliterator.js`)**
  - Instant UI switching and offline location transliteration across **Telugu (`te`)**, **English (`en`)**, **Hindi (`hi`)**, **Tamil (`ta`)**, **Kannada (`kn`)**, **Malayalam (`ml`)**, **Marathi (`mr`)**, **Bengali (`bn`)**, **Gujarati (`gu`)**, and **Odia (`or`)**.

- **Multilingual Voice Readout (TTS)**
  - Reads Village, Mandal, District, State, and digit-by-digit Pincode in the selected language with **`1x` / `0.8x`** speed controls.
  - Uses native device `window.speechSynthesis` offline/on mobile, and includes a `/api/tts` proxy in `vite.config.js` for desktop dev/preview fallback.

- **Smart Share & 1-Tap Emergency SOS**
  - **Copy Details** & **Open in Google Maps** with exact coordinates and accuracy.
  - **Online Share Hub** (WhatsApp, Messages/SMS, Telegram, Email, Web Share API) and **Offline Cellular SMS** share for zero-data areas.
  - **1-Tap Emergency SOS** copies coordinates + Maps link to the clipboard and opens the native SMS composer pre-filled with the location.

- **Installable PWA (`public/manifest.json`, `public/sw.js`)**
  - Pre-caches the app shell and offline geo database (`pwaPrecachePlugin` in `vite.config.js` injects hashed `dist/assets/*` files into `dist/sw.js` during `npm run build`).

---

## Tech Stack

- **Frontend:** React 19, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React (`lucide-react`)
- **Linting:** Oxlint (`oxlint`)
- **Offline Storage & PWA:** IndexedDB, `localStorage`, Service Worker (`public/sw.js`), Web App Manifest (`public/manifest.json`)

---

## Project Structure

```text
├── index.html                        # Mobile viewport & PWA metadata
├── package.json                      # Scripts & dependencies
├── vite.config.js                    # Vite config, PWA precache plugin & /api/tts proxy
├── public/
│   ├── india_offline_geo.json        # Bundled Pan-India offline spatial database
│   ├── manifest.json                 # PWA web app manifest
│   ├── sw.js                         # Offline-first service worker
│   ├── favicon.svg / icon-*.png      # App icons
├── scripts/
│   └── buildOfflineIndiaDB.mjs       # Offline geo dataset builder script
└── src/
    ├── App.jsx                       # Main mobile-first UI & GPS/voice/share flows
    ├── index.css                     # Tailwind CSS v4 & base daylight styles
    ├── main.jsx                      # React root & Service Worker registration
    ├── data/
    │   └── offlineLocations.js       # Built-in fallback locations
    ├── i18n/
    │   └── translations.js           # 10-language UI translations
    └── services/
        ├── spatialEngine.js          # Haversine matching, IndexedDB & geocoding
        ├── offlineTransliterator.js  # Offline Indic script localization
        ├── scriptConverter.js        # Script conversion helpers
        └── speechService.js          # Speech utilities
```

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 18+ and npm

### Installation & Run
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```
Open **http://localhost:5173/** in your browser (or use Chrome DevTools mobile emulation at `360px–430px` width).

### Lint & Production Build
```bash
# Run Oxlint
npm run lint

# Build production bundle (also updates dist/sw.js precache list)
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment Guide

### Option 1: Vercel / Netlify / Cloudflare Pages (Recommended)
1. Push this repository to GitHub (`https://github.com/ShaikNaseema04/Where-i-am`).
2. Import the repository into your hosting provider:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy with HTTPS enabled (HTTPS is required for browser **Geolocation API** and **Service Worker / PWA install** on mobile devices).

### Option 2: Self-Hosted Preview Server
Running `npm run preview -- --host` serves the `dist/` build along with the `/api/tts` middleware defined in `vite.config.js`.

> **Note on `/api/tts` in Static Deployments:**  
> The `/api/tts` proxy in `vite.config.js` runs in Vite dev and `vite preview`. When deployed as a pure static site (e.g., Vercel/Netlify static `dist/`), the app automatically falls back to `window.speechSynthesis` (which uses built-in Indic voices on Android/iOS). If you want desktop `/api/tts` proxy support in production, add a serverless function at `/api/tts` on your host.

---

## License

This project is maintained at [ShaikNaseema04/Where-i-am](https://github.com/ShaikNaseema04/Where-i-am).
