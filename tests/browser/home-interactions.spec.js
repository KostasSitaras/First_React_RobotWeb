import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
});

test('homepage card and project previews navigate with keyboard and pointer', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Meet Konstantinos Sitaras — about me' }).press('Enter');
  await expect(page).toHaveURL(/#\/about$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The path was not perfectly linear.');
  for (const [title, number] of [['KCODE. Portfolio', 1], ['Property Management', 2]]) {
    await page.getByRole('link', { name: 'KCODE home', exact: true }).click();
    await page.getByRole('link', { name: `Open project: ${title}`, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`projects\\?project=${number}$`));
    await expect(page.locator(`#project-${number}`).getByRole('heading').first()).toBeInViewport();
  }
});

test('copy email writes the address to the clipboard and confirms success', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Email copied. Ready to paste.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('kostassitaras1@gmail.com');
});

test('blocked clipboard keeps the email link available and reports the failure', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('Clipboard blocked')) },
      configurable: true,
    });
  });
  await page.goto('./');
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Could not copy. You can use the email link instead.');
  await expect(page.getByRole('link', { name: 'Email me kostassitaras1@gmail.com' })).toHaveAttribute('href', 'mailto:kostassitaras1@gmail.com');
});
