# Auto Garage — Σύστημα Διαχείρισης Συνεργείου

A self-contained web application for managing an auto repair garage. Track customers, vehicles, repair visits, and appointments — all running entirely in the browser with no backend required.

🌐 **Live demo:** https://georgiosnikitas.github.io/auto-garage/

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
- **Dark / Light theme** with modern gradient UI.
- **Installable PWA** — works offline after first load (when served over HTTPS).
- **Local-first** — data persists in browser `localStorage`; no server needed.
- **Import / Export** — JSON-based data portability (see [sample-data.json](sample-data.json)).
- **License-key gate** — optional Lemon Squeezy integration with hard-block UI and an opt-in **Demo mode**.
- **Privacy** — `Απόκρυψη ποσών` (👁️) toggle to blur monetary values for over-the-shoulder privacy.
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
     productId: '123456',                                                     // your numeric product id
     purchaseUrl: 'https://your-store.lemonsqueezy.com/buy/your-variant-id',  // public buy URL
     offlineGraceDays: 14,
     allowDemo: true,                                                          // show "Δοκιμή με δείγματα (Demo)" button
   };
   ```

3. Commit & push — GitHub Pages will redeploy automatically.

### How it works

- On first launch, a non-dismissible overlay asks for a license key. The app UI behind the overlay is fully removed from the DOM (`display: none`) — there is no way to interact with the app without activating or entering Demo mode.
- The key is **activated** against Lemon Squeezy (`POST /v1/licenses/activate`), binding it to this device.
- The key + instance ID are saved in `localStorage` and re-validated in the background on every launch.
- Works offline for `offlineGraceDays` between successful validations.
- Users can move to another device via **Απενεργοποίηση από αυτή τη συσκευή** in the gate (🔑 button in the header).

### Demo mode (optional)

When `allowDemo: true`, the activation overlay shows a **`Δοκιμή με δείγματα (Demo)`** button:

- Loads [sample-data.json](sample-data.json) when the app is served over `http(s)`; falls back to a generated synthetic dataset when opened from `file://`.
- A persistent banner at the top of the app indicates Demo mode and offers a buy link.
- **Read-only-ish:** the user can browse, search, sort, edit existing records, archive / restore appointments, and export the dataset. Creating new customers / vehicles / visits, deleting records, and importing data are blocked with a notification prompting to purchase a license.
- Demo state persists across reloads via the `autoGarageDemoMode` `localStorage` flag.
- On a successful license activation from Demo mode, **all demo data is wiped** so the new licensee starts with a clean slate.

Set `allowDemo: false` to remove the Demo button entirely.

### Disabling the gate

Set `LICENSE_CONFIG.enabled = false` to ship the app without any activation prompt. The app boots immediately, all features are unlocked, and any leftover demo state from a previous session (banner, dimmed buttons, `autoGarageDemoMode` flag) is automatically cleared on next load.

### Caveats

- This is a **deterrent**, not DRM. The app is shipped as static HTML — a determined user can extract and run it. Acceptable for honor-system / B2B sales.
- For piracy-resistant licensing or recurring subscriptions, move to a host with serverless functions (Cloudflare Pages, Netlify, Vercel) and gate the HTML download itself.
