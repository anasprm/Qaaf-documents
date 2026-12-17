# Site-wide image entrance animation

## Motion system

- Reusable classes: `.image-reveal`, `.image-reveal--left`,
  `.image-reveal--right`, and `.image-reveal--up`.
- Directional horizontal offset is 96px on desktop and 48px on mobile.
- The upward reveal uses 36px on desktop and 24px on mobile.
- Initial opacity is 0.88. Final opacity is 1.
- Duration is 980ms with `cubic-bezier(0.16, 1, 0.3, 1)` for transforms and
  ease-out opacity.
- Scale remains 1. No spring, bounce or continuous motion is used.

The page-level JavaScript observes `.image-reveal` elements with an
IntersectionObserver at 12% visibility and an 8% bottom root margin. Each
observed element is unobserved after the one-time reveal. The homepage hero
starts promptly with two animation frames after page readiness. JavaScript
failure leaves the photographs at their normal visible state.

## Applied compositions

- Homepage hero: right.
- Homepage About photograph: left.
- Homepage full-width office photograph: restrained upward reveal.
- About story photograph: left.
- Visa and Emirates ID supporting photograph: right.
- Consultation header: left through the existing shared photo-header direction.
- Consultation document photograph: left.
- Contact supporting photograph: right.
- Shared service, business, attestation and About photo headers: alternating
  left/right according to composition.

Each photograph remains inside an existing clipped image wrapper or figure.
The text, form, header and floating controls are stationary.

## Overflow and loading

Local wrapper overflow clipping prevents translated photographs from extending
page scroll width. The existing intrinsic dimensions and `object-fit` crops
remain unchanged. No image dimensions or layout measurements are changed by
the animation.

## Reduced motion

Under `prefers-reduced-motion: reduce`, image transforms and transitions are
disabled and the photographs remain fully visible at their final dimensions.

## Browser verification

The real preview was checked for English and Arabic routes at 1440, 768, 390
and 360px. Homepage, About, Consultation, Visa and Services routes had no
horizontal overflow or missing images. The homepage hero settled to
`matrix(1, 0, 0, 1, 0, 0)` with opacity 1 after 980ms. Reduced-motion About
images resolved to `transform: none` and `opacity: 1`.

Captured Arabic mobile consultation section:

- `docs/image-reveal-consultation-ar-mobile-390.png`
