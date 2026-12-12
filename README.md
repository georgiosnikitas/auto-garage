# Auto Garage — Garage Management System

A self-contained web application for managing an auto repair garage. Track customers, vehicles, repair visits, and service reminders — all running entirely in the browser with no backend required.

🌐 **Live:** https://auto-garage.georgiosnikitas.workers.dev — deployed on Cloudflare Workers.

## Features

- **Customers** — manage customer records with optional notes and `🎤` dictation.
- **Vehicles** — track vehicles linked to customers.
- **Visits** — log service visits and repair work with optional `🎤` speech-to-text dictation (browser-native, no external server).
- **Appointments** — schedule upcoming customer appointments. .
- **Reminders** — auto-generated reminders with configurable duration, with archive / restore.
- **Statistics** — aggregated insights with year and month filters: totals, vehicles by make/model, and per-vehicle revenue. 
- **Local storage** — data persists in browser `localStorage`; no server needed (see [Storage limits](#storage-limits)).
- **Responsive design** — adapts to desktop, tablet, and mobile screens.
- **Data export** — JSON export of all data.
- **Data import** — JSON import to restore or migrate data.
- **Load sample data** — one-click load of bundled sample data for quick demos / testing.
- **Delete all data** — wipes every record from `localStorage` after confirmation.
- **Theme toggle** — switch between dark / light theme with modern gradient UI.
- **Hide amounts** — `👁️` toggle to blur monetary values for over-the-shoulder privacy.
- **Install as app** — installable PWA, works offline after first load (requires HTTPS).
- **Data & Privacy** — built-in privacy dialog explaining local-only storage, backup recommendations, and device sharing — no data leaves the browser.
- **Buy Me a Coffee** — the app is free; a ☕ support link in the overflow menu points to [Buy Me a Coffee](https://buymeacoffee.com/georgiosnikitas).

## Project Structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Fallback redirect entry point. |
| [auto-garage.html](auto-garage.html) | The full application (HTML + CSS + JS). |
| [manifest.webmanifest](manifest.webmanifest) | PWA manifest (name, icons, theme). |
| [sw.js](sw.js) | Service worker (offline cache of the app shell). |
| [icon.svg](icon.svg) | App icon used by the manifest. |
| [sample-data-el.json](sample-data-el.json) / [sample-data-en.json](sample-data-en.json) | Sample datasets for demo / testing. |
| [_headers](_headers) | HTTP headers (cache + security). |
| [_redirects](_redirects) | URL redirects (e.g. `/` → the app). |
| [wrangler.toml](wrangler.toml) | Cloudflare Workers / Static Assets config. |
| [LICENSE](LICENSE) | MIT License. |

## Deploying to Cloudflare Workers Builds

The app is deployed as static assets on a Cloudflare Worker — no build step required. This repo uses the native **Workers Builds** flow.

1. Push the repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Workers → Connect to Git**.
3. Select the repository and branch (`main`).
4. Build settings:
   - **Build command:** *(leave empty)*
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
5. Save & deploy. The site will be live at `https://auto-garage.georgiosnikitas.workers.dev` within ~30 seconds. Every push to `main` redeploys automatically.

The served files and routing are configured in [wrangler.toml](wrangler.toml). The `[build]` command copies only the needed app files into `dist/`, and the `[assets]` block serves that directory (`directory = "./dist"`). This keeps `.git`, `README.md`, and other repo-only files out of the deployed site.

### Local development / when to run Wrangler

Day-to-day editing does **not** require Wrangler — just open [auto-garage.html](auto-garage.html) in a browser or serve the folder with any static server (e.g. `python3 -m http.server`). Deploys happen automatically on push to `main` via Workers Builds.

Run Wrangler directly only when you need Cloudflare-specific behavior:

| Command | When to use |
| --- | --- |
| `npx wrangler dev` | Test `_headers`, `_redirects`, SPA fallback, and asset handling exactly as in production. |
| `npx wrangler deploy` | Manual deploy from your machine (bypasses the Git-driven flow). |
| `npx wrangler tail` | Stream live logs from the deployed Worker. |

#### Generated folders (`dist/`, `.wrangler/`)

Both are listed in [.gitignore](.gitignore) and are recreated by Wrangler automatically:

- **`dist/`** — build output produced by the `[build]` command in [wrangler.toml](wrangler.toml). Regenerated on every `wrangler dev` / `wrangler deploy`.
- **`.wrangler/`** — Wrangler's local cache, state, and temp files for the dev server.

Safe to delete at any time (`rm -rf dist .wrangler`).

### Custom domain

If you want a custom hostname instead of the default `*.workers.dev` URL, add the domain as a zone on Cloudflare, then in the Worker project: **Settings → Domains & Routes → Add Custom Domain**. Cloudflare provisions the TLS certificate automatically and binds the domain directly to the Worker.

> Avoid third-party redirect/forwarding services (e.g. DynDNS WebHop) as a substitute: they either require iframe cloaking (which modern sites block via `X-Frame-Options` / CSP) or only work over plain HTTP, since the provider cannot issue a valid TLS certificate for your hostname.

### Headers & redirects

Workers Static Assets reads [_headers](_headers) and [_redirects](_redirects):

- [_headers](_headers) sets `Cache-Control: no-cache` for `sw.js` so service worker updates propagate immediately, and adds basic security headers.
- [_redirects](_redirects) makes `/` send users to [auto-garage.html](auto-garage.html). [index.html](index.html) remains as a fallback for any host that doesn't honor `_redirects`.

## Installing as a PWA

Once the site is live over HTTPS:

- **Desktop (Chrome / Edge):** Click the install icon in the address bar, or **⋮ → Install Auto Garage…**
- **Android (Chrome):** **⋮ → Add to Home screen** / **Install app**.
- **iOS (Safari):** **Share → Add to Home Screen**.

After the first visit the app is cached and works fully **offline**.

> Note: PWA install + service worker require `https://` (or `http://localhost`). Opening the file directly via `file://` will load the app, but install and offline support are disabled.

## Updating the cached version

The service worker caches the app shell. When you change [auto-garage.html](auto-garage.html), bump `CACHE_VERSION` in [sw.js](sw.js) so existing users receive the new version on their next visit. The [_headers](_headers) file already disables caching of `sw.js` itself, so updates propagate as soon as the deploy lands.

## Tech

- Vanilla HTML / CSS / JavaScript — zero dependencies, no build step.
- LocalStorage for persistence.
- Service worker + Web App Manifest for PWA / offline support.

## Storage limits

All data lives in the browser's `localStorage`, which has a per-origin
quota (typically ~5 MB) and can fail to write under several conditions:
quota exceeded, private/incognito mode in some browsers, disk full, or
site-data restrictions enforced by the browser.

If a save fails, the app shows an error toast ("Save failed…")
and logs the error to the console. The change stays in memory for the
current session but **will be lost on the next reload**. Export your
data regularly via **More → Export data** as a backup,
especially before clearing browser data.

## Language

The UI supports **Greek (el)** and **English (en)**.

## Support

Auto Garage is free to use — there is no license key or activation. If you find it useful, you can support development via [Buy Me a Coffee](https://buymeacoffee.com/georgiosnikitas) (also linked from **More → Buy Me a Coffee** in the app).

