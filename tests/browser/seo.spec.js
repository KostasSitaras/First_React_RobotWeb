import { test, expect } from '@playwright/test';

const canonical = 'https://kostassitaras.github.io/First_React_RobotWeb/';

test.describe('metadata without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('identity and search metadata are present in the initial HTML', async ({ page }) => {
    await page.goto('./');
    await expect(page).toHaveTitle('Konstantinos Sitaras | Junior Software Engineer');
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toContain('Κωνσταντίνος Σιτάρας');
    for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      await expect(page.locator(selector)).toHaveAttribute('content', description);
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    const profile = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(profile.mainEntity.name).toBe('Konstantinos Sitaras');
    expect(profile.mainEntity.alternateName).toBe('Κωνσταντίνος Σιτάρας');
    expect(profile.mainEntity.sameAs).toContain('https://github.com/KostasSitaras');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Κωνσταντίνος Σιτάρας');
  });
});

test('route metadata resets after a not-found page and keeps one canonical URL', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
  await page.goto('#/not-a-page');
  await expect(page).toHaveTitle('Page not found | Konstantinos Sitaras');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await page.getByRole('link', { name: 'Back home', exact: true }).click();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Κωνσταντίνος Σιτάρας/);
  await expect(page.getByText('Κωνσταντίνος Σιτάρας', { exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
  await page.getByRole('link', { name: 'Meet Konstantinos Sitaras — about me' }).click();
  await expect(page).toHaveTitle('About | Konstantinos Sitaras');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'About | Konstantinos Sitaras');
});
