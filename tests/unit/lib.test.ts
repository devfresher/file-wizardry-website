import { describe, expect, it, vi } from 'vitest';
import type { CollectionEntry } from 'astro:content';
import { site } from '../../src/config/site';

vi.mock('astro:content', () => ({ getCollection: vi.fn(async () => []) }));

const { docRoute, formatDate, getSidebar, isoDate, readingTime, relatedLinks } = await import('../../src/lib/content');
const { cleanUrl } = await import('../../src/lib/search');
const { docSchema, docTitle, pagePath, postSchema, serialiseJsonLd, softwareSchema } = await import('../../src/lib/seo');
type DocPage = import('../../src/lib/content').DocPage;

const page = (route: string, extra: Partial<DocPage> = {}): DocPage =>
  ({ route, version: 'v3', title: 'Title', description: 'Summary', section: 'Core concepts', ...extra }) as DocPage;

describe('content helpers', () => {
  it.each([
    ['v3/index', '/docs'],
    ['v3/compare/index', '/docs/compare'],
    ['v3/storage/s3', '/docs/storage/s3'],
    ['v2/index', '/docs/v2'],
    ['v2/usage', '/docs/v2/usage'],
  ])('routes %s to %s', (id, route) => {
    expect(docRoute(id).route).toBe(route);
  });

  it('adds the changelog to the v3 reference section only', () => {
    const pages = [page('/docs/api-reference', { section: 'Reference' }), page('/docs/v2', { version: 'v2', section: 'Legacy' })];
    expect(getSidebar(pages, 'v3')[0].links.map((l) => l.href)).toEqual(['/docs/api-reference', '/changelog']);
    expect(getSidebar(pages, 'v2').map((s) => s.title)).toEqual(['Legacy']);
  });

  it('formats dates and reading time', () => {
    const date = new Date('2026-12-28');
    expect(formatDate(date)).toBe('28 December 2026');
    expect(isoDate(date)).toBe('2026-12-28');
    expect(readingTime('')).toBe(1);
    expect(readingTime('word '.repeat(660))).toBe(3);
  });

  it('rejects unknown related routes', () => {
    expect(() => relatedLinks([], ['/docs/missing'])).toThrow('/docs/missing');
  });
});

describe('search URLs', () => {
  it.each([
    ['/docs.html', '/docs'],
    ['/docs/storage/s3.html#setup', '/docs/storage/s3#setup'],
    ['/index.html', '/'],
  ])('cleans %s', (url, expected) => {
    expect(cleanUrl(url)).toBe(expected);
  });
});

describe('seo', () => {
  it('normalises page paths', () => {
    expect(pagePath('/index.html')).toBe('/');
    expect(pagePath('/docs.html')).toBe('/docs');
  });

  it('writes descriptive docs titles', () => {
    expect(docTitle(page('/docs'))).toBe('File Wizardry documentation');
    expect(docTitle(page('/docs/migrate/multer', { section: 'Migrate', title: 'From Multer' }))).toBe('Migrate from Multer');
    expect(docTitle(page('/docs/storage/s3', { section: 'Storage', title: 'Amazon S3' }))).toBe('Upload files to Amazon S3');
    expect(docTitle(page('/docs/v2/usage', { version: 'v2', title: 'Usage' }))).toBe('Usage (v2)');
  });

  it('describes the package', () => {
    expect(softwareSchema()).toMatchObject({ '@type': 'SoftwareSourceCode', alternateName: 'express-file-wizardry', version: '3.1.0' });
  });

  it('builds breadcrumbs for docs pages', () => {
    const crumbs = (route: string) => (docSchema(page(route))[1].itemListElement as { item: string }[]).map((c) => c.item);
    expect(crumbs('/docs')).toEqual([`${site.url}/`, `${site.url}/docs`]);
    expect(crumbs('/docs/security')).toHaveLength(3);
  });

  it('honours an article canonical override', () => {
    const post = {
      id: 'post',
      data: { title: 'T', description: 'D', author: 'A', category: 'Tutorials', tags: [], publishedAt: new Date('2026-01-01'), canonical: 'https://example.com/post' },
    } as unknown as CollectionEntry<'blog'>;
    expect(postSchema(post)).toMatchObject({ url: 'https://example.com/post', dateModified: '2026-01-01T00:00:00.000Z' });
  });

  it('escapes markup in JSON-LD', () => {
    expect(serialiseJsonLd([{ name: '</script>' }])).not.toContain('</script>');
  });
});
