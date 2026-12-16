# Reference implementation matrix

| Reference element | Evidence | Qaaf implementation | Existing component reused | Status | Verification |
|---|---|---|---|---|---|
| Compact persistent header | Contact sheet frames 1-26; desktop and mobile navigation | Logo left, services/navigation centered, language switch and WhatsApp CTA right; mobile menu at 390 px | `logo()`, `header()`, `.site-header`, `.nav-toggle` | Implemented | Header route checks and 375 px viewport overflow check |
| High-impact homepage hero | Frames 1, 2, 13, 14; large headline and office context | Navy editorial hero with red primary CTA, Arabic/English copy and verified Deira office card | `.hero-grid`, `.hero-office-card`, `heroActions()` | Implemented | Desktop/mobile screenshots, build and crawl |
| Trust/licence strip | Top hero copy and office card in reference | Verified DET licence, Hor Al Anz location and bilingual service indicators | `.trust-row`, `.hero-office-license` | Implemented | Source fact check; no invented metrics |
| Services catalogue | Frames 3-5 and 14-16; repeating image/card pattern | Responsive six-category icon/card system with search and service detail routes | `.service-grid`, `.service-card`, `pages.services` | Implemented | 51-test suite and desktop/mobile route inspection |
| Authority links | Visible reference service/company breadth | Verified authority chips/links for GDRFA, ICP, MOHRE, DET, MOFA, DHA, Ejari and courts | `authoritiesBand()` | Implemented | Source and link audit |
| Process/how-it-works | Frames 6-8 | Three-step process: send details, confirm scope/fee, prepare/follow up | `.steps`, `t.home.steps` | Implemented | Rendered in both locales |
| About preview and differentiators | Frames 9-11 and 12 | Red/ink editorial “why” block plus dedicated bilingual About route | `.why-grid`, `pages.about` | Implemented | Route build and crawl |
| Consultation/contact block | Frames 15-18, 21-23 | Contact page and dedicated consultation page with accessible WhatsApp handoff form | `.contact-grid`, `.quote-form`, `pages.contact`, `pages.appointment` | Implemented | Validation, fallback action and build tests |
| Date/time preference | Appointment frame 23 | Optional preferred date/time inputs; explicitly not a confirmed appointment | `quote-form` and `main.js` date validation | Implemented | Submission copy and no fake-confirmation language |
| Office/hours and map | Frames 18-21 | Verified office list, Dubai-time open/closed pill and Google Maps embed | `.contact-list`, `.hours`, `[data-open-status]`, `visitBlock()` | Implemented | Local route and browser viewport checks |
| Strong closing CTA | Frames 8, 16 and 26 | Red closing CTA with phone and WhatsApp actions | `ctaBand()` | Implemented | Crawl verifies phone and WhatsApp destinations |
| Substantial dark footer | Frames 7, 11, 17, 19, 21, 25 | Multi-column deep-ink footer with services, company, consultation and verified contact details | `footer()` | Implemented | Both locale builds and audit |
| About page banner and overview | Frames 9-11 | Localized page banner, company facts, service approach and CTA | `pages.about`, `.page-head` | Implemented | Route and heading audit |
| Services detail pages | Frame patterns 14-16 | Dedicated Visa/Emirates ID, Business Setup, Attestation and Deira pages | `pages.visa`, `pages.business`, `pages.attestation`, `pages.deira` | Implemented | 18 core/localized pages build |
| Contact page | Frames 18-21 | Page banner, contact methods, form, business hours and map | `pages.contact`, `.contact-grid` | Implemented | Browser route and form validation |
| Reviews/testimonials | Frames 6-8 show reference review cards | No fabricated quotes or ratings; trusted process/authority alternative only | `.why-list`, verified office facts | Implemented safely | Documented in gap decisions |
| Privacy/terms routes | Not established in reference frames | Cautious bilingual draft pages marked for legal review | `.legal-page`, `pages.privacy`, `pages.terms` | Implemented draft | Build and route audit |
| 404 and error states | Reference has no complete 404 evidence | Existing localized 404 with homepage and services recovery links | `notFound()` | Implemented | Localized build and crawler |
| Mobile menu and responsive grid | Not visible in recording; inferred requirement | Accessible button/menu, logical RTL properties, two/one-column breakpoints | `.nav-toggle`, responsive CSS and `main.js` | Implemented | 390 px viewport, no horizontal overflow |
| Reduced motion | Not visible in reference | Page veil, page transitions and reveals disabled with `prefers-reduced-motion` | CSS and `main.js` | Implemented | Source check and browser media support |
