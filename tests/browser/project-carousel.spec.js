import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
});

test('project cards scroll both ways with buttons and keyboard, then open a case study', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./#/#work');
  const track = page.getByRole('region', { name: 'Selected projects', exact: true });
  const left = () => track.evaluate(el => el.scrollLeft);
  await expect(page.getByRole('button', { name: 'Previous project', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Next project', exact: true }).click();
  await expect.poll(left).toBeGreaterThan(30);
  await track.press('End');
  await expect(page.getByRole('button', { name: 'Next project', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Previous project', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Next project', exact: true })).toBeEnabled();
  await track.press('Home');
  await expect.poll(left).toBeLessThan(2);
  await track.press('ArrowRight');
  await expect.poll(left).toBeGreaterThan(30);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await track.press('End');
  await expect(page.getByRole('button', { name: 'Next project', exact: true })).toBeDisabled();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await track.press('Home');
  await page.screenshot({ path: testInfo.outputPath('project-cards.jpg') });
  const first = page.locator('.landing-project').first();
  const titleBox = await first.locator('h3').boundingBox();
  await page.mouse.click(titleBox.x + 20, titleBox.y + titleBox.height / 2);
  await expect(page).toHaveURL(/projects\?project=3$/);
  await expect(page.locator('#project-3').getByRole('heading').first()).toBeInViewport();
  expect(errors).toEqual([]);
});

test('horizontal touch swipe moves cards without leaving the work chapter', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Real touch is checked on mobile.');
  await page.goto('./#/#work');
  const track = page.locator('#project-carousel');
  await expect.poll(() => page.locator('#work').evaluate(el => Math.abs(el.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().height))).toBeLessThan(3);
  await page.waitForTimeout(300);
  const beforeY = await page.evaluate(() => scrollY);
  const box = await track.boundingBox();
  const session = await page.context().newCDPSession(page);
  const y = Math.min(box.y + 100, 600);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 320, y }] });
  for (let x = 300; x >= 60; x -= 30) {
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    await page.waitForTimeout(20);
  }
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBeGreaterThan(100);
  await page.waitForTimeout(800);
  expect(Math.abs(await page.evaluate(() => scrollY) - beforeY)).toBeLessThan(4);
});
