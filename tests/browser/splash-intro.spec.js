import { test, expect } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
});

test('intro reveals the page once per tab and does not repeat on reload or navigation', async ({ page, context }, testInfo) => {
  // Hold the intro's timer while capturing its real CSS animation.
  await page.clock.install({ time: new Date('2026-12-13T10:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-13T10:00:01Z'));
  await page.goto('./');
  const splash = page.getByRole('status', { name: 'Loading KCODE.' });
  await expect(splash).toBeVisible();
  expect(await page.locator('#main-content').evaluate((main) => Boolean(main.closest('[inert]')))).toBe(true);
  await expect(page.locator('.splash-intro__dot')).toHaveCSS('opacity', '1');
  await page.screenshot({ path: testInfo.outputPath('intro.png') });
  await page.clock.resume();
  await expect(splash).toHaveCount(0, { timeout: 7000 });
  expect(await page.locator('#main-content').evaluate((main) => Boolean(main.closest('[inert]')))).toBe(false);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.reload();
  await expect(splash).toHaveCount(0);
  await page.getByRole('link', { name: 'Meet Konstantinos Sitaras — about me' }).click();
  await expect(page).toHaveURL(/#\/about$/);
  await expect(splash).toHaveCount(0);
  const freshTab = await context.newPage();
  await freshTab.goto('./');
  await expect(freshTab.getByRole('status', { name: 'Loading KCODE.' })).toBeVisible();
  await freshTab.close();
});

test('reduced motion removes the intro without an animation delay', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.getByRole('status', { name: 'Loading KCODE.' })).toHaveCount(0, { timeout: 1000 });
  await expect(page.getByRole('heading', { level: 1, name: 'CODE WITH CHARACTER.' })).toBeVisible();
});

test('unavailable session storage does not trap visitors behind the intro', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() { throw new Error('Storage unavailable'); },
    });
  });
  await page.goto('./');
  await expect(page.getByRole('status', { name: 'Loading KCODE.' })).toHaveCount(0, { timeout: 7000 });
  await expect(page.getByRole('link', { name: 'Meet Konstantinos Sitaras — about me' })).toBeVisible();
  expect(errors).toEqual([]);
});
