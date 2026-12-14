import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const captures = resolve(root, 'public/captures');
const site = 'https://qaafdocuments.vercel.app';
const routes = [
  ['/', 'Homepage · English'],
  ['/services.html', 'Services · English'],
  ['/visa-emirates-id.html', 'Visa & Emirates ID · English'],
  ['/business-setup.html', 'Business setup · English'],
  ['/attestation.html', 'Attestation · English'],
  ['/typing-centre-deira.html', 'Deira typing centre · English'],
  ['/about.html', 'About Qaaf · English'],
  ['/contact.html', 'Contact · English'],
  ['/ar/', 'الرئيسية · العربية'],
  ['/ar/services.html', 'الخدمات · العربية'],
  ['/ar/visa-emirates-id.html', 'التأشيرات والهوية · العربية'],
  ['/ar/business-setup.html', 'تأسيس الأعمال · العربية'],
  ['/ar/attestation.html', 'التصديقات · العربية'],
  ['/ar/typing-centre-deira.html', 'مركز ديرة · العربية'],
  ['/ar/about.html', 'عن قاف · العربية'],
  ['/ar/contact.html', 'التواصل · العربية'],
  ['/404.html', 'Not found · English'],
  ['/ar/404.html', 'غير موجود · العربية'],
];

const cues = [];
const routeResults = [];
let startedAt;
const now = () => (Date.now() - startedAt) / 1000;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const capture = async (page, label, action) => {
  const start = now();
  await action();
  cues.push({ start, end: now(), label });
};

await mkdir(captures, { recursive: true });
const browser = await chromium.launch({
  executablePath: '/snap/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
});

const desktopContext = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  recordVideo: { dir: captures, size: { width: 1920, height: 1080 } },
});
const page = await desktopContext.newPage();
page.setDefaultTimeout(9000);
page.on('pageerror', (error) => console.error(`PAGE ERROR: ${error.message}`));
page.on('requestfailed', (request) => {
  if (!request.url().includes('google-analytics') && !request.url().includes('gtag')) {
    console.error(`REQUEST FAILED: ${request.url()} (${request.failure()?.errorText})`);
  }
});

startedAt = Date.now();
await page.setContent(`
  <main style="box-sizing:border-box;width:100vw;height:100vh;display:grid;place-content:center;
    text-align:center;background:#101d2d;color:#fff;font-family:Arial,sans-serif">
    <div style="font-size:76px;font-weight:700;letter-spacing:3px">QAAF</div>
    <div style="margin-top:20px;font-size:30px">Documents Clearing Services</div>
    <div style="margin-top:16px;font-size:22px;color:#d4dce4">Website showcase · qaafdocuments.vercel.app</div>
    <div style="width:92px;height:5px;margin:34px auto 0;background:#c8102e"></div>
  </main>
`);
await capture(page, 'Qaaf · Documents Clearing Services', () => pause(2600));
const recordRoute = async (route, label) => {
  const response = await page.goto(`${site}${route}`, {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });
  await page.waitForTimeout(650);
  routeResults.push({
    route,
    status: response?.status() ?? null,
    title: await page.title(),
  });
  return label;
};
await recordRoute('/', 'Homepage · English');
await capture(page, 'Qaaf · Website overview', () => pause(3600));

await capture(page, 'Find a service', async () => {
  await page.locator('#service-search').scrollIntoViewIfNeeded();
  await page.locator('#service-search').fill('visa');
  await pause(900);
  await page.mouse.move(770, 600, { steps: 12 });
  await pause(2500);
});
await capture(page, 'Language switch · Arabic RTL', async () => {
  await page.locator('.lang-switch').click();
  await page.waitForURL((url) => url.pathname === '/ar' || url.pathname === '/ar/', {
    timeout: 10000,
  });
  await pause(2600);
});
await recordRoute('/services.html', 'Services · English');
await capture(page, 'Services · Interactive document checklist', async () => {
  await page.locator('#checklist-service').scrollIntoViewIfNeeded();
  await page.locator('#checklist-service').selectOption({ index: 1 });
  const firstItem = page.locator('#checklist-form input[name="doc"]').first();
  await firstItem.waitFor({ state: 'visible' });
  await firstItem.check({ force: true });
  if (!(await firstItem.isChecked())) throw new Error('Checklist selection did not update.');
  await page.locator('[data-checklist-copy]').click();
  await page.mouse.move(1040, 705, { steps: 14 });
  await pause(2800);
});

for (const [route, label] of routes.slice(2)) {
  await recordRoute(route, label);
  await capture(page, label, async () => {
    await page.mouse.move(1230, 220, { steps: 8 });
    await pause(3000);
  });
}

await recordRoute('/contact.html', 'Contact · English');
await capture(page, 'Contact options · Form validation', async () => {
  await page.locator('#quote-form').scrollIntoViewIfNeeded();
  await page.locator('#quote-form button[type="submit"]').click();
  await pause(2800);
});

await recordRoute('/', 'Homepage · English');
let aiOutcome = 'No response observed.';
await capture(page, 'Qaaf AI · Live answer', async () => {
  await page.locator('.assistant-launcher').click();
  await page.locator('#assistant-question').fill(
    'What documents are commonly needed for an Emirates ID renewal?',
  );
  await page.locator('.assistant-send').click();
  await page.locator('.assistant-log').waitFor({ state: 'visible' });
  await pause(11000);
  aiOutcome = (await page.locator('.assistant-log').innerText()).trim();
});
if (!aiOutcome || aiOutcome.length < 20) {
  const cue = cues.at(-1);
  if (cue) cue.label = 'Qaaf AI · Response unavailable';
}

const desktopVideo = await page.video();
await desktopContext.close();
const desktopPath = await desktopVideo.path();
const desktopDestination = resolve(captures, 'desktop-showcase.webm');
await (await import('node:fs/promises')).copyFile(desktopPath, desktopDestination);

const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  recordVideo: { dir: captures, size: { width: 390, height: 844 } },
});
const mobilePage = await mobileContext.newPage();
await mobilePage.goto(`${site}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
await mobilePage.waitForTimeout(1000);
await mobilePage.locator('.nav-toggle').click();
await mobilePage.waitForTimeout(3500);
const mobileVideo = await mobilePage.video();
await mobileContext.close();
const mobilePath = await mobileVideo.path();
const mobileDestination = resolve(captures, 'mobile-navigation.webm');
await (await import('node:fs/promises')).copyFile(mobilePath, mobileDestination);
await browser.close();

await writeFile(
  resolve(root, 'capture-cues.json'),
  JSON.stringify(
    {
      website: site,
      desktopVideo: 'captures/desktop-showcase.webm',
      mobileVideo: 'captures/mobile-navigation.webm',
      durationSeconds: now(),
      cues,
      routes: routes.map(([route, label]) => ({
        route,
        label,
        result: routeResults.find((result) => result.route === route) ?? null,
      })),
      aiOutcome,
      interactions: [
        'Service search filtered by a safe query.',
        'Checklist service and document selection; copy action, no WhatsApp handoff.',
        'Contact form blank-submit validation; no enquiry submitted.',
        'Live AI assistant response requested with a generic, non-personal question.',
        'Mobile menu opened; no external navigation or message sent.',
      ],
    },
    null,
    2,
  ),
);
console.log(`Captured ${cues.length} desktop scenes (${now().toFixed(1)} seconds).`);
console.log(`AI visible response: ${aiOutcome ? 'yes' : 'no'}`);
console.log(`Desktop: ${desktopDestination}`);
console.log(`Mobile: ${mobileDestination}`);
