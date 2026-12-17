# Quality audit remediation

## Typography

- English text now uses locally hosted IBM Plex Sans. English weights 400, 500, 600 and 700 are
  bundled from Google Fonts under the SIL Open Font License.
- Arabic text retains locally hosted IBM Plex Sans Arabic at 400 and 700.
- Reusable text tokens now cover body, secondary, metadata, functional labels, brand subtitles,
  tags and authority names.
- The previous page-wide Plus Jakarta Sans choice is no longer used by the production website or
  the guided demo.

## Shared functional sizing

- Header and footer brand subtitles are 11px or 11.34px where the component uses the shared token.
- The homepage office label is at least 12px and remains visible on mobile.
- Service tags use 12px.
- Authority names use 13.86px.
- Government portal details use 15.18px.
- Footer disclaimer uses 13.53px.
- Open-status mobile text uses 11.22px.

## Contrast

The primary secondary-text token changed from `#64737b` to `#596973`.

| Pair | Contrast |
|---|---:|
| `#596973` on `#f6f4ef` | 5.17:1 |
| `#596973` on `#ffffff` | 5.69:1 |
| Footer disclaimer effective `#bdbdbd` on `#132536` | 8.31:1 |

The footer disclaimer uses 72% white over the navy footer rather than the previous 45%.

## Kicker and copy hierarchy

- The homepage licence is a plain, small editorial line below the navigation and above the H1.
- The Services kicker was removed because “What we handle” identifies the section more clearly.
- The About kicker remains because it distinguishes the company introduction.
- Official portals, Deira centre and office-location context retain plain contextual labels.
- The corporate eyebrow was removed; the dark business panel identifies its audience through its
  heading and copy.
- The repeat rule on `.eyebrow::before` was removed. These labels no longer use small pill or
  tracked-rule treatments.

## Repeating gradients and spacing

- The only source of repeating-gradient decoration was a page-level `repeating-linear-gradient`
  in the restrained hero pass. It is removed and replaced with a clean neutral surface and the
  existing thin structural border.
- Shared spacing remains on `--gutter`, `--wrap` and the existing space tokens. Component padding
  and card gaps continue to use existing clamp-based rules instead of unrelated page overrides.

## Em-dash and service-card copy

- Unnecessary English em-dashes in the homepage and service copy were replaced with periods,
  commas or clearer sentence structure.
- The final professional-services card now reads:
  “For other transactions: powers of attorney, notarisation, medical typing, lost-passport
  guidance and company documents. We handle the route from start to finish.” This removes the
  orphaned “end.” line without changing the service meaning.

## Verification

Browser checks covered English and Arabic routes at 1920, 1440, 1280, 1024, 768, 390 and 360 px.
The 56-case pass found no new horizontal overflow, undersized reported selector text, repeating
gradient background, missing font, or browser response/console error.

The full Node test suite passes 58/58. `npm run build`, `npm run audit`, `npm run crawl`, and
`npm run verify` pass.

Remaining owner-side requirement: recheck the manually maintained 5.0/5 and 16-review Google
profile summary before it is presented as current public information.
