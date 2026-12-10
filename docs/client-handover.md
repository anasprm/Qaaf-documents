# Qaaf Documents website handover

## Delivered

- Bilingual English/Arabic static site with language-specific document direction.
- Dubai-time opening badge for Monday–Saturday, 09:00–19:00, with Sunday closed.
- Service filtering, quote-only service cards, document checklist, and WhatsApp quote builders.
- Corporate enquiry section, official authority links, and embedded office map.
- Clean URL redirects that preserve the existing `.html` pages and canonicals.
- LocalBusiness structured data without unverified ratings or price claims.
- No published unverified Instagram profile, review count, third phone number, or same-day guarantee.

## Deployment and integrations

Deploy the project root to Vercel with `node build.mjs` as the build command and `dist` as the output.
The Vercel build configuration is in `vercel.json`; `build.mjs` also emits the matching redirects
into `dist/vercel.json`.

The brochure forms create WhatsApp links in the visitor's browser; there is no lead database.
The optional consent-based lead backup needs `LEAD_WEBHOOK_URL`. The AI assistant needs
`GEMINI_API_KEY`. These Vercel environment variables, the external webhook, and live Gemini
delivery are not verified from this repository. Do not copy secret values into this document or
the repository.

The office map uses a configured Dubai location and a Google Maps iframe. Confirm the pin against
the office entrance before making it the definitive customer route.

## Owner confirmations before handover

- Confirm that `info@qaafdxb.ae` is active.
- Confirm the office address, map pin, and DET licence number 1529320.
- Confirm Hindi/Urdu availability if those languages remain listed in company facts.
- The site follows the owner-provided hours (Monday–Saturday 09:00–19:00; Sunday closed). Reconcile
  the conflicting 2GIS daily 09:00–21:00 listing.
- Add review claims or social links only after verifying the current public source/profile.
- Confirm Vercel environment configuration and test WhatsApp, optional webhook, and AI handoffs
  using non-sensitive test data.

## Verification

Verified in this workspace:

- `npm test`: all 12 API tests pass.
- `npm run build`: generated 18 content/404 pages.
- `npm run audit`: no broken references, metadata issues, or template leaks.
- `npm run verify`: canonicals, language attributes, sitemap, JSON-LD and Vercel config are
  consistent.
- `npm run crawl`: all 20 generated HTML pages and 22 configured redirects pass.
- Browser checks in English and Arabic at 320, 375, 390, 768, 1024 and 1440 px found no
  horizontal overflow. Service filtering, localized quick quotes and the Arabic checklist
  handoff were exercised. Required service selection and clipboard failure feedback were also
  checked.

The browser checks used local preview content. Live Vercel variables, the external webhook, map
pin accuracy, WhatsApp delivery and Gemini provider delivery remain owner-side checks.
