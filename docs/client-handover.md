# Qaaf Documents website handover

## Delivered

- Bilingual English/Arabic static site with language-specific document direction.
- Dubai-time opening badge for Monday–Saturday, 09:00–19:00, with Sunday closed.
- Service filtering, quote-only service cards, document checklist, and WhatsApp quote builders.
- Corporate enquiry section, official authority links, and embedded office map.
- Google Street View embed showing the building exterior, with Google attribution and an October
  2022 capture date.
- Clean URL redirects that preserve the existing `.html` pages and canonicals.
- A verified 5.0/5 Google rating from 16 reviews, linked to the exact Google Maps business profile.
  Individual review quotes and `aggregateRating` structured data remain omitted.
- Archived local campaign gallery, clearly labeled so old procedure or date information is not
  presented as current.
- No Instagram profile link, third phone number, or same-day guarantee.
- Production SEO, security, accessibility, performance and release evidence is recorded in
  [production-audit.md](./production-audit.md).

## Deployment and integrations

Deploy the project root to Vercel with `node build.mjs` as the build command and `dist` as the output.
The Vercel build configuration is in `vercel.json`; `build.mjs` also emits the matching redirects
into `dist/vercel.json`.

The brochure forms create WhatsApp links in the visitor's browser; there is no lead database.
The optional consent-based lead backup needs `LEAD_WEBHOOK_URL`. The AI assistant needs
`GEMINI_API_KEY`. Vercel environment configuration and the external webhook are not verifiable from
this repository. A non-sensitive live Gemini UI request was smoke-tested; no key was inspected.
Do not copy secret values into this document or the repository.

The office map uses a configured Dubai location and a Google Maps iframe; it loaded on both
production contact-page locales. Confirm the pin against the office entrance before making it the
definitive customer route.

## Owner confirmations before handover

- Confirm that `info@qaafdxb.ae` is active.
- Confirm the office address, map pin, and DET licence number 1529320. The supplied address names
  Al Habtoor Building; the Google listing and October 2022 Street View identify the building as
  Abu Hail Centre, M10. Confirm these names refer to the same office.
- Confirm Hindi/Urdu availability if those languages remain listed in company facts.
- The site follows the owner-provided hours (Monday–Saturday 09:00–19:00; Sunday closed). Reconcile
  the conflicting 2GIS daily 09:00–21:00 listing.
- Recheck the Google rating and review count when updating the website; Google showed 5.0 from 16
  reviews when checked in December 2026. Individual review wording has not been republished.
- Confirm Vercel environment configuration and test WhatsApp, optional webhook, and AI handoffs
  using non-sensitive test data.
- Confirm the optional lead webhook processor, its retention period and the privacy contact before
  publishing a standalone privacy policy. Current privacy details are shown beside the AI and form
  interactions; the repository does not establish third-party or hosting retention.

## Verification

Verified in this workspace:

- `npm test`: all 18 API, layout and behavior tests pass.
- `npm run build`: generated 18 content/404 pages.
- `npm run audit`: no broken references, metadata issues, or template leaks; API paths are
  excluded from crawling.
- `npm run verify`: canonicals, language attributes, sitemap, JSON-LD and Vercel config are
  consistent, including the hashed Content Security Policy in Vercel and Apache output.
- `npm run crawl`: all 20 generated HTML pages and 22 configured redirects pass.
- Browser checks in English and Arabic at 320, 375, 390, 768, 1024 and 1440 px found no
  horizontal overflow. Service filtering, localized quick quotes and the Arabic checklist
  handoff were exercised. Required service selection and clipboard failure feedback were also
  checked.

Interactive feature checks used local preview content unless noted above. Production smoke checks on
2026-12-11 confirmed all 16 English/Arabic content routes returned HTTP 200 with correct language
and direction, the deployed CSP and `/api/` crawl exclusion, map-frame loading in both contact-page
locales, a non-sensitive live Gemini UI response, and visible keyboard focus on the homepage skip
link. No CSP violations or JavaScript exceptions occurred. WhatsApp messages were not sent, and no
real lead was sent to the optional webhook. Its provider, configuration and retention remain
unverified. Address naming, mailbox activity, hours and other business facts still require owner
confirmation.
