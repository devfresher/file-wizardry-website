import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, representative, test, useTheme } from './fixtures';

const scan = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join(' | ')}`);
};

for (const theme of ['dark', 'light'] as const) {
  test.describe(`${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      await useTheme(page, theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
    });

    for (const route of representative) {
      test(`${route} passes axe`, async ({ page }) => {
        await page.goto(route);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        expect(await scan(page)).toEqual([]);
      });
    }

    test('search dialog passes axe', async ({ page }) => {
      await page.goto('/docs');
      await page.getByRole('button', { name: 'Search documentation' }).click();
      await page.getByRole('searchbox').fill('storage');
      await expect(page.locator('#search-results a').first()).toBeVisible();
      expect(await scan(page)).toEqual([]);
    });

    test('open menus pass axe', async ({ page, isMobile }) => {
      await page.goto('/docs');
      if (isMobile) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        expect(await scan(page)).toEqual([]);
        await page.keyboard.press('Escape');
        await page.locator('[data-drawer-toggle]').click();
      }
      await page.locator('[data-version-switcher] summary').click();
      expect(await scan(page)).toEqual([]);
    });
  });
}
