// Crawl dist HTML: local refs resolve, every page returns 200 from the local server.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { get } from 'node:http';

const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (full.endsWith('.html')) files.push(full);
  }
})('dist');

let bad = 0;
const redirects = JSON.parse(readFileSync('dist/vercel.json', 'utf8')).redirects || [];
const request = (path) =>
  new Promise((done, fail) => {
    get(
      { host: '127.0.0.1', port: 4173, path, headers: { connection: 'close' } },
      (response) => {
        response.resume();
        done({ status: response.statusCode, location: response.headers.location });
      },
    ).on('error', fail);
  });

for (const file of files) {
  const rel = file.slice(5).replace(/\\/g, '/');
  const src = readFileSync(file, 'utf8');
  const refs = [...src.matchAll(/(?:href|src)="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((u) => !/^(https?:|mailto:|tel:|#|data:)/.test(u));

  for (const ref of refs) {
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    const base = clean.startsWith('/')
      ? resolve('dist', clean === '/' ? 'index.html' : clean.slice(1))
      : resolve(dirname(file), clean);
    if (!existsSync(base) && !existsSync(`${base}.html`) && !existsSync(join(base, 'index.html'))) {
      console.log('MISSING', rel, '->', ref);
      bad += 1;
    }
  }

  const response = await request(`/${rel}`);
  const expectedRedirect = redirects.find((redirect) => redirect.source === `/${rel}`);
  if (
    expectedRedirect &&
    (response.status !== 308 || response.location !== expectedRedirect.destination)
  ) {
    console.log('REDIRECT', `/${rel}`, 'expected', expectedRedirect.destination, 'received', response);
    bad += 1;
  } else if (!expectedRedirect && response.status !== 200) {
    console.log('HTTP', response.status, rel);
    bad += 1;
  }
}

for (const redirect of redirects) {
  const response = await request(redirect.source);
  if (response.status !== 308 || response.location !== redirect.destination) {
    console.log('REDIRECT', redirect.source, 'expected', redirect.destination, 'received', response);
    bad += 1;
  }
}

console.log(
  bad
    ? `problems: ${bad}`
    : `all local refs, pages and redirects OK (${files.length} pages, ${redirects.length} redirects)`,
);
