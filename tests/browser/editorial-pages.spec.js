import { test, expect } from '@playwright/test';

test('editorial pages stay readable at narrow widths and the project index works with a keyboard', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/about', '/projects']) {
    await page.goto(`./#${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
      expect(heading.x + heading.width).toBeLessThanOrEqual(width);
    }
  }
  await page.setViewportSize(testInfo.project.use.viewport);
  await page.goto('./#/about');
  await page.getByRole('link', { name: 'Explore the work', exact: true }).press('Enter');
  await expect(page).toHaveURL(/#\/projects$/);
  await page.getByRole('navigation', { name: 'Jump to a project' }).getByRole('link', { name: '03 Bill to Form — Ascension Group', exact: true }).press('Enter');
  await expect(page).toHaveURL(/projects\?project=3$/);
  await expect(page.locator('#project-3').getByRole('heading').first()).toBeInViewport();
  await expect(page.locator('#project-3').getByRole('link', { name: 'Live demo', exact: true })).toHaveAttribute('href', 'https://kostassitaras.github.io/bill-to-form/');
  await page.screenshot({ path: testInfo.outputPath('editorial-project.jpg') });
  expect(errors).toEqual([]);
});
