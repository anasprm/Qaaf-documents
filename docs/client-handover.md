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

## Business verification status

- The owner-provided business information is treated as verified for internal-preview purposes.
- No additional owner confirmation is recorded as outstanding in this workspace.
- Vercel environment configuration and the optional lead webhook should still receive a final
  non-sensitive integration test before public launch. The repository does not establish the
  webhook provider's retention period or a third-party AI/hosting retention period.

## Verification

Verified in this workspace:

- `npm test`: all 22 API, layout and behavior tests pass.
- `npm run build`: generated 18 content/404 pages.
- `npm run audit`: no broken references, metadata issues, or template leaks; API paths are
  excluded from crawling.
- `npm run verify`: canonicals, language attributes, sitemap, JSON-LD and Vercel config are
  consistent, including the hashed Content Security Policy in Vercel and Apache output.
- `npm run crawl`: all 20 generated HTML pages and 22 configured redirects pass.
- Browser checks covered English and Arabic routes at 320, 360, 375, 390, 430, 768, 1024 and
  1440 px. The tested routes included `/`, `/contact.html`, `/services.html`,
  `/visa-emirates-id.html`, `/about.html`, `/ar/`, `/ar/contact.html`, `/404.html` and
  `/ar/404.html`. No horizontal overflow or broken page layout was found. Service filtering,
  mobile navigation, localized quote validation and checklist handoff were exercised.
- Live Qaaf comparison: `https://qaafdocuments.vercel.app/` was opened in browser automation and
  matched the local homepage title and English navigation. No live-only defect was identified.
- Quote controls were converted to direct WhatsApp enquiry links. The embedded "Get a Quick Quote"
  form was removed so visitors no longer submit a quote into a broken local interaction.
- The floating AI launcher uses a fixed 56 × 56 px circular control on desktop and mobile. Its
  idle and hover sizes match the floating WhatsApp control instead of expanding to a wide tab.
- Corrected screenshots are stored in `docs/screenshots/`: `home-desktop.png`, `home-mobile.png`,
  `home-ar-mobile.png`, `how-desktop.png`, `contact-mobile.png`, `contact-ar-mobile.png`,
  `services-desktop.png`, `services-mobile.png`, `visa-desktop.png`, `404-mobile.png`, and
  `404-ar-mobile.png`.

Interactive feature checks used local preview content unless noted above. Production smoke checks on
2026-12-11 confirmed all 16 English/Arabic content routes returned HTTP 200 with correct language
and direction, the deployed CSP and `/api/` crawl exclusion, map-frame loading in both contact-page
locales, a non-sensitive live Gemini UI response, and visible keyboard focus on the homepage skip
link. No CSP violations or JavaScript exceptions occurred. WhatsApp messages were not sent, and no
real lead was sent to the optional webhook. Its provider, configuration and retention remain
unverified. Address naming, mailbox activity, hours and other business facts still require owner
confirmation.
