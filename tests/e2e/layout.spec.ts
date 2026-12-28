import fs from 'node:fs';
import { expect, test } from './fixtures';

const routes = fs
  .readdirSync('dist', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.html'))
  .map((f) => `/${f.replace(/\.html$/, '')}`.replace(/^\/index$/, '/'));

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page, isMobile }) => {
    test.skip(isMobile);
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    const overflowing: string[] = [];
    for (const route of routes) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) overflowing.push(`${route} +${overflow}px`);
    }
    expect(overflowing).toEqual([]);
  });
}

test('docs layout adapts to the viewport', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/docs/getting-started');
  const sidebar = page.locator('#docs-sidebar');
  const toc = page.locator('[data-toc]');
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(sidebar).toBeHidden();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(sidebar).toBeVisible();
  await expect(toc).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(toc).toBeVisible();
});
