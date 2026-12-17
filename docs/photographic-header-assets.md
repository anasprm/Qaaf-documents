# Qaaf photographic header system

## Route inventory and art direction

`src/pages.mjs` shares a responsive `<picture>` header helper across the routes where a photographic introduction improves context. Every photo is decorative: the picture is `aria-hidden`, the `<img>` has an empty `alt`, and no stock subject is presented as Qaaf staff or a customer.

| Page / route | Purpose and header content | Previous top treatment and actions | Photo decision and treatment |
|---|---|---|---|
| Home (`/`, `/ar/`) | Business introduction from `t.home`; retains the WhatsApp quote, services, call, and trust links. | Two-column hero with a CSS colour/pattern treatment and a separate meeting photo. | Strongest, full-width photo header; preserves an office-information card with the verified licence, full address, hours, directions, and Deira visit link. |
| Services (`/services.html`) | Overview from `t.services`; quote and checklist actions. | Pale CSS page-head, followed by service index/list. | Landscape consultation photo, 380px minimum desktop header; service navigation remains directly below. |
| Visa & Emirates ID (`/visa-emirates-id.html`) | Service-detail introduction from `t.visa`; quote and phone actions. | Pale CSS page-head; a separate supporting photo appears in the detail content. | Landscape consultation photo, 340px minimum; service explanation remains below the header. |
| Business PRO (`/business-setup.html`) | Business service introduction from `t.business`; quote and phone actions. | Pale CSS page-head. | Professional-team photo, 340px minimum; no government-processing claim is implied by the image. |
| Attestation (`/attestation.html`) | Service-detail introduction from `t.attestation`; quote and phone actions. | Pale CSS page-head. | Landscape meeting/document photo, 340px minimum; paperwork remains visible without an overly tight portrait crop. |
| About (`/about.html`) | Company introduction from `t.about`; story and verified company facts follow. | Pale CSS page-head with a separate consultation photo in the story. | Meeting photo, 380px minimum. It is generic stock imagery, not a Qaaf office or staff portrait. |
| Consultation (`/appointment.html`) | Consultation introduction from `t.appointment`; the form and verified contact details follow. | CSS photographic background on the introduction, then the form. | Shared picture system using a professional-office photo, 360px minimum; form remains in a clean section below. |
| How it Works (`/#how`, `/ar/#how`) | Numbered steps on the homepage. | A lower-page content section, not a separate route or top introduction. | No separate photo header; keep the steps readable and avoid overlaying process copy on photography. |
| Visit Us / Deira (`/typing-centre-deira.html`) | Verified location, directions, and local-area information. | Pale CSS page-head; map and directions below. | No photo header until an accurate Qaaf premises photograph is approved. Preserve the existing map and directions. |
| Contact (`/contact.html`) | Hours, address, phone, email, WhatsApp, and map. | Pale CSS page-head; contact details, supporting photo, and one map below. | Neutral introduction keeps essential contact information prominent; retain the existing supporting photo and single map. |
| Privacy, Terms, localized 404 | Utility/legal information. | Text-oriented page introductions. | No photo header; photography would add no useful context. |

English and Arabic use the same local image sources, with localized text and preserved `dir="ltr"` / `dir="rtl"` document layout. The image itself does not mirror. RTL reverses the overlay direction so the text retains a darker field.

## Image provenance, licensing, and usage

All header images below were already present in `src/assets/photography/`; this change did not download or introduce stock assets. The listed photo pages and creators are recorded in the existing repository inventory. The Pexels source/photo and licensing pages returned HTTP 403 during the earlier review in this environment. Therefore, the current license terms and attribution requirements were **not independently verified** here. Treat these as existing candidate assets, not as newly approved/licence-cleared acquisitions, and obtain business-owner confirmation of commercial use and attribution requirements before final production sign-off.

| Header asset and local files | Source page and creator | Licence / attribution review | Pixel dimensions | Intended pages and crop |
|---|---|---|---|---|
| `qaaf-business-meeting.jpg`, `qaaf-business-meeting.webp`, `qaaf-business-meeting-800.webp` | [Pexels photo 6949395](https://www.pexels.com/photo/6949395/), Werner Pfennig | Pexels terms are the stated source policy; source and licence pages were inaccessible (HTTP 403) during review. Attribution requirement and commercial-use permission are not independently confirmed. Owner sign-off required. | JPG/WebP 1600×1067; mobile WebP 800×534 | Home, About, and Attestation. Desktop `object-position: 54% 46%`; mobile `54% 42%`. Cover crop; decorative image. |
| `qaaf-client-consultation.jpg`, `qaaf-client-consultation.webp`, `qaaf-client-consultation-800.webp` | [Pexels photo 7869310](https://www.pexels.com/photo/7869310/), Pavel Danilyuk | Pexels terms are the stated source policy; source and licence pages were inaccessible (HTTP 403) during review. Attribution requirement and commercial-use permission are not independently confirmed. Owner sign-off required. | JPG/WebP 1600×1068; mobile WebP 800×534 | Services and Visa & Emirates ID. Desktop `object-position: 52% 38%`; mobile `52% 48%`. Cover crop; decorative image. |
| `qaaf-professional-team.jpg`, `qaaf-professional-team.webp`, `qaaf-professional-team-800.webp` | [Pexels photo 7434012](https://www.pexels.com/photo/7434012/), Vlada Karpovich | Pexels terms are the stated source policy; source and licence pages were inaccessible (HTTP 403) during review. Attribution requirement and commercial-use permission are not independently confirmed. Owner sign-off required. | JPG/WebP 1600×1067; mobile WebP 800×534 | Business PRO and Consultation. Desktop `object-position: 55% 14%`; mobile `58% 34%`. Cover crop; decorative image. The stock subjects are not Qaaf employees. |
| `qaaf-document-review.jpg`, `qaaf-document-review.webp`, `qaaf-document-review-800.webp` | [Pexels photo 7658322](https://www.pexels.com/photo/7658322/), Pavel Danilyuk | Pexels terms are the stated source policy; source and licence pages were inaccessible (HTTP 403) during review. Attribution requirement and commercial-use permission are not independently confirmed. Owner sign-off required. | JPG/WebP 1600×2397; mobile WebP 534×800 | Consultation supporting image only, not a header. Existing supporting-image crop; decorative image. |

`qaaf-appointment-hero` (Pexels photo 8204972, Pavel Danilyuk; 1600×2397) is not used: its eye-test context does not suit Qaaf's document-clearing services.

### Responsive and performance behaviour

- `<picture>` provides the 800px WebP source below 760px and the 1600px WebP source otherwise, with the local JPG as fallback and intrinsic dimensions to reserve layout space.
- The homepage image is eager and `fetchpriority="high"`; secondary headers are also immediately available above the fold and are not lazy-loaded.
- Per-page `object-position` rules set distinct desktop/mobile focal points. The mobile crop is not a one-size-fits-all centered crop.
- The homepage image layer alone enters from the right over 960ms with restrained ease-out timing. Other header images use a 500ms fade. Both are disabled by `prefers-reduced-motion`; the photos remain visible without JavaScript.
- Page header heights are content-aware: home 580–680px on larger viewports; secondary headers have 320–380px minimums, and mobile uses 300–320px minimums (home is content-driven).
- No inline style is used for focal points, preserving the site's self-only style policy.

## Review status

- Before screenshots: `docs/photo-header-review/before/`.
- After screenshots: `docs/photo-header-review/after/` (captured after rendered-page verification).
- A genuine approved office or staff photograph is not present in the repository. The About and Visit Us pages do not imply stock photos are Qaaf premises or employees.
- Outstanding owner decision: confirm the Pexels assets' current licence, permitted commercial use, and attribution requirements, or supply approved Qaaf photography before production sign-off.
