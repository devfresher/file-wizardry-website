import { announcement, site } from '../../src/config/site';
import { expect, test } from './fixtures';

test('theme defaults to dark and remembers light', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.goto('/docs');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('main navigation reaches each section', async ({ page, isMobile }) => {
  await page.goto('/');
  for (const [name, path] of [
    ['Documentation', '/docs'],
    ['Examples', '/examples'],
    ['Blog', '/blog'],
    ['Changelog', '/changelog'],
    ['Community', '/community'],
    ['Home', '/'],
  ]) {
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
    const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile' : 'Main' });
    await nav.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(path);
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'page');
    if (isMobile) await page.keyboard.press('Escape');
  }
});

test('homepage calls to action and links lead to the right places', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('.hero');
  await expect(hero.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute('href', site.github);
  const footer = page.locator('body > footer');
  await expect(footer.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', site.github);
  await expect(footer.getByRole('link', { name: 'npm', exact: true })).toHaveAttribute('href', site.npm);
  await expect(footer.getByRole('link', { name: site.author, exact: true })).toHaveAttribute('href', site.authorUrl);

  await hero.getByRole('link', { name: 'Get Started' }).click();
  await expect(page).toHaveURL('/docs/getting-started');
  await expect(page.getByRole('link', { name: 'Report it on GitHub' })).toHaveAttribute('href', new RegExp(`^${site.github}/issues/new\\?`));

  await page.goto('/');
  await page.getByRole('complementary', { name: 'Announcement' }).getByRole('link').click();
  await expect(page).toHaveURL(announcement.href);
  await expect(page.locator(`[id="${announcement.href.split('#')[1]}"]`)).toBeInViewport();

  await footer.getByRole('link', { name: 'Comparisons' }).click();
  await expect(page).toHaveURL('/docs/compare');
});

test('mobile menu closes with Escape and restores focus', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('skip link moves to the main content', async ({ page, isMobile, browserName }) => {
  test.skip(isMobile);
  await page.goto('/');
  // WebKit on macOS only tabs to links with Option held.
  await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/#main');
});

test('copy buttons copy and announce', async ({ page, clipboard }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy install command' }).first().click();
  await expect(page.getByRole('status').filter({ hasText: 'Copied to clipboard' })).toHaveCount(1);
  expect(await clipboard()).toBe('npm install express-file-wizardry');

  await page.goto('/docs/getting-started');
  const frame = page.locator('.code-frame').first();
  await expect(frame.locator('.code-frame-head')).toContainText('Terminal');
  const colours = await frame.locator('pre code span[style]').evaluateAll((spans) => [...new Set(spans.map((s) => getComputedStyle(s).color))]);
  expect(colours.length).toBeGreaterThan(1);
  await frame.getByRole('button', { name: 'Copy code' }).click();
  const code = await frame.locator('pre code').textContent();
  await expect.poll(() => clipboard()).toBe(code);
});

test('homepage demo switches storage and scenarios', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('[data-demo]');
  await demo.getByRole('tab', { name: 'S3' }).click();
  await expect(demo.locator('[data-output]')).toContainText('my-uploads');
  await page.keyboard.press('ArrowRight');
  await expect(demo.getByRole('tab', { name: 'Cloudinary' })).toHaveAttribute('aria-selected', 'true');
  await demo.getByRole('button', { name: 'Too large' }).click();
  await expect(demo.locator('[data-status]')).toHaveText('413 FILE_TOO_LARGE');
});

test('code tabs follow the tabs pattern', async ({ page }) => {
  await page.goto('/');
  const tabs = page.locator('[data-tabs]').first();
  await tabs.getByRole('tab').first().focus();
  await page.keyboard.press('End');
  await expect(tabs.getByRole('tab').last()).toBeFocused();
  await expect(tabs.getByRole('tabpanel')).toHaveCount(1);
  await expect(tabs.getByRole('tabpanel')).toContainText('UploadError');
});

test('blog filters by category', async ({ page }) => {
  await page.goto('/blog');
  const posts = page.locator('[data-category]:visible');
  const total = await posts.count();
  await page.getByRole('button', { name: 'Product updates' }).click();
  await expect(posts).toHaveCount(1);
  await page.getByRole('button', { name: 'All' }).click();
  await expect(posts).toHaveCount(total);
  await posts.first().getByRole('link').click();
  await expect(page).toHaveURL(/\/blog\/.+/);

  const article = page.locator('article');
  await expect(article.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(article.locator('time').first()).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}/);
  await expect(article.locator('.prose .code-frame').first()).toBeVisible();
  const related = article.locator('section', { has: page.getByRole('heading', { name: 'Related documentation' }) });
  await related.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/docs/);
  await page.goBack();
  await page.getByRole('link', { name: 'All articles' }).click();
  await expect(page).toHaveURL('/blog');
});

test('unknown pages return 404', async ({ page }) => {
  const response = await page.goto('/does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page is not here.');
});

test('content is readable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  await page.goto('/docs/getting-started');
  await expect(page.getByRole('navigation', { name: 'Documentation' })).toBeVisible();
  await page.goto('/blog');
  await expect(page.locator('[data-category]').first()).toBeVisible();
  await context.close();
});
