# Qaaf Documents Clearing Services — website

Bilingual (English / Arabic, RTL) site for Qaaf Documents Clearing Services, Shop M10,
Al Habtoor Building, Abu Hail Street, Hor Al Anz East, Deira, Dubai.

- 8 pages × 2 languages + 2 not-found pages
- Zero dependencies and no database; static pages plus two Vercel serverless functions
- Forms and checklists hand off to WhatsApp; the optional AI assistant uses Gemini through `/api/chat`
- Service-specific document checklists, quick quotes, official portal links and corporate enquiries
- Bilingual AI Typing & PRO Assistant with user-confirmed WhatsApp lead handoff
- Handover notes, verification results and remaining launch checks in [docs/client-handover.md](./docs/client-handover.md)

## Build

```bash
node build.mjs          # or: npm run build
npm test                # API validation and provider request tests
```

Writes the static pages and assets to `dist/`. The AI and opt-in lead-backup endpoints remain
in the project-root `api/` directory, so deploy the project root to Vercel to use them.
Uploading only `dist/` to a static host will keep the brochure pages but not these endpoints.

## Preview locally

```bash
node tools/serve.mjs    # or: npm run serve
# http://127.0.0.1:4173
```

`PORT=8080 node tools/serve.mjs` changes the port. The dev server mirrors the Apache
rewrite rule (`/about` → `about.html`).

## Quality checks

```bash
node tools/audit.mjs    # copy, links, alt text, heading order, metadata
node tools/crawl.mjs    # every page returns 200, no broken local reference
node tools/verify-deploy.mjs  # canonicals, hreflang, sitemap, JSON configs
```

All three checks should print a clean result before publishing.

## Deploy to Vercel (recommended)

1. Push this folder to GitHub (or run `vercel` in this directory).
2. In Vercel, **Import Project** → framework preset **Other**.
3. Build command `node build.mjs`, output directory `dist` (already set in `vercel.json`).
4. Deploy, then add the domain in **Settings → Domains** and point the DNS records
   Vercel shows (apex `A 76.76.21.21`, `www` CNAME `cname.vercel-dns.com`).
5. Keep `qaafdocuments.vercel.app` as the primary domain until `qaafdxb.ae` is pointed
   at this deployment. The `.ae` domain currently serves a Hostinger parked page; do
   not change `site.domain` in `src/content.mjs` until the custom domain is live, then
   rebuild and redeploy so canonicals and the sitemap match it.

`vercel.json` at the project root configures the build, asset caching, redirects and
security headers. `dist/vercel.json` carries the same hosting rules so the folder can
also be dragged into Vercel on its own for the static site only.

### Configure the AI assistant and optional lead backup

The assistant uses Gemini 3.5 Flash-Lite from a Vercel serverless function. The API key is
read only by `/api/chat`; it is never included in browser code. No chat or lead database
is used. Visitors' chat messages are sent to Google Gemini for answers. Lead details are
added to a WhatsApp draft; the separate staff webhook receives them only if the visitor
checks the explicit consent box. The webhook URL is kept server-side and is never exposed
to the browser. WhatsApp handoff remains available if no webhook is configured or it fails.

The endpoint validates request sizes and applies a lightweight limit of 20 requests per
minute per warm function instance. This is not a global spending cap; set usage limits
for the Gemini project and enable Vercel Firewall rate limiting if stronger abuse
protection is needed.

1. Create a Gemini API key in Google AI Studio.
2. In Vercel, open the project **Settings → Environment Variables**. Add
   `GEMINI_API_KEY` and paste the key. Select the environments you use (Production,
   Preview, and Development as needed). `.env.example` documents the variable name;
   never commit the real key.
3. Save the variable and redeploy so the serverless function receives it. Open the
   deployed site, ask a sample question, and verify that the assistant can reply.
4. To enable the optional backup, configure `LEAD_WEBHOOK_URL` in the same Vercel
   **Environment Variables** screen with an HTTPS endpoint that accepts JSON POST bodies.
   The lead endpoint sends only the visitor's name, phone, inquiry, notes and consent flag.
   Leave it unset to disable the backup; WhatsApp continues to work. Never use a
   `NEXT_PUBLIC_` or `VITE_` variable for a secret webhook URL.

For local serverless testing, use the Vercel CLI (`vercel dev`) from the project root;
`npm run serve` serves the static preview only. If you use a local `.env.local`, keep it
private and do not commit it.

## Deploy to Hostinger / Apache

Upload the **contents of `dist/`** into `public_html/`. `dist/.htaccess` already forces
HTTPS, drops `www`, enables compression/caching and routes unknown URLs to `404.html`.

## Editing content

| What | Where |
| --- | --- |
| Phone, WhatsApp, address, geodata, domain | `src/content.mjs` → `site` |
| English copy | `src/content.mjs` → `const en` |
| Arabic copy | `src/content.mjs` → `const ar` |
| Page structure / sections | `src/pages.mjs` |
| Header, footer, head tags, schema | `src/layout.mjs` |
| Design, motion, breakpoints | `src/assets/styles.css` |
| Interactions (nav, quick quote, checklists, AI chat and lead handoff, search, Dubai-time hours) | `src/assets/main.js` |
| Gemini serverless endpoint | `api/chat.js` |
| Opt-in lead webhook proxy | `api/lead.js` |
| Hosting rules | `build.mjs` → `HTACCESS`, `VERCEL`, `MANIFEST` |

Rebuild after any change.

## Fonts and speed

Fonts are self-hosted in `src/assets/fonts/` (generated by `node tools/fetch-fonts.mjs`)
so no request ever waits on a third-party font server:

- Plus Jakarta Sans variable (Latin) — ~27 KB, one file for every weight.
- IBM Plex Sans Arabic 400 + 700 — loaded only on Arabic pages.
- The main font of the current language is preloaded in `<head>`.
- CSS and JavaScript URLs include a build-generated content version, so immutable
  asset caching cannot leave visitors on an outdated layout or interaction.

Internal links are prefetched on hover/focus, and navigating inside the site uses a
0.24s arrival fade that never delays the navigation itself.

## Confirm with the owner before launch

- The site uses the owner-provided hours: Monday–Saturday 09:00–19:00, Sunday closed.
  Reconcile the conflicting 2GIS listing (daily 09:00–21:00) before changing either listing.
- Email `info@qaafdxb.ae` (the mailbox must exist on the domain).
- Languages spoken beyond Arabic and English (Hindi and Urdu appear in company facts).
- Office address and Google Maps pin.
- Licence number 1529320 (DET) is displayed in the footer.
- Verify `GEMINI_API_KEY` and, if used, `LEAD_WEBHOOK_URL` in Vercel without exposing their values.
- The Google Maps listing was checked at 5.0 from 16 reviews; the site links the aggregate rating
  to that listing. Individual review quotes and an Instagram profile link are not published.
  Urgent or express requests are described without a timing guarantee.
