import { readFileSync } from 'node:fs';
import { site } from '../src/content.mjs';
import { CONTENT_SECURITY_POLICY } from '../src/layout.mjs';

const read = (p) => readFileSync(p, 'utf8');
const uniq = (arr) => [...new Set(arr)];
const origin = `https://${site.domain}`;
const problems = [];
const apacheConfig = read('dist/.htaccess');

const vercelConfig = JSON.parse(read('vercel.json'));
const distVercelConfig = JSON.parse(read('dist/vercel.json'));
JSON.parse(read('dist/site.webmanifest'));
console.log('json: ok');

const redirectSignature = (config) =>
  (config.redirects || [])
    .map(({ source, destination }) => `${source} -> ${destination}`)
    .sort()
    .join('\n');
const contentSecurityPolicy = (config) =>
  config.headers
    ?.flatMap((rule) => rule.headers || [])
    .find((header) => header.key === 'Content-Security-Policy')?.value;
if (redirectSignature(vercelConfig) !== redirectSignature(distVercelConfig)) {
  problems.push('root and generated Vercel redirect rules differ');
}
if (
  contentSecurityPolicy(vercelConfig) !== CONTENT_SECURITY_POLICY ||
  contentSecurityPolicy(distVercelConfig) !== CONTENT_SECURITY_POLICY
) {
  problems.push('root or generated Vercel CSP does not match the page bootstrap');
}
if (!apacheConfig.includes(`Header always set Content-Security-Policy "${CONTENT_SECURITY_POLICY}"`)) {
  problems.push('generated Apache CSP does not match the page bootstrap');
}
for (const [source, destination] of [
  ['/services', '/services.html'],
  ['/visa', '/visa-emirates-id.html'],
  ['/ar/visa', '/ar/visa-emirates-id.html'],
  ['/business', '/business-setup.html'],
  ['/deira', '/typing-centre-deira.html'],
]) {
  if (!vercelConfig.redirects?.some((rule) => rule.source === source && rule.destination === destination)) {
    problems.push(`Vercel clean-route redirect missing or incorrect: ${source}`);
  }
}

if (vercelConfig.functions?.['api/chat.js']?.maxDuration !== 30) {
  problems.push('vercel.json: AI chat function configuration is missing');
}
if (vercelConfig.functions?.['api/lead.js']?.maxDuration !== 10) {
  problems.push('vercel.json: opt-in lead backup function configuration is missing');
}

const pages = ['index.html', 'services.html', 'ar/index.html', 'ar/services.html'];
const canon = [];
const hreflang = [];
const dirs = [];

for (const p of pages) {
  const html = read(`dist/${p}`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) problems.push(`${p}: canonical missing`);
  else canon.push(canonical);
  hreflang.push(...[...html.matchAll(/hreflang="[^"]+" href="([^"]+)"/g)].map((m) => m[1]));
  if (!/<html lang="(en|ar)" dir="(ltr|rtl)">/.test(html)) dirs.push(p);
}

const homeHtml = read('dist/index.html');
const business = JSON.parse(
  homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || 'null',
);
if (
  Number(business?.geo?.latitude) !== 25.2783594 ||
  Number(business?.geo?.longitude) !== 55.3461074
) {
  problems.push('LocalBusiness geo-coordinates do not match the office location');
}
if (business?.aggregateRating) {
  problems.push('LocalBusiness contains an unverified aggregate rating');
}
if (business?.telephone !== site.phoneLandlineHref) {
  problems.push('LocalBusiness telephone does not match the confirmed landline');
}
for (const tag of [
  'property="og:title"',
  'property="og:description"',
  'property="og:image"',
  'property="og:image:alt"',
  'name="twitter:image"',
]) {
  if (!homeHtml.includes(tag)) problems.push(`homepage social metadata is missing ${tag}`);
}

const sitemap = read('dist/sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const missing = canon.filter((c) => !locs.includes(c));
if (missing.length) problems.push(`canonical missing from sitemap: ${missing.join(', ')}`);
if (locs.length !== 16) problems.push(`expected 16 sitemap URLs, found ${locs.length}`);
for (const url of [...canon, ...hreflang, ...locs]) {
  if (!url.startsWith(`${origin}/`)) problems.push(`URL outside configured domain: ${url}`);
}
const trailingSlash = locs.filter((url) => {
  const path = new URL(url).pathname;
  return path !== '/' && path.endsWith('/');
});
if (trailingSlash.length) problems.push(`unexpected trailing-slash sitemap URLs: ${trailingSlash.join(', ')}`);
if (dirs.length) problems.push(`invalid language or direction attributes: ${dirs.join(', ')}`);

console.log('canonicals:', canon.length, 'sitemap urls:', locs.length);
console.log('canonical missing from sitemap:', missing.length ? missing : 'none');
console.log('hreflang sample:', uniq(hreflang).slice(0, 4));
console.log('bad html attrs:', dirs.length ? dirs : 'none');
console.log('ar home canonical:', canon.find((c) => c.includes('/ar')));
console.log('unexpected trailing-slash URLs:', trailingSlash.length);
if (problems.length) {
  console.error('Deployment verification failed:\n- ' + problems.join('\n- '));
  process.exitCode = 1;
} else {
  console.log('deployment metadata is consistent with', origin);
}
