# Site-wide image entrance animation

## Motion system

- Reusable classes: `.image-reveal`, `.image-reveal--left`,
  `.image-reveal--right`, and `.image-reveal--up`.
- Horizontal travel is responsive: 280–420px on desktop, 180–280px on tablet,
  and 100–160px on mobile. The upward office-photo reveal uses the same
  responsive distances.
- Durations are 1400ms on desktop, 1200ms on tablet, and 950ms on mobile, with
  `cubic-bezier(0.16, 1, 0.3, 1)`.
- Opacity and scale remain at 1 throughout; movement and local clipping create
  the entrance. No spring, bounce or continuous motion is used.

The page-level JavaScript observes `.image-reveal` elements with an
IntersectionObserver with a 1% threshold and an 80px bottom root margin. Each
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

Each photograph remains inside one stable, clipped image wrapper or figure.
The text, form, header and floating controls are stationary.

## Overflow and loading

Local wrapper overflow clipping prevents translated photographs from extending
page scroll width. The existing intrinsic dimensions and `object-fit` crops
remain unchanged. No image dimensions or layout measurements are changed by
the animation.

## Reduced motion

Under `prefers-reduced-motion: reduce`, image transforms and transitions are
disabled and the photographs remain fully visible at their final dimensions.

## Verification

Browser checks covered the homepage hero, homepage About image and office photo
band, the About story photo, and the consultation photo at 1440, 1024, 768 and
390px viewport widths. Measured horizontal travel was 420px, 246px, 184px and
133px respectively; durations were 1400ms, 1200ms, 1200ms and 950ms.

The homepage hero's remaining horizontal offset at 0%, 25%, 50%, 75% and 100%
of the transition was:

| Viewport | Remaining offset |
| --- | --- |
| 1440px | 420, 144, 31, 4, 0px |
| 1024px | 246, 82, 17, 2, 0px |
| 768px | 184, 69, 12, 1, 0px |
| 390px | 133, 27, 5, 0, 0px |

Across the tested pages, images loaded and settled at zero translation with
opacity 1. Wrapper and neighboring-content bounds stayed fixed, and no
horizontal overflow was detected. With reduced motion enabled, images were
immediately visible with `transform: none` and opacity 1.
