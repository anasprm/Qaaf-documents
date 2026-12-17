import { site } from './content.mjs';

export const googleReviewProfile = Object.freeze({
  businessName: site.name,
  rating: 5.0,
  reviewCount: 16,
  profileUrl: site.maps,
  source: 'Google Business Profile',
  lastCheckedMonth: '2026-12',
});

export const googleReviews = Object.freeze([]);

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

const isGoogleUrl = (value) => {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'google.com' ||
        url.hostname.endsWith('.google.com') ||
        ['goo.gl', 'g.page', 'maps.app.goo.gl'].includes(url.hostname))
    );
  } catch {
    return false;
  }
};

const isIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};

export function validateGoogleReviewRecord(review) {
  if (!review || typeof review !== 'object') {
    throw new TypeError('Google review must be an object');
  }
  for (const field of ['id', 'name', 'text']) {
    if (typeof review[field] !== 'string' || !review[field].trim()) {
      throw new TypeError(`Google review is missing a valid ${field}`);
    }
  }
  if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) {
    throw new RangeError(`Google review "${review.id}" must have a rating from 1 to 5`);
  }
  if (review.source !== 'Google') {
    throw new TypeError(`Google review "${review.id}" must identify Google as its source`);
  }
  if (review.date !== undefined && !isIsoDate(review.date)) {
    throw new TypeError(`Google review "${review.id}" has an invalid date`);
  }
  if (review.avatarUrl !== undefined && !isHttpsUrl(review.avatarUrl)) {
    throw new TypeError(`Google review "${review.id}" has an invalid avatarUrl`);
  }
  if (review.originalUrl !== undefined && !isGoogleUrl(review.originalUrl)) {
    throw new TypeError(`Google review "${review.id}" has an invalid originalUrl`);
  }
  if (review.language !== undefined && !['en', 'ar'].includes(review.language)) {
    throw new TypeError(`Google review "${review.id}" has an unsupported language`);
  }
  return true;
}

export function validateGoogleReviewData(profile, reviews) {
  if (!profile || typeof profile !== 'object' || !profile.businessName?.trim()) {
    throw new TypeError('Google review profile must have a business name');
  }
  if (!Number.isFinite(profile.rating) || profile.rating < 0 || profile.rating > 5) {
    throw new RangeError('Google review profile rating must be between 0 and 5');
  }
  if (!Number.isInteger(profile.reviewCount) || profile.reviewCount < 0) {
    throw new RangeError('Google review profile count must be a non-negative integer');
  }
  if (!isGoogleUrl(profile.profileUrl)) {
    throw new TypeError('Google review profile URL must point to Google over HTTPS');
  }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/u.test(profile.lastCheckedMonth)) {
    throw new TypeError('Google review profile must include a checked month in YYYY-MM format');
  }
  if (!Array.isArray(reviews) || reviews.length > profile.reviewCount) {
    throw new RangeError('Google review records must not exceed the profile review count');
  }
  const ids = new Set();
  for (const review of reviews) {
    validateGoogleReviewRecord(review);
    if (ids.has(review.id)) throw new TypeError(`Duplicate Google review id "${review.id}"`);
    ids.add(review.id);
  }
  return true;
}

validateGoogleReviewData(googleReviewProfile, googleReviews);
