import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COPY, site } from '../src/content.mjs';
import {
  googleReviewProfile,
  googleReviews,
  validateGoogleReviewData,
} from '../src/google-reviews.mjs';
import { renderGoogleReviewCard } from '../src/google-review-card.mjs';
import { breadcrumbs, customerCountBlock, footer, header, href, PAGES, visitBlock } from '../src/layout.mjs';
import {
  about,
  appointment,
  attestation,
  business,
  contact,
  deira,
  home,
  notFound,
  privacy,
  services,
  terms,
  visa,
} from '../src/pages.mjs';

test('Arabic homepage visa card includes singular search terms', () => {
  const markup = home('ar', COPY.ar);

  assert.match(markup, /data-service-terms="تأشيرة إقامة"/u);
});

test('homepage and services copy is direct in English and Arabic', () => {
  const english = `${home('en', COPY.en)}${services('en', COPY.en)}`;
  const arabic = `${home('ar', COPY.ar)}${services('ar', COPY.ar)}`;

  assert.match(english, /Typing and PRO services/u);
  assert.match(english, /Forms typed and checked/u);
  assert.doesNotMatch(
    english,
    /handled with clarity|Trusted by the people we help|Everything the form needs|in one place|without the runaround/iu,
  );
  assert.match(arabic, /معاملات دبي/u);
  assert.match(arabic, /طباعة النماذج ومراجعتها/u);
  assert.doesNotMatch(arabic, /ثقة من نخدمهم|في مكان واحد|دون لف ودوران/u);
});

test('homepage displays the verified Google review count with an animation hook', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    assert.match(markup, /data-count-up="16">16<\/strong>/);
  }
});

test('homepage Google review section uses the verified profile and honest empty state', () => {
  assert.equal(googleReviewProfile.rating, 5);
  assert.equal(googleReviewProfile.reviewCount, 16);
  assert.equal(googleReviewProfile.profileUrl, site.maps);
  assert.equal(googleReviewProfile.lastCheckedMonth, '2026-12');
  assert.deepEqual(googleReviews, []);

  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    const locale = lang === 'ar' ? 'ar-AE' : 'en-AE';
    const rating = new Intl.NumberFormat(locale, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(googleReviewProfile.rating);
    const count = new Intl.NumberFormat(locale).format(googleReviewProfile.reviewCount);
    const ratingLabel = copy.home.reviews.ratingAccessible
      .replace('{rating}', rating)
      .replace('{count}', count);

    assert.match(markup, /id="google-reviews"/);
    assert.match(markup, new RegExp(copy.home.reviews.title));
    assert.ok(markup.includes(`aria-label="${ratingLabel}"`));
    assert.match(markup, new RegExp(`href="${site.maps.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')}"`));
    assert.match(markup, new RegExp(copy.home.reviews.emptyTitle));
    assert.doesNotMatch(markup, /google-review-card|<blockquote>/);
    assert.doesNotMatch(markup, /Check Our Google Reviews|Najmat Al Noor/u);
  }
});

test('Google review data validation rejects duplicate, malformed and unverified records', () => {
  const validProfile = { ...googleReviewProfile };
  const validReview = {
    id: 'test-review-1',
    name: 'Test Reviewer',
    rating: 5,
    text: 'Test-only review fixture; never included in the production review dataset.',
    source: 'Google',
  };
  assert.equal(validateGoogleReviewData(validProfile, [validReview]), true);
  assert.throws(
    () => validateGoogleReviewData(validProfile, [{ ...validReview }, { ...validReview }]),
    /Duplicate Google review id/u,
  );
  assert.throws(
    () => validateGoogleReviewData(validProfile, [{ ...validReview, rating: 6 }]),
    /rating from 1 to 5/u,
  );
  assert.throws(
    () => validateGoogleReviewData(validProfile, [{ ...validReview, source: 'Facebook' }]),
    /identify Google as its source/u,
  );
  assert.throws(
    () =>
      validateGoogleReviewData(validProfile, [
        { ...validReview, originalUrl: 'https://example.com/not-a-google-review' },
      ]),
    /invalid originalUrl/u,
  );
});

test('Google review card escapes text, uses initials, and omits unavailable metadata links', () => {
  const fixture = {
    id: 'test-review-2',
    name: 'A & B <Reviewer>',
    rating: 4,
    text: 'Test-only & safe <review> text.',
    source: 'Google',
  };
  const markup = renderGoogleReviewCard(fixture, COPY.en.home.reviews, 'en');

  assert.match(markup, /A &amp; B &lt;Reviewer&gt;/u);
  assert.match(markup, /Test-only &amp; safe &lt;review&gt; text\./u);
  assert.match(markup, />AB<\/span>/u);
  assert.match(markup, /aria-label="4 out of 5 stars"/u);
  assert.doesNotMatch(markup, /<time\b|google-review-link|<img\b/u);
});

test('customer count and second statistic use the requested targets', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    assert.equal(copy.trust.customerCount, 1400);
    assert.equal(copy.trust.secondCustomerCount, 532);
    const markup = customerCountBlock(copy, lang);
    assert.match(markup, /class="customer-stat"/);
    assert.match(markup, /data-count-up="1400"[^>]*data-format="compact"/);
    assert.match(markup, /data-count-up="532"/);
  }
});

test('service detail contact card provides a working WhatsApp link without a duplicate quote CTA', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = visa(lang, copy);
    const aside = markup.match(/<aside class="detail-aside">([\s\S]*?)<\/aside>/)?.[1];

    assert.ok(aside, `${lang} service detail should include a contact card`);
    assert.match(aside, /href="https:\/\/wa\.me\/971521113478"/);
    assert.doesNotMatch(aside, /href="tel:\+971521113478"/);
    assert.doesNotMatch(aside, /class="btn btn-primary btn-block"/);
  }
});

test('footer WhatsApp icon links to WhatsApp rather than the phone dialer', () => {
  const markup = footer('en', COPY.en);
  const whatsappContact = markup.match(
    /<li><svg[^>]*>[\s\S]*?<\/svg><a href="([^"]+)"[^>]*aria-label="Chat on WhatsApp"/,
  );

  assert.ok(whatsappContact, 'footer should label its WhatsApp contact');
  assert.match(whatsappContact[1], /^https:\/\/wa\.me\/971521113478$/);
});

test('primary navigation links to the redesigned sections in both languages', () => {
  const english = header('services', 'en', COPY.en);
  const arabic = header('services', 'ar', COPY.ar);

  assert.match(english, /href="\/#how">How it works/);
  assert.match(english, /href="\/business-setup\.html">Business PRO/);
  assert.match(english, /href="\/contact\.html"[^>]*>Visit us/);
  assert.match(arabic, /href="\/ar#how">كيف نعمل/);
  assert.match(arabic, /href="\/ar\/business-setup\.html">خدمات الشركات PRO/);
  assert.match(arabic, /href="\/ar\/contact\.html"[^>]*>موقعنا/);
});

test('bilingual route map keeps every internal page in its selected language', () => {
  assert.equal(href('index', 'en', 'ar'), '/');
  assert.equal(href('index', 'ar', 'en'), '/ar');

  for (const id of PAGES) {
    assert.match(href(id, 'ar', 'en'), /^\/ar(?:$|\/.*\.html)$/);
  }
  for (const id of PAGES) {
    if (id === 'index') assert.equal(href(id, 'en', 'ar'), '/');
    else assert.equal(href(id, 'en', 'ar'), `/${id === 'index' ? 'index.html' : `${id}.html`}`);
  }
});

test('language switch and 404 links preserve the matching language', () => {
  const english = header('services', 'en', COPY.en);
  const arabic = header('services', 'ar', COPY.ar);

  assert.match(english, /class="lang-switch"[^>]+href="\/ar\/services\.html"/);
  assert.match(arabic, /class="lang-switch"[^>]+href="\/services\.html"/);
  assert.match(notFound('ar', COPY.ar), /href="\/ar"/);
  assert.match(notFound('ar', COPY.ar), /href="\/ar\/services\.html"/);
  assert.match(notFound('en', COPY.en), /href="\//);
  assert.match(notFound('en', COPY.en), /href="\/services\.html"/);
});

test('breadcrumbs use locale-aware absolute home routes', () => {
  assert.match(breadcrumbs('ar', COPY.ar, 'services'), /href="\/ar"/);
  assert.match(breadcrumbs('en', COPY.en, 'services'), /href="\//);
});

test('homepage restores verified office information beside the photographic hero', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    const location = visitBlock(copy, lang);

    assert.match(markup, /class="hero-actions"/);
    assert.match(markup, /class="hero photo-header photo-header--home"/);
    assert.match(markup, /class="photo-header-media photo-header-media--home[^"]*"/);
    assert.match(markup, /class="photo-header-overlay"/);
    assert.match(markup, /qaaf-business-meeting-800\.webp/);
    assert.match(markup, /class="hero-office-card"/);
    assert.match(markup, new RegExp(site.licence));
    assert.match(markup, /class="hero-office-hours"/);
    assert.match(markup, /data-open-status/);
    assert.match(markup, /fetchpriority="high"/);
    assert.doesNotMatch(markup, /class="stat-strip"/);
    assert.match(location, /class="office-showcase"/);
    assert.match(location, /<iframe[^>]+class="office-map"[^>]+loading="lazy"/);
    assert.match(location, /referrerpolicy="no-referrer-when-downgrade"/);
    assert.match(location, /allowfullscreen/);
    assert.match(location, /href="https:\/\/www\.google\.com\/maps/);
    assert.doesNotMatch(location, /office-placeholder\.svg/);
  }
});

test('Visit Us page contains contact details and no quote form', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = contact(lang, copy);

    assert.match(markup, /class="contact-info"/);
    assert.match(markup, /class="contact-visual"/);
    assert.match(markup, /qaaf-client-consultation\.webp/);
    assert.match(markup, /Need assistance\?|تحدث مع فريقنا/u);
    assert.match(markup, /class="map wide"/);
    assert.equal((markup.match(/class="map wide"/g) || []).length, 1);
    assert.doesNotMatch(markup, /<form\b/);
    assert.doesNotMatch(markup, /class="quote-form"/);
  }
});

test('photography placements are local, responsive and not mislabelled', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const homeMarkup = home(lang, copy);
    const aboutMarkup = about(lang, copy);
    const appointmentMarkup = appointment(lang, copy);
    const visaMarkup = visa(lang, copy);

    assert.match(homeMarkup, /class="hero photo-header photo-header--home"/);
    assert.match(homeMarkup, /media="\(max-width: 760px\)"/);
    assert.match(homeMarkup, /qaaf-business-meeting-800\.webp/);
    assert.match(homeMarkup, /class="home-about"/);
    assert.match(homeMarkup, /class="photo-band"/);
    assert.match(aboutMarkup, /class="page-head photo-header photo-header--about"/);
    assert.match(aboutMarkup, /class="story-photo[^"]*"/);
    assert.match(aboutMarkup, /\/assets\/photography\/qaaf-client-consultation\.webp/);
    assert.match(appointmentMarkup, /class="page-head photo-header photo-header--appointment appointment-hero"/);
    assert.match(appointmentMarkup, /class="photo-header-media photo-header-media--appointment[^"]*"/);
    assert.match(appointmentMarkup, /qaaf-document-review\.webp/);
    assert.match(visaMarkup, /qaaf-business-meeting\.webp/);
  }
});

test('photographic headers cover suitable pages while factual utility pages stay restrained', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const photoPages = [
      [home(lang, copy), 'photo-header--home'],
      [services(lang, copy), 'photo-header--services'],
      [visa(lang, copy), 'photo-header--visa-emirates-id'],
      [business(lang, copy), 'photo-header--business-setup'],
      [attestation(lang, copy), 'photo-header--attestation'],
      [about(lang, copy), 'photo-header--about'],
      [appointment(lang, copy), 'photo-header--appointment'],
    ];

    for (const [markup, pageClass] of photoPages) {
      assert.match(markup, new RegExp(`class="(?:hero|page-head) photo-header ${pageClass}`));
      assert.match(markup, /class="photo-header-media/);
      assert.match(markup, /class="photo-header-overlay"/);
      assert.doesNotMatch(markup, /<picture[^>]+style=/);
    }

    for (const markup of [
      deira(lang, copy),
      contact(lang, copy),
      privacy(lang, copy),
      terms(lang, copy),
      notFound(lang, copy),
    ]) {
      assert.doesNotMatch(markup, /class="(?:hero|page-head) photo-header/);
    }
  }
});

test('document checklist exposes a direct WhatsApp handoff fallback', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = services(lang, copy);
    assert.match(markup, /data-handoff-fallback=/);
    assert.match(markup, /data-handoff-open=/);
    assert.match(markup, /data-checklist-handoff role="status"/);
  }
});

test('quote controls use direct WhatsApp links and the quick-quote form is absent', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const homepage = home(lang, copy);
    const servicesPage = services(lang, copy);
    assert.doesNotMatch(homepage, /id="quick-quote"/);
    assert.doesNotMatch(servicesPage, /id="quick-quote"/);
    assert.match(homepage, /class="service-card-quote"/);
    assert.match(homepage, /https:\/\/wa\.me\/971521113478/);
  }
});

test('homepage does not render a gallery section', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    assert.doesNotMatch(markup, /id="gallery"/);
    assert.doesNotMatch(markup, /instagram-gallery|instagram-post|gallery-rating/);
  }
});

test('floating chat and WhatsApp controls use circular 54px geometry', () => {
  const css = readFileSync(new URL('../src/assets/styles.css', import.meta.url), 'utf8');

  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[\s\S]*?width: 54px;/u);
  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[\s\S]*?height: 54px;/u);
  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[\s\S]*?border-radius: 50% !important;/u);
  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[\s\S]*?display: flex;/u);
  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[\s\S]*?justify-content: center;/u);
  assert.match(css, /\.qaaf-assistant\s*\{[\s\S]*?bottom: calc\(84px/u);
  assert.match(css, /\.float-cta\s*\{[\s\S]*?bottom: max\(20px/u);

  assert.match(css, /\.float-wa\s*\{[\s\S]*?background: var\(--red\)/u);
  assert.match(css, /\.assistant-launcher[\s\S]*?background: var\(--ink\)/u);
});

test('prominent photographs use the reusable clipped image-reveal system', () => {
  const css = readFileSync(new URL('../src/assets/styles.css', import.meta.url), 'utf8');
  const mainJs = readFileSync(new URL('../src/assets/main.js', import.meta.url), 'utf8');

  assert.match(css, /\.image-reveal--left/u);
  assert.match(css, /\.image-reveal--right/u);
  assert.match(css, /\.image-reveal--up/u);
  assert.match(css, /--image-reveal-duration:\s*1400ms/u);
  assert.match(css, /--image-reveal-duration:\s*1200ms/u);
  assert.match(css, /--image-reveal-duration:\s*950ms/u);
  assert.match(css, /clamp\(-420px,\s*-32vw,\s*-280px\)/u);
  assert.match(css, /clamp\(180px,\s*24vw,\s*280px\)/u);
  assert.match(css, /clamp\(100px,\s*34vw,\s*160px\)/u);
  assert.match(css, /html\.js \.image-reveal img\s*\{[^}]*opacity:\s*1;/u);
  assert.match(
    css,
    /transition:\s*transform var\(--image-reveal-duration\) cubic-bezier\(0\.16,\s*1,\s*0\.3,\s*1\)/u,
  );
  assert.match(css, /prefers-reduced-motion:\s*reduce/u);
  assert.match(mainJs, /new IntersectionObserver/u);
  assert.match(mainJs, /observer\.unobserve/u);
  assert.match(mainJs, /rootMargin:\s*'0px 0px 80px 0px'/u);
  assert.match(mainJs, /threshold:\s*0\.01/u);

  for (const [lang, copy] of Object.entries(COPY)) {
    const homeMarkup = home(lang, copy);
    const aboutMarkup = about(lang, copy);
    const appointmentMarkup = appointment(lang, copy);
    const visaMarkup = visa(lang, copy);

    assert.match(homeMarkup, /photo-header-media--home[^>]*image-reveal[^>]*image-reveal--right/u);
    assert.match(homeMarkup, /home-about-photo image-reveal image-reveal--left/u);
    assert.match(homeMarkup, /<picture class="image-reveal image-reveal--up"/u);
    const homeAboutMarkup = homeMarkup.match(
      /<figure class="home-about-photo[^>]*>([\s\S]*?)<\/figure>/u,
    )?.[1];
    assert.ok(homeAboutMarkup, `${lang} homepage should contain its About photograph`);
    assert.doesNotMatch(homeAboutMarkup, /class="image-reveal/u);
    assert.match(aboutMarkup, /story-photo image-reveal image-reveal--left/u);
    assert.match(appointmentMarkup, /appointment-photo image-reveal image-reveal--left/u);
    assert.match(visaMarkup, /detail-photo image-reveal image-reveal--right/u);
  }
});

test('floating chat close state and WhatsApp control styles are scoped correctly', () => {
  const css = readFileSync(new URL('../src/assets/styles.css', import.meta.url), 'utf8');

  assert.doesNotMatch(css, /^\*,\s*\*::before,\s*\*::after\s*\{[\s\S]*?border-radius:\s*0\s*!important/u);
  assert.match(css, /\.float-wa span\s*\{\s*display:\s*none\s*!important/u);
  assert.match(css, /\.assistant-launcher \.assistant-launcher-close\s*\{[\s\S]*?display:\s*none\s*!important/u);
  assert.match(css, /\.assistant-launcher\[aria-expanded="true"\] \.assistant-launcher-close\s*\{[\s\S]*?display:\s*grid\s*!important/u);
  assert.doesNotMatch(css, /\.float-wa::after/u);
  assert.match(css, /\.assistant-launcher\[aria-expanded="true"\]\s*\{[\s\S]*?width:\s*54px\s*!important/u);
});

test('all website corner radii are zero except the two floating actions', () => {
  const css = readFileSync(new URL('../src/assets/styles.css', import.meta.url), 'utf8');
  const declaredRadii = [...css.matchAll(/^\s*border-radius:\s*([^;]+);/gmu)].map(
    (match) => match[1].trim(),
  );

  assert.ok(declaredRadii.length > 100, 'audit should cover all component radius declarations');
  assert.equal(declaredRadii.filter((radius) => radius === '50% !important').length, 1);
  assert.equal(declaredRadii.filter((radius) => radius === '50%').length, 0);
  assert.match(css, /\.float-wa,\s*\.assistant-launcher\s*\{[^}]*border-radius:\s*50%\s*!important/u);
  assert.ok(
    declaredRadii.every((radius) => radius === '0' || radius === '50% !important' || radius === '50%'),
    `unexpected rounded-corner declarations: ${declaredRadii.filter((radius) => radius !== '0' && radius !== '50% !important' && radius !== '50%').join(', ')}`,
  );
  assert.match(css, /--radius:\s*0;/u);
  assert.match(css, /--radius-sm:\s*0;/u);
  assert.match(css, /--radius-pill:\s*0;/u);
});
