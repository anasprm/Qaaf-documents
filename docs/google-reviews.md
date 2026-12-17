# Google reviews section

The homepage review section uses manually maintained summary data from
[`src/google-reviews.mjs`](../src/google-reviews.mjs). The repository handover records a 5.0/5
rating from 16 Google reviews, checked in December 2026. The section labels this as the most recent
profile check; it is not live Google data and is not included in structured data.

The review action links to Qaaf's configured Google Maps business profile in `src/content.mjs`
(`site.maps`, including the verified place ID). No Google widget, API, scraping, or third-party
runtime request is used.

## Individual review content

`googleReviews` is intentionally empty: no individual Qaaf review wording or reviewer information
has been approved for republication in this repository. The production homepage therefore shows a
clear explanation and links to the original Google profile instead of fabricated cards. The card
renderer supports reviewed records when the business supplies approved source content.

Before adding records, obtain the exact review text and any allowed reviewer name, date, avatar, and
original review URL. Preserve the wording; do not infer missing fields or represent a sample as a
customer review. The data validator requires a unique ID, reviewer name, integer rating from 1 to 5,
non-empty original text, and `source: "Google"`. Date, avatar URL, review URL, and language are
optional. Missing avatars render initials, and failed avatar loads fall back to those initials.
Individual "View on Google" links are omitted when an original URL is unavailable.

Recheck and update the business rating, review count, and `lastCheckedMonth` against Qaaf's Google
Business Profile before future publication. Do not describe the summary as live. The December 2026
summary is the latest verified value found in the repository; the business owner must confirm it
remains current before a later release.
