import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

const openSidebar = async (page: Page, isMobile: boolean) => {
  if (isMobile) await page.locator('[data-drawer-toggle]').click();
  return page.locator('#docs-sidebar');
};

test('sidebar, pagination and breadcrumbs navigate', async ({ page, isMobile }) => {
  await page.goto('/docs');
  const sidebar = await openSidebar(page, isMobile);
  await sidebar.getByRole('link', { name: 'Getting started', exact: true }).click();
  await expect(page).toHaveURL('/docs/getting-started');
  await page.locator('a[rel="next"]').click();
  await expect(page).toHaveURL('/docs/ai-agents');
  await page.locator('a[rel="prev"]').click();
  await expect(page).toHaveURL('/docs/getting-started');
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Docs' }).click();
  await expect(page).toHaveURL('/docs');
});

test('migration guides are reachable from comparisons and the sidebar', async ({ page, isMobile }) => {
  await page.goto('/docs/compare');
  await page.locator('.prose').getByRole('link', { name: 'From Multer', exact: true }).click();
  await expect(page).toHaveURL('/docs/migrate/multer');
  await expect(page.locator('.code-frame-head', { hasText: 'before.ts' })).toBeVisible();

  const sidebar = await openSidebar(page, isMobile);
  await expect(sidebar.locator('a[aria-current="page"]')).toHaveText('From Multer');
  await sidebar.getByRole('link', { name: 'From formidable', exact: true }).click();
  await expect(page).toHaveURL('/docs/migrate/formidable');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('From formidable');
});

test('version switcher moves between v3 and v2', async ({ page, isMobile }) => {
  await page.goto('/docs/storage/s3');
  let sidebar = await openSidebar(page, isMobile);
  await sidebar.locator('summary', { hasText: 'Documentation version: v3.1.0' }).click();
  await sidebar.getByRole('link', { name: /v2\.2\.0/ }).click();
  await expect(page).toHaveURL('/docs/v2/storage');
  await expect(page.getByText('Legacy version')).toBeVisible();
  sidebar = await openSidebar(page, isMobile);
  await sidebar.locator('summary', { hasText: 'Documentation version: v2.2.0' }).click();
  await sidebar.getByRole('link', { name: /v3\.1\.0/ }).click();
  await expect(page).toHaveURL('/docs/storage/memory');
});

test('anchors land below the sticky bars', async ({ page, isMobile }) => {
  await page.goto('/docs/guides/file-management#remove-files-automatically');
  const bar = isMobile ? page.locator('[data-drawer-toggle]').locator('..') : page.locator('body > header');
  const barBox = (await bar.boundingBox())!;
  const heading = (await page.locator('#remove-files-automatically').boundingBox())!;
  expect(heading.y).toBeGreaterThanOrEqual(barBox.y + barBox.height);
});

test('mobile docs drawer traps focus and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto('/docs');
  const sidebar = await openSidebar(page, true);
  await expect(sidebar).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close docs menu' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(sidebar).toBeHidden();
  await expect(page.locator('[data-drawer-toggle]')).toBeFocused();
});

test('table of contents jumps to a heading', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/docs/guides/file-validation');
  const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link').nth(1);
  await link.click();
  await expect(link).toHaveAttribute('aria-current', 'true');
});

test('search finds v3 pages and opens a result', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Search documentation' }).click();
  const dialog = page.getByRole('dialog', { name: 'Search documentation' });
  await dialog.getByRole('searchbox').fill('maxTotalSize');
  const results = dialog.locator('#search-results a');
  await expect(results.first()).toBeVisible();
  for (const href of await results.evaluateAll((links) => links.map((l) => l.getAttribute('href')!))) {
    expect(href).toMatch(/^\/docs/);
    expect(href).not.toMatch(/\/docs\/v2|\.html/);
  }
  await page.keyboard.press('ArrowDown');
  await expect(results.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/docs/);
});

test('search stays within v2 on legacy pages', async ({ page }) => {
  await page.goto('/docs/v2');
  await page.keyboard.press('ControlOrMeta+k');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('searchbox').fill('storage');
  const results = dialog.locator('#search-results a');
  await expect(results.first()).toBeVisible();
  for (const href of await results.evaluateAll((links) => links.map((l) => l.getAttribute('href')!))) expect(href).toMatch(/^\/docs\/v2/);
});

test('search reports no results and restores focus', async ({ page }) => {
  await page.goto('/docs');
  const trigger = page.getByRole('button', { name: 'Search documentation' });
  await trigger.click();
  await page.getByRole('searchbox').fill('zzqxjv');
  await expect(page.locator('[data-search-status]')).toContainText('No results');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('agent prompts can be chosen and copied', async ({ page, clipboard }) => {
  await page.goto('/docs/ai-agents');
  const panel = page.locator('[data-agent-prompt]:visible');
  await expect(panel).toContainText('Add file uploads to this Express app');
  await page.getByLabel('What should the agent do?').selectOption('multer');
  await expect(panel).toHaveCount(1);
  await panel.getByRole('button', { name: 'Copy prompt' }).click();
  await expect.poll(() => clipboard()).toContain('from Multer to File Wizardry 3');
  await expect(panel.getByRole('link', { name: 'Read the guide' })).toHaveAttribute('href', '/docs/migrate/multer');

  await page.goto('/docs/migration-v3');
  await page.getByRole('link', { name: 'Copy the migration prompt' }).click();
  await expect(page.getByLabel('What should the agent do?')).toHaveValue('v2');
  await expect(panel).toContainText('req.fileValidationError');
});

test('docs pages copy as Markdown', async ({ page, clipboard }) => {
  await page.goto('/docs/storage/s3');
  await page.getByRole('button', { name: 'Copy as Markdown' }).click();
  await expect.poll(() => clipboard()).toMatch(/^# Amazon S3/);
  await page.goto('/docs/v2');
  await expect(page.getByRole('button', { name: 'Copy as Markdown' })).toHaveCount(0);
});
