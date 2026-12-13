import { test, expect } from '@playwright/test';

const routes = ['/', '/about', '/projects', '/contact'];
const runtimeErrors = new WeakMap();
const position = (page) => page.evaluate(() => window.scrollY);
const near = async (page, target) => {
  await expect.poll(async () => Math.abs(await position(page) - target), {
    message: `Scroll should settle at ${target}`,
  }).toBeLessThan(3);
  await page.waitForTimeout(250);
};
const moveTo = async (page, target) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), target);
  await near(page, target);
  await page.waitForTimeout(80);
};
const ranges = (page) => page.evaluate(() => {
  const header = document.querySelector('header').getBoundingClientRect().height;
  const max = document.documentElement.scrollHeight - innerHeight;
  const clamp = (value) => Math.max(0, Math.min(max, value));
  const result = [...document.querySelectorAll('.story-chapter, .landing > [tabindex="-1"]')].map((section) => {
    const rect = section.getBoundingClientRect();
    const top = clamp(scrollY + rect.top - header);
    return { top, bottom: Math.max(top, clamp(scrollY + rect.bottom - innerHeight)) };
  });
  result.push({ top: max, bottom: max });
  return result.filter((range, index) => !index || range.top > result[index - 1].top + 2);
});

test.beforeEach(async ({ page }) => {
  runtimeErrors.set(page, []);
  page.on('pageerror', (error) => runtimeErrors.get(page).push(error.message));
  await page.addInitScript(() => {
    sessionStorage.setItem('kcode-intro-seen', 'true');
    localStorage.setItem('kcode-analytics-consent', 'denied');
  });
});
test.afterEach(async ({ page }) => {
  expect(runtimeErrors.get(page)).toEqual([]);
});

async function open(page, route) {
  await page.goto(`#${route}`);
  await expect(page.locator(route === '/' ? '#home' : '.story-chapter').first()).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-scroll-controller', 'chapter');
  await expect(page.locator('html')).toHaveAttribute('data-scroll-route', route);
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(10, 250);
}

for (const route of routes) {
  test(`${route}: wheel advances and reverses through every chapter`, async ({ page }, testInfo) => {
    await open(page, route);
    await page.screenshot({ path: testInfo.outputPath('route.png') });
    const chapters = await ranges(page);
    for (let i = 0; i < chapters.length - 1; i++) {
      if (chapters[i + 1].top - chapters[i].bottom < 3) continue;
      await moveTo(page, chapters[i].bottom);
      await page.mouse.wheel(0, 80);
      await near(page, chapters[i + 1].top);
    }
    for (let i = chapters.length - 1; i > 0; i--) {
      if (chapters[i].top - chapters[i - 1].bottom < 3) continue;
      await moveTo(page, chapters[i].top);
      await page.mouse.wheel(0, -80);
      await near(page, chapters[i - 1].bottom);
    }
    await page.keyboard.press('End');
    await near(page, chapters.at(-1).bottom);
    await expect(page.locator('footer')).toBeInViewport();
    await page.keyboard.press('Home');
    await near(page, 0);
  });

  test(`${route}: real touch swipe progresses to the next chapter`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'Touch input is checked in the mobile project.');
    await open(page, route);
    const chapters = await ranges(page);
    await moveTo(page, chapters[0].bottom);
    const session = await page.context().newCDPSession(page);
    const startY = 510;
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 10, y: startY }] });
    for (let i = 1; i <= 8; i++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 10, y: startY - i * 12 }] });
      await page.waitForTimeout(40);
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await near(page, chapters[1].top);
    await session.detach();
  });
}

test('tall chapters remain freely readable and new input interrupts settling', async ({ page }) => {
  await page.setViewportSize({ width: 760, height: 430 });
  await open(page, '/about');
  const chapters = await ranges(page);
  const tall = chapters.find(({ top, bottom }) => bottom - top > 220);
  expect(tall).toBeTruthy();
  const readingPosition = tall.top + (tall.bottom - tall.top) / 2;
  await moveTo(page, readingPosition);
  await page.mouse.wheel(0, 60);
  await page.waitForTimeout(1000);
  await near(page, Math.round(readingPosition) + 60);
  await moveTo(page, 0);
  await page.mouse.wheel(0, 80);
  await page.waitForTimeout(200);
  await page.mouse.wheel(0, -80);
  await near(page, 0);
});

test('routes reset, project deep links, form focus, and reduced motion', async ({ page }) => {
  await open(page, '/contact');
  for (const route of routes) {
    await page.evaluate((value) => { location.hash = `#${value}`; }, route);
    await expect(page.locator('html')).toHaveAttribute('data-scroll-route', route);
    await expect(page.locator(route === '/' ? '#home' : '.story-chapter').first()).toBeVisible();
    await near(page, 0);
  }
  await page.goto('#/projects?project=2');
  await expect(page.locator('#project-2')).toBeVisible();
  await expect.poll(() => page.locator('#project-2').evaluate((element) =>
    Math.abs(element.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().height)
  )).toBeLessThan(3);
  await open(page, '/contact');
  await page.locator('#name').focus();
  await page.waitForTimeout(600);
  const before = await position(page);
  await page.mouse.wheel(0, 60);
  await page.waitForTimeout(1000);
  expect(Math.abs((await position(page)) - before)).toBeLessThanOrEqual(65);
  await open(page, '/about');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.mouse.wheel(0, 80);
  await page.waitForTimeout(1000);
  await near(page, 80);
});

test('home sections fill the viewport and links work with pointer and keyboard', async ({ page }, testInfo) => {
  await page.goto('./');
  await expect(page.locator('#home')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-scroll-controller', 'chapter');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole('heading', { level: 1, name: 'CODE WITH CHARACTER.' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('home.png') });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => innerWidth),
  );
  const sizes = await page.evaluate(() => {
    const available = innerHeight - document.querySelector('header').getBoundingClientRect().height;
    return ['home', 'work', 'about', 'contact'].map((id) =>
      document.getElementById(id).getBoundingClientRect().height - available,
    );
  });
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(-1);
  const links = page.locator('header a[href$="#work"]');
  const menu = page.getByRole('button', { name: 'Open navigation menu' });
  if (await menu.isVisible() && !(await links.first().isVisible())) await menu.click();
  const link = links.filter({ visible: true }).first();
  await link.focus();
  await link.press('Enter');
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('#work').getByRole('heading').first()).toBeInViewport();
  await expect.poll(() => page.locator('#work').evaluate((section) =>
    Math.abs(section.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom)
  )).toBeLessThan(3);
  await page.reload();
  await expect(page.locator('#work').getByRole('heading').first()).toBeInViewport();
  await page.screenshot({ path: testInfo.outputPath('work.png') });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const contactLinks = page.locator('header a[href$="#contact"]');
  if (await menu.isVisible() && !(await contactLinks.first().isVisible())) await menu.click();
  await contactLinks.filter({ visible: true }).first().click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact').getByRole('heading').first()).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('#work').getByRole('heading').first()).toBeInViewport();
});

test.describe('static portfolio', () => {
  test.use({ javaScriptEnabled: false });

  test('profile and key links are available without JavaScript', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { name: 'Konstantinos Sitaras' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'KCODE portfolio source code' })).toHaveAttribute(
      'href', 'https://github.com/KostasSitaras/First_React_RobotWeb',
    );
    const cv = await page.getByRole('link', { name: 'Download the CV' }).getAttribute('href');
    expect((await page.request.get(cv)).ok()).toBe(true);
  });
});

for (const route of ['/faq', '/privacy', '/terms', '/not-a-page']) {
  test(`${route}: ordinary scrolling without chapter snapping`, async ({ page }) => {
    await page.goto(`#${route}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).not.toHaveAttribute('data-scroll-controller');
    await page.mouse.move(10, 250);
    const max = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
    await page.mouse.wheel(0, 80);
    await page.waitForTimeout(800);
    await near(page, Math.min(max, 80));
  });
}
