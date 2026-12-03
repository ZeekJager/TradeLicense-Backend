// Regenerates the README screenshots in docs/screenshots.
// Usage: start the backend and `npm run dev`, then `npm run screenshots`.
// BASE_URL defaults to http://localhost:5173. For populated review/approval screens,
// submit at least one application first (see README "Try the full workflow").
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
const OUT = fileURLToPath(new URL('../../docs/screenshots/', import.meta.url));
const PASSWORD = 'password';

const freeze = `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}
.toast-stack{display:none!important}`;

async function login(email) {
  const response = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: PASSWORD })
  });
  if (!response.ok) throw new Error(`Login failed for ${email}: ${response.status}`);
  return response.json();
}

async function shoot(browser, { name, path, auth, width = 1440, height = 900, fullPage = false, before }) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  if (auth) {
    await context.addInitScript(({ token, user }) => {
      localStorage.setItem('tlw.token', token);
      localStorage.setItem('tlw.user', JSON.stringify(user));
    }, auth);
  }
  const page = await context.newPage();
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: freeze });
  if (before) await before(page);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}${name}.png`, fullPage });
  await context.close();
  console.log(`  ✓ ${name}.png`);
}

await mkdir(OUT, { recursive: true });
const [customer, reviewer, approver, admin] = await Promise.all(
  ['customer', 'reviewer', 'approver', 'admin'].map((role) => login(`${role}@tradelicense.test`))
);

const licenses = await fetch(`${BASE}/api/trade-licenses/mine`, {
  headers: { Authorization: `Bearer ${customer.token}` }
}).then((r) => (r.ok ? r.json() : []));
const licenseId = licenses[0]?.licenseId;

const browser = await chromium.launch();
console.log(`Capturing from ${BASE} → docs/screenshots`);

await shoot(browser, { name: 'banner', path: '/', width: 1280, height: 640 });
await shoot(browser, { name: 'landing', path: '/', fullPage: true });
await shoot(browser, { name: 'login', path: '/login' });
await shoot(browser, { name: 'customer-dashboard', path: '/customer', auth: customer });
await shoot(browser, { name: 'application-wizard', path: '/customer/apply', auth: customer });
await shoot(browser, {
  name: 'reviewer',
  path: '/reviewer',
  auth: reviewer,
  before: async (page) => {
    const first = page.locator('button.record').first();
    if (await first.count()) await first.click();
  }
});
await shoot(browser, { name: 'approver', path: '/approver', auth: approver });
await shoot(browser, { name: 'admin', path: '/admin', auth: admin });
await shoot(browser, { name: 'verify', path: licenseId ? `/verify?id=${licenseId}` : '/verify' });
await shoot(browser, { name: 'mobile', path: '/', width: 390, height: 844 });

await browser.close();
