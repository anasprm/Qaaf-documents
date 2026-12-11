# Website fix verification

## Automated checks

Run from the project root. Final results after the fixes:

- `npm test` — passed, 18/18 tests, including Arabic search-term rendering, service-detail
  WhatsApp targets, and removal of the repeated sidebar quote CTA.
- `npm run build` — passed; regenerated 18 localized and not-found pages.
- `npm run audit` — passed; checked 18 HTML pages and 72 generated files with no problems.
- `npm run verify` — passed; Vercel configuration, canonical URLs, sitemap, and structured data
  are consistent.
- `npm run crawl` — passed; all 20 pages and 22 configured redirects were reachable.

## Browser checks from the audit

- Responsive Chromium checked 128 English/Arabic route and viewport combinations; no page-level
  horizontal overflow or `lang`/`dir`/H1 mismatch was found.
- The production site was smoke-checked at 28 route/viewport combinations.
- Tested language switching and mobile navigation, service search, checklist state/copy/handoff,
  gallery expansion in English and Arabic, quote-form validation and URL generation with a stub,
  assistant error and long-response recovery, and Dubai opening/closing/Sunday boundaries.
- The Google Maps frame loaded.

## Live deployment

After commit `e267fd0` was pushed to `main`, `https://qaafdocuments.vercel.app` served the updated
site. Production browser checks confirmed the Arabic singular visa search, in-viewport assistant
panel, corrected WhatsApp links, and single primary quote action on the visa detail page.

## Fix-specific regression checks

- Arabic browser check: `تأشيرة` shows the visa card; a non-matching query hides cards and exposes
  the empty state; clearing the query returns to the default list.
- Contact browser check: footer and service-detail WhatsApp-icon links target
  `https://wa.me/971521113478`; the service-detail sidebar has no competing quote button, while
  the hero retains one primary quote action.
- Responsive assistant browser check: at 320×568 and 375×812, English and Arabic panels fit within
  the browser's layout viewport. The Arabic homepage displays the full location paragraph twice
  (hero and visit section) and no longer repeats it in the “Why” note.

## Limits

Responsive Chromium emulation is not a substitute for physical iOS/Android testing. Native
keyboard/pinch behavior, accessibility automation, live WhatsApp sending, Gemini provider
delivery, webhook delivery, and Lighthouse were not tested. See the owner checks in
[full-website-audit.md](./full-website-audit.md).
