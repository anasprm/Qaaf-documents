# Qaaf Documents website audit

## Scope and implementation

The site is a static Node.js ESM generator. Shared templates live in `src/pages.mjs` and
`src/layout.mjs`; English and Arabic content is in `src/content.mjs`; client interactions and
responsive styling are in `src/assets/main.js` and `src/assets/styles.css`.

The audit covered eight page families in English and Arabic (home, services, visa and Emirates ID,
business setup, attestation, Deira centre, about, and contact), plus the localized not-found pages.
It included service-search behavior, common contact links, service-detail calls to action, homepage
location copy, responsive assistant placement, language/direction attributes, and the site's
existing build, audit, deployment-metadata, and route-crawl checks.

## Findings and disposition

| ID | Finding | Disposition |
| --- | --- | --- |
| A01 | A singular Arabic visa query such as `تأشيرة` did not match the plural service-card title. | Added localized search terms to the visa card and included those terms in client-side matching. |
| A02 | Links paired with WhatsApp icons in the footer and service-detail contact cards opened the phone dialer. | Changed them to `wa.me` links with a localized accessible label. |
| A03 | At narrow mobile widths, the English assistant panel extended about 3px beyond the viewport edge. | Constrained panel width by both left and right safe-area insets. |
| A04 | The homepage repeated the same detailed location paragraph in the hero, “Why” note, and visit section. | Removed the redundant paragraph from the “Why” note while retaining its Deira-centre link. |
| A05 | Service-detail pages repeated the same prominent quote button in the hero and sidebar, alongside duplicated contact-page copy. | Kept the main quote action and replaced the sidebar with concise contact details and functional phone/WhatsApp links. |

## Owner checks that remain open

These are content/business confirmations, not software defects. No unconfirmed facts were changed:

- Confirm that `info@qaafdxb.ae` is active.
- Confirm that “Al Habtoor Building” and “Abu Hail Centre, M10” identify the same office and that
  the map pin and licence number 1529320 are correct.
- Confirm Hindi/Urdu service availability.
- Confirm the “usually within the hour” response-time claim remains accurate.
- Reconcile the owner-provided Monday–Saturday 09:00–19:00 hours with the conflicting 2GIS listing.
- Recheck the Google rating and review count before republishing them.
- Confirm Vercel environment configuration and test WhatsApp, optional webhook, and AI handoffs
  using non-sensitive test data.

## Limits

Browser checks used responsive Chromium emulation, not physical iOS or Android devices. Native
keyboard behavior, pinch gestures, screen-reader use, Lighthouse, live Gemini delivery, webhook
delivery, real WhatsApp sending, and penetration testing were not verified.
