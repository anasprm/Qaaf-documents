import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import handler from '../api/lead.js';

const originalWebhook = process.env.LEAD_WEBHOOK_URL;
const originalFetch = globalThis.fetch;
let requestNumber = 0;

afterEach(() => {
  if (originalWebhook === undefined) delete process.env.LEAD_WEBHOOK_URL;
  else process.env.LEAD_WEBHOOK_URL = originalWebhook;
  globalThis.fetch = originalFetch;
});

const callHandler = async ({ method = 'POST', body, headers = {}, ip } = {}) => {
  const response = {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    },
  };

  await handler(
    {
      method,
      body,
      headers: {
        'content-type': 'application/json',
        ...(ip ? { 'x-forwarded-for': ip } : { 'x-forwarded-for': `lead-test-${++requestNumber}` }),
        ...headers,
      },
    },
    response,
  );
  return response;
};

const validLead = {
  consent: true,
  name: 'Test Visitor',
  phone: '050 123 4567',
  inquiry: 'Family visa documents',
  notes: 'Call after 5 PM',
};

test('requires POST and explicit consent before forwarding any lead', async () => {
  globalThis.fetch = assert.fail;

  const method = await callHandler({ method: 'GET' });
  assert.equal(method.statusCode, 405);
  assert.equal(method.headers.Allow, 'POST');

  const noConsent = await callHandler({ body: { ...validLead, consent: false } });
  assert.equal(noConsent.statusCode, 400);
  assert.deepEqual(noConsent.payload, { error: 'invalid_request' });
});

test('rejects invalid client details without calling the webhook', async () => {
  process.env.LEAD_WEBHOOK_URL = 'https://hooks.example.test/lead';
  globalThis.fetch = assert.fail;

  const response = await callHandler({
    body: { ...validLead, phone: '12345' },
  });
  assert.equal(response.statusCode, 400);
});

test('forwards only validated, consented lead details to the server-side webhook', async () => {
  process.env.LEAD_WEBHOOK_URL = 'https://hooks.example.test/lead';
  let requestUrl;
  let requestOptions;
  globalThis.fetch = async (url, options) => {
    requestUrl = url;
    requestOptions = options;
    return { ok: true, status: 204 };
  };

  const response = await callHandler({ body: validLead });
  assert.equal(response.statusCode, 202);
  assert.deepEqual(response.payload, { accepted: true });
  assert.equal(requestUrl.href, 'https://hooks.example.test/lead');
  assert.equal(requestOptions.method, 'POST');
  assert.equal(requestOptions.redirect, 'error');
  assert.deepEqual(JSON.parse(requestOptions.body), {
    source: 'qaaf-website-ai',
    consent: true,
    name: 'Test Visitor',
    phone: '050 123 4567',
    inquiry: 'Family visa documents',
    notes: 'Call after 5 PM',
  });
});

test('reports an unavailable backup when no webhook is configured', async () => {
  delete process.env.LEAD_WEBHOOK_URL;
  globalThis.fetch = assert.fail;

  const response = await callHandler({ body: validLead });
  assert.equal(response.statusCode, 503);
  assert.deepEqual(response.payload, { error: 'lead_backup_unavailable' });
});

test('limits repeated lead forwarding requests per client IP', async () => {
  process.env.LEAD_WEBHOOK_URL = 'https://hooks.example.test/lead';
  globalThis.fetch = async () => ({ ok: true, status: 204 });
  const options = { body: validLead, ip: `lead-rate-limit-${Date.now()}` };

  for (let count = 0; count < 5; count += 1) {
    const response = await callHandler(options);
    assert.equal(response.statusCode, 202);
  }

  const limited = await callHandler(options);
  assert.equal(limited.statusCode, 429);
  assert.equal(limited.headers['Retry-After'], '600');
});
