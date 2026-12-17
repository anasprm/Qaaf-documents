import { validateGoogleReviewRecord } from './google-reviews.mjs';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/gu, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });

const initialsFor = (name) =>
  Array.from(
    name
      .trim()
      .split(/\s+/u)
        .filter((part) => /[\p{L}\p{N}]/u.test(part))
      .slice(0, 2)
      .map((part) => Array.from(part)[0] || '')
      .join(''),
  )
    .join('')
    .toLocaleUpperCase();

export function renderGoogleReviewCard(review, labels, lang = 'en') {
  validateGoogleReviewRecord(review);

  const locale = lang === 'ar' ? 'ar-AE' : 'en-AE';
  const date = review.date
    ? new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${review.date}T12:00:00Z`))
    : '';
  const ratingLabel = labels.ratingLabel.replace('{rating}', String(review.rating));
  const avatar = review.avatarUrl
    ? `<img data-review-avatar src="${escapeHtml(review.avatarUrl)}" width="42" height="42" loading="lazy" decoding="async" alt="">
      <span class="google-review-avatar-fallback" aria-hidden="true" hidden>${escapeHtml(initialsFor(review.name))}</span>`
    : `<span class="google-review-avatar-fallback" aria-hidden="true">${escapeHtml(initialsFor(review.name))}</span>`;
  const reviewLink = review.originalUrl
    ? `<a class="google-review-link" href="${escapeHtml(review.originalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.viewOnGoogle)}</a>`
    : '';

  return `
<li class="google-review-item">
  <article class="google-review-card">
    <header class="google-review-card-header">
      <span class="google-review-avatar" aria-hidden="true">${avatar}</span>
      <span class="google-review-person">
        <span class="google-review-name">${escapeHtml(review.name)}</span>
        ${date ? `<time class="google-review-date" datetime="${escapeHtml(review.date)}">${escapeHtml(date)}</time>` : ''}
      </span>
    </header>
    <p class="google-review-stars" role="img" aria-label="${escapeHtml(ratingLabel)}" dir="ltr">${'★'.repeat(
      review.rating,
    )}${'☆'.repeat(5 - review.rating)}</p>
    <blockquote>${escapeHtml(review.text)}</blockquote>
    <footer class="google-review-card-footer">
      <span class="google-review-source">Google</span>
      ${reviewLink}
    </footer>
  </article>
</li>`.trim();
}
