import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COPY } from '../src/content.mjs';
import { footer, header, visitBlock } from '../src/layout.mjs';
import { contact, home, services, visa } from '../src/pages.mjs';

test('Arabic homepage visa card includes singular search terms', () => {
  const markup = home('ar', COPY.ar);

  assert.match(markup, /data-service-terms="تأشيرة إقامة"/u);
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

  assert.match(english, /href="\.\/#how">How it works/);
  assert.match(english, /href="business-setup\.html">Business PRO/);
  assert.match(english, /href="contact\.html"[^>]*>Visit us/);
  assert.match(arabic, /href="\.\/#how">كيف نعمل/);
  assert.match(arabic, /href="business-setup\.html">خدمات الشركات PRO/);
  assert.match(arabic, /href="contact\.html"[^>]*>موقعنا/);
});

test('homepage uses an interactive office map and keeps lightweight performance behavior', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = home(lang, copy);
    const location = visitBlock(copy, lang);

    assert.match(markup, /class="hero-actions"/);
    assert.match(markup, /hero-office-license/);
    assert.doesNotMatch(markup, /class="stat-strip"/);
    assert.match(location, /class="office-showcase"/);
    assert.match(location, /<iframe[^>]+class="office-map"[^>]+loading="lazy"/);
    assert.match(location, /referrerpolicy="no-referrer-when-downgrade"/);
    assert.match(location, /allowfullscreen/);
    assert.match(location, /href="https:\/\/www\.google\.com\/maps/);
    assert.doesNotMatch(location, /office-placeholder\.svg/);
  }
});

test('contact quote form exposes a real WhatsApp fallback action', () => {
  for (const [lang, copy] of Object.entries(COPY)) {
    const markup = contact(lang, copy);

    assert.match(markup, /data-contact-result role="status" hidden/);
    assert.match(markup, /data-fallback-label=/);
    assert.match(markup, /data-fallback-open=/);
    assert.match(markup, /data-contact-fallback-link target="_blank"/);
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
