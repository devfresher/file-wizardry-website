import { expect, test as base, type Page } from '@playwright/test';

/** Fails any test whose page logs an error or breaks the Content Security Policy. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.text().includes('404')) errors.push(message.text());
      });
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const useTheme = (page: Page, theme: 'dark' | 'light') => page.addInitScript((value) => localStorage.setItem('theme', value), theme);

export const representative = [
  '/',
  '/docs',
  '/docs/getting-started',
  '/docs/ai-agents',
  '/docs/api-reference',
  '/docs/migrate/multer',
  '/docs/v2/usage',
  '/examples',
  '/blog',
  '/blog/multer-vs-file-wizardry',
  '/changelog',
  '/community',
  '/missing-page',
];
