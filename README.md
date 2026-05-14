# Auto Garage — Garage Management System

A self-contained web application for managing an auto repair garage. Track customers, vehicles, repair visits, and service reminders — all running entirely in the browser with no backend required.

🌐 **Live:** https://auto-garage.georgiosnikitas.workers.dev — deployed on Cloudflare Workers.

## Features

- **Customers** — manage customer records (name, phone, history) with optional notes and `🎤` dictation.
- **Vehicles** — track vehicles linked to customers.
- **Visits** — log service visits and repair work with optional `🎤` speech-to-text dictation (browser-native, no external server).
- **Appointments (Ραντεβού)** — schedule upcoming customer appointments (date, customer, vehicle, service type, notes) with separate views for upcoming and past appointments, search, sort, and pagination. A 🛠️ action in the appointments list opens the New Visit modal pre-filled from the appointment (customer, vehicle, service type, date, and notes copied into the visit's extra work) so a booking can be converted to a logged visit in one click.
- **Reminders** — auto-generated reminders with configurable duration (+3, +6, +12, +24, or +48 months since last service), with archive / restore.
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
- **Buy Me a Coffee** — optional support link in the overflow menu (set `LICENSE_CONFIG.purchaseUrlAlt` in [auto-garage.html](auto-garage.html)).
- **License management** — optional Lemon Squeezy license-key gate with hard-block UI, demo mode, device deactivation, and key management (see [Selling licenses](#selling-licenses-optional)).
  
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

## Selling licenses (optional)

The app ships with a built-in **license-key gate** that integrates with [Lemon Squeezy](https://www.lemonsqueezy.com/)'s public license API — no backend required. Lemon Squeezy is the merchant of record, so it handles EU/Greek VAT for you.

The gate is controlled by the `LICENSE_CONFIG` block in [auto-garage.html](auto-garage.html). Set `enabled: false` to disable it entirely (the app then runs without any activation prompt).

### One-time setup

1. **Create the product** on Lemon Squeezy:
   - Pricing: One-time payment (or subscription).
   - Toggle **License keys** ON in the product settings.
   - Set activation limit (e.g. `1` for "one device per license") and expiration policy.
   - Publish and copy the product's **numeric ID** + the public **buy URL**.

2. **Configure the gate** in [auto-garage.html](auto-garage.html). Find `LICENSE_CONFIG` near the top of the `<script>` and set:
   ```js
   const LICENSE_CONFIG = {
     enabled: true,
     apiBase: 'https://api.lemonsqueezy.com/v1/licenses',
     productId: '1027620',                                                       // your numeric product id
     purchaseUrl: 'https://georgiosnikitas.lemonsqueezy.com/buy/1611889',         // public buy URL
     offlineGraceDays: 14,
     allowDemo: true,                                                          // show "Try with samples (Demo)" button
   };
   ```

3. Commit & push — Cloudflare Workers Builds will redeploy automatically.

### How it works

- On first launch, a non-dismissible overlay asks for a license key. The app UI behind the overlay is fully removed from the DOM (`display: none`) — there is no way to interact with the app without activating or entering Demo mode.
- The key is **activated** against Lemon Squeezy (`POST /v1/licenses/activate`), binding it to this device.
- The key + instance ID are saved in `localStorage` and re-validated in the background on every launch.
- Works offline for `offlineGraceDays` between successful validations.
- Users can move to another device via **Deactivate from this device** in the gate (🔑 button in the header).

### Demo mode (optional)

When `allowDemo: true`, the activation overlay shows a **"Try with samples (Demo)"** button:

- Data source depends on how the page is served:
  - **`http(s)`** — fetches the bundled sample dataset for the selected language ([sample-data-el.json](sample-data-el.json) / [sample-data-en.json](sample-data-en.json)).
  - **`file://`** — `fetch` is unavailable, so the app falls back to a small synthetic dataset for the selected language generated in-memory by `buildSyntheticDemoData()` in [auto-garage.html](auto-garage.html), so Demo still works when the file is opened directly.
- A persistent banner at the top of the app indicates Demo mode and offers a buy link.
- **Read-only-ish:** the user can browse, search, sort, edit existing records, archive / restore appointments, and export the dataset. Creating new customers / vehicles / visits, deleting records, and importing data are blocked with a notification prompting to purchase a license.
- Demo state persists across reloads via the `autoGarageDemoMode` `localStorage` flag.
- On a successful license activation from Demo mode, **all demo data is wiped** so the new licensee starts with a clean slate.

Set `allowDemo: false` to remove the Demo button entirely.

### Disabling the gate

Set `LICENSE_CONFIG.enabled = false` to ship the app without any activation prompt. The app boots immediately, all features are unlocked, and any leftover demo state from a previous session (banner, dimmed buttons, `autoGarageDemoMode` flag) is automatically cleared on next load.

### Caveats

- This is a **deterrent**, not DRM. The app is shipped as static HTML — a determined user can extract and run it. Acceptable for honor-system / B2B sales.
- For piracy-resistant licensing or recurring subscriptions, gate the HTML download itself by adding a Worker handler in [wrangler.toml](wrangler.toml) (`main = "src/index.js"`) that validates the license server-side before serving [auto-garage.html](auto-garage.html).
