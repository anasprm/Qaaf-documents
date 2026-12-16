import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COPY } from '../src/content.mjs';
import { breadcrumbs, customerCountBlock, footer, header, href, PAGES, visitBlock } from '../src/layout.mjs';
import { about, appointment, contact, home, notFound, services, visa } from '../src/pages.mjs';

test('Arabic homepage visa card includes singular search terms', () => {
  const markup = home('ar', COPY.ar);

  assert.match(markup, /data-service-terms="تأشيرة إقامة"/u);
});

test('homepage displays the verified Google review count with an animation hook', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    assert.match(markup, /data-count-up="16">16<\/strong>/);
  }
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

test('homepage uses an interactive office map and keeps lightweight performance behavior', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    const location = visitBlock(copy, lang);

    assert.match(markup, /class="hero-actions"/);
    assert.match(markup, /class="hero-visual hero-photo"/);
    assert.match(markup, /qaaf-business-meeting-800\.webp/);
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

    assert.match(homeMarkup, /class="hero-visual hero-photo"/);
    assert.match(homeMarkup, /qaaf-business-meeting-800\.webp/);
    assert.match(homeMarkup, /class="home-about"/);
    assert.match(homeMarkup, /class="photo-band"/);
    assert.match(aboutMarkup, /class="story-photo"/);
    assert.match(aboutMarkup, /\/assets\/photography\/qaaf-client-consultation\.webp/);
    assert.match(appointmentMarkup, /class="page-head appointment-hero"/);
    assert.match(appointmentMarkup, /qaaf-document-review\.webp/);
    assert.match(visaMarkup, /qaaf-business-meeting\.webp/);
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
