# Auto Garage — Σύστημα Διαχείρισης Συνεργείου

A self-contained web application for managing an auto repair garage. Track customers, vehicles, repair visits, and appointments — all running entirely in the browser with no backend required.

🌐 **Live:** https://autogarage.dyndns.biz/ — public DynDNS hostname (front) that resolves to the Cloudflare Workers origin (back) at https://auto-garage.georgiosnikitas.workers.dev/

## Features

- **Πελάτες (Customers)** — Manage customer records (name, phone, history).
- **Οχήματα (Vehicles)** — Track vehicles linked to customers.
- **Επισκέψεις Επισκευών (Repair Visits)** — Log service visits and repair work.
- **Ραντεβού (Appointments)** — Auto-generated reminders (last service + 1 year), with archive / restore.
- **Στατιστικά Οχημάτων (Vehicle Statistics)** — Aggregated insights with a year filter:
  - Totals για πελάτες, οχήματα, επισκέψεις και έσοδα (clickable, navigate to filtered list).
  - **Οχήματα ανά Μάρκα** — breakdown με πλήθος, ποσοστό και bar ανά μάρκα. Κλικ σε μάρκα φιλτράρει τα μοντέλα παρακάτω.
  - **Μοντέλα της επιλεγμένης μάρκας** — εμφανίζεται μόνο όταν επιλεγεί μάρκα· κλικ σε μοντέλο μεταβαίνει στη λίστα οχημάτων με προ-φιλτραρισμένη αναζήτηση.
  - Per-vehicle έσοδα ανά έτος και σύνολο.
- **Local-first** — data persists in browser `localStorage`; no server needed.
- **Import / Export** — JSON-based data portability (see [sample-data.json](sample-data.json)).
- **Installable PWA** — works offline after first load (when served over HTTPS).
- **Dark / Light theme** with modern gradient UI.
- **Privacy** — `Απόκρυψη ποσών` (👁️) toggle to blur monetary values for over-the-shoulder privacy.
- **License-key gate** — optional Lemon Squeezy integration with hard-block UI and an opt-in **Demo mode**.
  
## Project Structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Fallback redirect entry point. |
| [auto-garage.html](auto-garage.html) | The full application (HTML + CSS + JS). |
| [manifest.webmanifest](manifest.webmanifest) | PWA manifest (name, icons, theme). |
| [sw.js](sw.js) | Service worker (offline cache of the app shell). |
| [icon.svg](icon.svg) | App icon used by the manifest. |
| [sample-data.json](sample-data.json) | Sample dataset for demo / testing. |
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

The served files and routing are configured in [wrangler.toml](wrangler.toml) via the `[assets]` block (`directory = "."`).

### Custom domain

Two options:

1. **Cloudflare-managed domain (recommended).** If your domain is on a Cloudflare zone, open the Worker project: **Settings → Domains & Routes → Add**. Cloudflare provisions the TLS certificate automatically and the domain is bound directly to the Worker.

2. **External DNS via CNAME (this deployment).** This project uses [DynDNS](https://account.dyn.com/) to expose `autogarage.dyndns.biz` as a `CNAME` to `auto-garage.georgiosnikitas.workers.dev`. No Cloudflare configuration is needed, but be aware:
   - TLS is served by Cloudflare for `*.workers.dev`, so the certificate's CN does **not** match the DynDNS hostname. Browsers will show a certificate warning unless the user accepts the mismatch — for a clean experience, prefer option 1 or front the Worker with a domain on Cloudflare.
   - The `workers.dev` URL remains publicly reachable; it is not hidden by the DynDNS alias.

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

## Language

The UI is in **Greek (el)**.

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
     allowDemo: true,                                                          // show "Δοκιμή με δείγματα (Demo)" button
   };
   ```

3. Commit & push — Cloudflare Workers Builds will redeploy automatically.

### How it works

- On first launch, a non-dismissible overlay asks for a license key. The app UI behind the overlay is fully removed from the DOM (`display: none`) — there is no way to interact with the app without activating or entering Demo mode.
- The key is **activated** against Lemon Squeezy (`POST /v1/licenses/activate`), binding it to this device.
- The key + instance ID are saved in `localStorage` and re-validated in the background on every launch.
- Works offline for `offlineGraceDays` between successful validations.
- Users can move to another device via **Απενεργοποίηση από αυτή τη συσκευή** in the gate (🔑 button in the header).

### Demo mode (optional)

When `allowDemo: true`, the activation overlay shows a **`Δοκιμή με δείγματα (Demo)`** button:

- Data source depends on how the page is served:
  - **`http(s)`** — fetches the bundled [sample-data.json](sample-data.json).
  - **`file://`** — `fetch` is unavailable, so the app falls back to a small synthetic dataset generated in-memory by `buildSyntheticDemoData()` in [auto-garage.html](auto-garage.html), so Demo still works when the file is opened directly.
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
