import { test, expect } from '@playwright/test';

test('editorial contact validates, preserves a failed enquiry and confirms a mocked delivery', async ({ page }, testInfo) => {
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
  let requests = 0;
  await page.route('https://api.web3forms.com/**', async route => {
    requests++;
    await route.fulfill({ status: requests === 1 ? 500 : 200, json: { success: requests > 1 } });
  });
  await page.goto('./#/contact');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('LET’S TALK');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Name', exact: true })).toBeFocused();
  await expect(page.getByRole('textbox', { name: 'Name', exact: true })).toHaveAttribute('aria-invalid', 'true');
  expect(requests).toBe(0);
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Demo Visitor');
  await page.getByRole('textbox', { name: 'Name', exact: true }).press('Tab');
  await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toBeFocused();
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('visitor@example.com');
  await page.getByRole('textbox', { name: 'Message', exact: true }).fill('A synthetic enquiry used only in an intercepted browser test.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('could not be sent');
  await expect(page.getByRole('textbox', { name: 'Name', exact: true })).toHaveValue('Demo Visitor');
  await page.getByRole('button', { name: 'Send message', exact: true }).press('Enter');
  await expect(page.getByRole('status')).toContainText('Your message has been sent');
  await expect(page.getByRole('textbox', { name: 'Message', exact: true })).toHaveValue('');
  expect(requests).toBe(2);
  await page.screenshot({ path: testInfo.outputPath('contact-form.jpg'), fullPage: true });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(runtimeErrors).toEqual([]);
});

test('featured Bill to Form card links to its case study and live demo', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
  await page.goto('./');
  const featured = page.locator('.landing-project-featured');
  await expect(featured.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', 'https://kostassitaras.github.io/bill-to-form/');
  const screenshot = featured.getByRole('img');
  await screenshot.scrollIntoViewIfNeeded();
  await expect.poll(() => screenshot.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  await featured.getByRole('link', { name: 'Open project: Bill to Form', exact: true }).press('Enter');
  await expect(page).toHaveURL(/projects\?project=3$/);
  await expect(page.locator('#project-3').getByRole('heading').first()).toBeInViewport();
  await expect(page.locator('#project-3').getByRole('link', { name: 'Live demo', exact: true })).toHaveAttribute('href', 'https://kostassitaras.github.io/bill-to-form/');
});
