const MAX_BODY_BYTES = 4_096;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60_000;
const rateBuckets = new Map();

const setHeaders = (res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
};

const send = (res, status, payload) => res.status(status).json(payload);

const parseBody = (req) => {
  if (typeof req.body !== 'string') return req.body;
  try {
    return JSON.parse(req.body);
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
};

const normalizePhone = (phone) =>
  phone
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/\D/g, '')
    .replace(/^00/, '');

const validText = (value, maxLength, required = true) =>
  typeof value === 'string' &&
  value.length <= maxLength &&
  (!required || value.trim().length > 0) &&
  !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);

const requestKey = (req) => {
  const forwarded =
    req.headers['x-vercel-forwarded-for'] ||
    req.headers['x-real-ip'] ||
    req.headers['x-forwarded-for'] ||
    req.socket?.remoteAddress ||
    'unknown';
  return String(forwarded).split(',')[0].trim().slice(0, 80) || 'unknown';
};

const isRateLimited = (key) => {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now - bucket.start >= RATE_WINDOW_MS) {
    rateBuckets.set(key, { start: now, count: 1 });
    if (rateBuckets.size > 1_000) {
      for (const [candidate, value] of rateBuckets) {
        if (now - value.start >= RATE_WINDOW_MS) rateBuckets.delete(candidate);
      }
      while (rateBuckets.size > 1_000) rateBuckets.delete(rateBuckets.keys().next().value);
    }
    return false;
  }

  if (bucket.count >= RATE_LIMIT) return true;
  bucket.count += 1;
  return false;
};

export default async function handler(req, res) {
  setHeaders(res);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'method_not_allowed' });
  }

  if (!String(req.headers['content-type'] || '').toLowerCase().includes('application/json')) {
    return send(res, 415, { error: 'unsupported_media_type' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_BODY_BYTES) return send(res, 413, { error: 'request_too_large' });

  let body;
  try {
    body = parseBody(req);
  } catch (error) {
    console.error('Unable to parse AI lead request body.');
    return send(res, 400, { error: 'invalid_request' });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return send(res, 400, { error: 'invalid_request' });
  }

  const { consent, name, phone, inquiry, notes = '' } = body;
  if (
    consent !== true ||
    !validText(name, 80) ||
    !validText(phone, 24) ||
    !/^(?:05\d{8}|9715\d{8})$/.test(normalizePhone(phone)) ||
    !validText(inquiry, 2_000) ||
    !validText(notes, 180, false)
  ) {
    return send(res, 400, { error: 'invalid_request' });
  }

  if (Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
    return send(res, 413, { error: 'request_too_large' });
  }

  if (isRateLimited(requestKey(req))) {
    res.setHeader('Retry-After', '600');
    return send(res, 429, { error: 'rate_limited' });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) return send(res, 503, { error: 'lead_backup_unavailable' });

  let endpoint;
  try {
    endpoint = new URL(webhookUrl);
  } catch {
    console.error('LEAD_WEBHOOK_URL is not a valid URL.');
    return send(res, 503, { error: 'lead_backup_unavailable' });
  }

  if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) {
    console.error('LEAD_WEBHOOK_URL must be an HTTPS URL without embedded credentials.');
    return send(res, 503, { error: 'lead_backup_unavailable' });
  }

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'qaaf-website-ai',
        consent: true,
        name: name.trim(),
        phone: phone.trim(),
        inquiry: inquiry.trim(),
        notes: notes.trim(),
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(6_000),
    });

    if (!upstream.ok) {
      console.error(`Lead webhook returned HTTP ${upstream.status}.`);
      return send(res, 502, { error: 'lead_backup_failed' });
    }
  } catch {
    console.error('Lead webhook request failed before a response was received.');
    return send(res, 502, { error: 'lead_backup_failed' });
  }

  return send(res, 202, { accepted: true });
}
