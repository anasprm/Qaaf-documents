import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COPY } from '../src/content.mjs';
import { serviceUpdates } from '../src/layout.mjs';

const renderGallery = (count) =>
  serviceUpdates(
    'en',
    COPY.en,
    Array.from({ length: count }, (_, index) => `${index + 1}.jpg`),
  );

const postsIn = (markup) =>
  [...markup.matchAll(/<button class="instagram-post"[^>]*>[\s\S]*?<\/button>/g)].map(
    (match) => match[0],
  );

const isHidden = (post) => /^<button\b[^>]*\shidden(?:\s|>)/.test(post);

test('gallery with fewer than six posts shows all and has no toggle', () => {
  const markup = renderGallery(4);
  const posts = postsIn(markup);

  assert.equal(posts.length, 4);
  assert.equal(posts.filter(isHidden).length, 0);
  assert.doesNotMatch(markup, /data-gallery-toggle/);
});

test('gallery with exactly six posts has no toggle', () => {
  const markup = renderGallery(6);
  const posts = postsIn(markup);

  assert.equal(posts.length, 6);
  assert.equal(posts.filter(isHidden).length, 0);
  assert.doesNotMatch(markup, /data-gallery-toggle/);
});

test('gallery with more than six posts hides extras and includes the toggle', () => {
  const markup = renderGallery(8);
  const posts = postsIn(markup);

  assert.equal(posts.length, 8);
  assert.equal(posts.filter(isHidden).length, 2);
  assert.match(markup, /data-gallery-toggle/);
});
