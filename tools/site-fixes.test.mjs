import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COPY } from '../src/content.mjs';
import { footer } from '../src/layout.mjs';
import { home, visa } from '../src/pages.mjs';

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
