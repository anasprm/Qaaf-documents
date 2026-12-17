# Qaaf image inventory

## Production photography

| Asset | Source | Dimensions | Format | Current usage | Crop/focal point |
|---|---|---:|---|---|---|
| `qaaf-client-consultation` | Pexels 7869310, Pavel Danilyuk — https://www.pexels.com/photo/7869310/ | 1600 x 1068; 800 x 534 | JPG/WebP | Services and Visa & Emirates ID headers; About story; Contact support | Header desktop `52% 38%`, mobile `52% 48%`; content crops remain component-specific |
| `qaaf-document-review` | Pexels 7658322, Pavel Danilyuk — https://www.pexels.com/photo/7658322/ | 1600 x 2397; 534 x 800 | JPG/WebP | Appointment supporting image only | Existing supporting-image crop; not used as a wide header |
| `qaaf-professional-team` | Pexels 7434012, Vlada Karpovich — https://www.pexels.com/photo/7434012/ | 1600 x 1067; 800 x 534 | JPG/WebP | Business PRO and Consultation headers; homepage photo band | Header desktop `55% 14%`, mobile `58% 34%`; subjects are stock professionals, not Qaaf staff |
| `qaaf-business-meeting` | Pexels 6949395, Werner Pfennig — https://www.pexels.com/photo/6949395/ | 1600 x 1067; 800 x 534 | JPG/WebP | Homepage, About and Attestation headers; Visa/Emirates ID supporting image | Header desktop `54% 46%`, mobile `54% 42%`; content crop remains component-specific |
| `qaaf-appointment-hero` | Pexels 8204972, Pavel Danilyuk — https://www.pexels.com/photo/8204972/ | 1600 x 2397 | JPG/WebP | Reserve; no current public placement |  |

## Existing assets

| Asset | Dimensions | Current usage/status |
|---|---:|---|
| `logo-mark.png` | 512 x 512 | Header and brand mark |
| `logo-full.png` | 980 x 955 | Large brand asset |
| `office-placeholder.svg` | 1200 x 500 viewBox | Neutral illustration; not used as a photograph |
| `posters/*.jpg` | Mixed 201–1080 px; many 335 x 597 or 399 x 501 | Existing promotional assets; no live page references found |
| Favicons/icon PNG | 48–512 px | Browser icons |

## Usage status

- Primary Pexels photography is locally stored and served with responsive WebP sources plus JPG fallbacks.
- Landscape headers use 800 px mobile and 1600 px desktop variants; the portrait document-review photo uses its 534 x 800 mobile variant.
- Pexels live photo/licensing pages returned 403 in this environment. Commercial-use and attribution requirements are not independently confirmed; owner sign-off is required before final licensing sign-off.
- No stock subjects are labelled as Qaaf employees or customers.
- See `docs/photographic-header-assets.md` for page-by-page crop/focal points, image semantics, and licensing review status.
