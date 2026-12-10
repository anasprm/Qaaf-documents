import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import handler from '../api/chat.js';

const originalKey = process.env.GEMINI_API_KEY;
const originalFetch = globalThis.fetch;
let requestNumber = 0;

afterEach(() => {
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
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
        ...(ip ? { 'x-forwarded-for': ip } : { 'x-forwarded-for': `test-${++requestNumber}` }),
        ...headers,
      },
    },
    response,
  );
  return response;
};

test('rejects non-POST requests without calling Gemini', async () => {
  globalThis.fetch = assert.fail;
  const response = await callHandler({ method: 'GET' });
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, 'POST');
});

test('rejects malformed or oversized conversation payloads', async () => {
  globalThis.fetch = assert.fail;
  const malformed = await callHandler({ body: { language: 'fr', messages: [] } });
  assert.equal(malformed.statusCode, 400);

  const oversized = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'x'.repeat(2_001) }] },
  });
  assert.equal(oversized.statusCode, 400);

  const largeHistory = Array.from({ length: 19 }, (_, index) => ({
    role: index % 2 === 0 ? 'user' : 'assistant',
    content: 'ع'.repeat(1_500),
  }));
  const tooLarge = await callHandler({ body: { language: 'ar', messages: largeHistory } });
  assert.equal(tooLarge.statusCode, 413);
});

test('returns a clear unavailable error when no server key is configured', async () => {
  delete process.env.GEMINI_API_KEY;
  globalThis.fetch = assert.fail;
  const response = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'Visa renewal documents?' }] },
  });
  assert.equal(response.statusCode, 503);
  assert.deepEqual(response.payload, { error: 'assistant_unavailable' });
});

test('does not expose provider errors to the visitor', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({ ok: false, status: 429 });
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    const response = await callHandler({
      body: { language: 'en', messages: [{ role: 'user', content: 'How do I renew a visa?' }] },
    });
    assert.equal(response.statusCode, 502);
    assert.deepEqual(response.payload, { error: 'upstream_unavailable' });
  } finally {
    console.error = originalConsoleError;
  }
});

test('sends validated history to Gemini and enforces the localized closing question', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  let requestUrl;
  let requestOptions;
  globalThis.fetch = async (url, options) => {
    requestUrl = url;
    requestOptions = options;
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'Bring the passport and current visa.' }] } }],
      }),
    };
  };

  const response = await callHandler({
    body: {
      language: 'ar',
      messages: [
        { role: 'user', content: 'ما المطلوب لتجديد الإقامة؟' },
        { role: 'assistant', content: 'أرسل صورة الجواز والتأشيرة الحالية.' },
        { role: 'user', content: 'هل أحتاج إلى الهوية أيضاً؟' },
      ],
    },
  });

  assert.equal(response.statusCode, 200);
  assert.match(response.payload.reply, /هل ترغب في أن تتولى قاف لتخليص المعاملات هذا الطلب نيابةً عنك؟$/);
  assert.ok(response.payload.reply.split(/\s+/).length <= 120);
  assert.equal(requestUrl, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent');
  assert.equal(requestOptions.headers['x-goog-api-key'], 'test-secret');
  assert.equal(requestUrl.includes('test-secret'), false);

  const sentBody = JSON.parse(requestOptions.body);
  assert.match(sentBody.systemInstruction.parts[0].text, /Arabic/);
  assert.deepEqual(
    sentBody.contents.map(({ role }) => role),
    ['user', 'model', 'user'],
  );
  assert.equal(sentBody.generationConfig.maxOutputTokens, 512);
  assert.equal('temperature' in sentBody.generationConfig, false);
  assert.equal('thinkingConfig' in sentBody.generationConfig, false);
  assert.equal(response.payload.reply.includes('test-secret'), false);
});

test('caps long answers without flattening document bullets', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      candidates: [
        {
          content: {
            parts: [{ text: Array.from({ length: 180 }, (_, index) => `- Document ${index + 1}`).join('\n') }],
          },
        },
      ],
    }),
  });

  const response = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'What documents do I need?' }] },
  });
  assert.ok(response.payload.reply.split(/\s+/).length < 120);
  assert.match(response.payload.reply, /\n- Document 2/);
  assert.ok(response.payload.reply.endsWith('Would you like Qaaf Documents to handle this application for you?'));
});

test('limits repeated requests from the same forwarded IP', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({ candidates: [{ content: { parts: [{ text: 'General guidance.' }] } }] }),
  });

  const options = {
    ip: `rate-limit-${Date.now()}`,
    body: { language: 'en', messages: [{ role: 'user', content: 'How do I renew a visa?' }] },
  };
  for (let count = 0; count < 20; count += 1) {
    const response = await callHandler(options);
    assert.equal(response.statusCode, 200);
  }
  const limited = await callHandler(options);
  assert.equal(limited.statusCode, 429);
  assert.equal(limited.headers['Retry-After'], '60');
});
