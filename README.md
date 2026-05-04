# Auto Garage — Σύστημα Διαχείρισης Συνεργείου

A self-contained web application for managing an auto repair garage. Track customers, vehicles, repair visits, and appointments — all running entirely in the browser with no backend required.

🌐 **Live demo:** https://georgiosnikitas.github.io/auto-garage/

## Features

- **Πελάτες (Customers)** — Manage customer records (name, phone, history).
- **Οχήματα (Vehicles)** — Track vehicles linked to customers.
- **Επισκέψεις Επισκευών (Repair Visits)** — Log service visits and repair work.
- **Ραντεβού (Appointments)** — Schedule and manage upcoming appointments.
- **Στατιστικά Οχημάτων (Vehicle Statistics)** — View aggregated insights.
- **Dark / Light theme** with modern gradient UI.
- **Installable PWA** — works offline after first load (when served over HTTPS).
- **Local-first** — data persists in browser `localStorage`; no server needed.
- **Import / Export** — JSON-based data portability (see [sample-data.json](sample-data.json)).

## Project Structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Redirect entry point for GitHub Pages root URL. |
| [auto-garage.html](auto-garage.html) | The full application (HTML + CSS + JS). |
| [manifest.webmanifest](manifest.webmanifest) | PWA manifest (name, icons, theme). |
| [sw.js](sw.js) | Service worker (offline cache of the app shell). |
| [icon.svg](icon.svg) | App icon used by the manifest. |
| [sample-data.json](sample-data.json) | Sample dataset for demo / testing. |

## Deploying to GitHub Pages

1. Push this repo to GitHub (already done if you're reading this on `main`).
2. On GitHub: **Settings → Pages**.
3. Under **Build and deployment**, set:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / **Folder:** `/ (root)`
4. Save. After ~1 minute the app is live at:
   `https://<your-username>.github.io/auto-garage/`

The root URL redirects to [auto-garage.html](auto-garage.html) automatically.

## Installing as a PWA

Once the site is live over HTTPS:

- **Desktop (Chrome / Edge):** Click the install icon in the address bar, or **⋮ → Install Auto Garage…**
- **Android (Chrome):** **⋮ → Add to Home screen** / **Install app**.
- **iOS (Safari):** **Share → Add to Home Screen**.

After the first visit the app is cached and works fully **offline**.

> Note: PWA install + service worker require `https://` (or `http://localhost`). Opening the file directly via `file://` will load the app, but install and offline support are disabled.

## Updating the cached version

The service worker caches the app shell. When you change [auto-garage.html](auto-garage.html), bump `CACHE_VERSION` in [sw.js](sw.js) so existing users receive the new version on their next visit.

## Tech

- Vanilla HTML / CSS / JavaScript — zero dependencies, no build step.
- LocalStorage for persistence.
- Service worker + Web App Manifest for PWA / offline support.

## Language

The UI is in **Greek (el)**.
