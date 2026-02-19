# Atlas XRay campaign landing (static)

This repo contains a ready-to-publish static landing page for the Atlas XRay advertising campaign.

## What’s included

- `landing/index.html`: landing page (English copy, conversion CTAs)
- `landing/styles.css`: responsive styling (no build tools)
- `landing/app.js`: mobile menu + UTM forwarding to `atlas-xray.com` links
- `landing/assets/`: small SVG assets

## Fast preview (local)

Open `landing/index.html` in a browser.

If you prefer a local server:

```powershell
cd path/landing
python -m http.server 5173
```

Then open `http://localhost:5173`.

## Fast publish options (pick the quickest for you)

### Option A — Netlify (fastest, no CLI)

1. Go to Netlify and choose **Add new site → Deploy manually**
2. Drag-and-drop the `landing/` folder
3. Done — you’ll get a public URL

### Option B — Vercel (CLI)

```powershell
cd cd path/landing
npx vercel --prod
```

When prompted, set the project root to the current folder (`landing`).

### Option C — Cloudflare Pages (UI)

Create a Pages project and upload the `landing/` folder as a static site.

## Campaign tracking (UTM)

This landing page automatically:

- reads UTM params from the landing URL
- stores them in `localStorage`
- appends them to outbound CTA links pointing to `atlas-xray.com`

Example:

`/landing?utm_source=google&utm_medium=cpc&utm_campaign=anatomy_atlas`

All CTA links will forward those parameters to `atlas-xray.com/plans`, `/register`, etc.

