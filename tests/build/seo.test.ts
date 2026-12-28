import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { site } from '../../src/config/site';
import { absolute, byRoute, content, exists, meta, pages, read, xmlValues } from './site';

const published = content('blog').filter(({ data }) => data.draft === false);
const v3 = pages.filter((p) => p.route.startsWith('/docs') && !p.route.startsWith('/docs/v2'));

const jsonLd = (head: string): Record<string, any>[] =>
  [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph']);

describe('metadata', () => {
  it('has a unique title and description on every page', () => {
    for (const key of ['title', 'description'] as const) {
      const values = pages.map((p) => p[key]);
      expect(values.every(Boolean)).toBe(true);
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it.each(pages)('$route has complete metadata', (page) => {
    expect(page.canonical).toBe(absolute(page.route));
    expect(meta(page.head, 'og:url')).toBe(page.canonical);
    expect(meta(page.head, 'og:title')).toBe(page.title);
    expect(meta(page.head, 'og:description')).toBe(page.description);
    expect(meta(page.head, 'twitter:card')).toBe('summary_large_image');
    expect(meta(page.head, 'twitter:title')).toBe(page.title);
    expect(meta(page.head, 'twitter:description')).toBe(page.description);
    expect(meta(page.head, 'twitter:image')).toBe(meta(page.head, 'og:image'));
    expect(exists(new URL(meta(page.head, 'og:image')!).pathname)).toBe(true);
    expect(page.html).toMatch(/<html lang="en"/);
    expect(page.body.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it('includes the Google Search Console verification tag', () => {
    expect(byRoute.get('/')!.html).toContain(
      `<meta name="google-site-verification" content="${site.googleSiteVerification}">`,
    );
  });

  it('only hides legacy docs and the 404 page from search', () => {
    const hidden = pages.filter((p) => p.noindex).map((p) => p.route);
    expect(hidden).toContain('/404');
    expect(hidden.every((r) => r === '/404' || r.startsWith('/docs/v2'))).toBe(true);
    expect(hidden).toHaveLength(content('docs/v2').length + 1);
  });

  it('keeps headings in order', () => {
    const skips: string[] = [];
    for (const page of pages) {
      let last = 0;
      for (const [, level] of page.body.matchAll(/<h([1-6])[\s>]/g)) {
        if (last && Number(level) > last + 1) skips.push(`${page.route}: h${last} to h${level}`);
        last = Number(level);
      }
    }
    expect(skips).toEqual([]);
  });
});

describe('structured data', () => {
  const types = (route: string) => jsonLd(byRoute.get(route)!.head).map((n) => n['@type']);

  it('describes the homepage, docs and articles', () => {
    expect(types('/')).toEqual(['SoftwareSourceCode']);
    for (const { route } of v3) expect(types(route)).toEqual(['TechArticle', 'BreadcrumbList']);
    for (const { id } of published) expect(types(`/blog/${id}`)).toEqual(['BlogPosting']);
  });
});

describe('sitemap and robots', () => {
  it('lists every indexable page', () => {
    const files = xmlValues(read('sitemap-index.xml'), 'loc');
    const urls = files.flatMap((file) => xmlValues(read(new URL(file).pathname), 'loc'));
    expect(urls.sort()).toEqual(pages.filter((p) => !p.noindex).map((p) => p.canonical).sort());
  });

  it('allows crawling and names the sitemap', () => {
    const robots = read('robots.txt');
    expect(robots).toContain('Allow: /');
    expect(robots).not.toContain('Disallow');
    expect(robots).toContain(`Sitemap: ${site.url}/sitemap-index.xml`);
  });
});

describe('RSS', () => {
  it('lists published articles', () => {
    const items = [...read('rss.xml').matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => xmlValues(m[1], 'link')[0]);
    expect(items.sort()).toEqual(published.map(({ id }) => absolute(`/blog/${id}`)).sort());
  });
});

describe('llms files', () => {
  const index = read('llms.txt');
  const full = read('llms-full.txt');

  it('cover every v3 docs page', () => {
    for (const { canonical } of v3) {
      expect(index).toContain(`(${canonical})`);
      expect(full).toContain(`Source: ${canonical}\n`);
    }
    expect(full.match(/^Source: /gm)).toHaveLength(v3.length);
  });

  it('describe the pinned release', () => {
    expect(index).toContain(`\`${site.packageName}\` ${site.version}`);
    expect(full).toContain(`\`${site.packageName}\` ${site.version}`);
    expect(full).toContain('cleanupRejected');
    expect(index).not.toContain(`${site.url}/docs/v2`);
    expect(full).not.toContain(`Source: ${site.url}/docs/v2`);
  });

  it('contain clean Markdown with working links', () => {
    expect(full).not.toMatch(/<\/?Callout|check=|context=none/);
    const links = [...(index + full).matchAll(new RegExp(`${site.url.replaceAll('.', '\\.')}(/[^)\\s#?]*)`, 'g'))].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((l) => !byRoute.has(l) && !exists(l))).toEqual([]);
  });
});

describe('content security policy', () => {
  it('only allows Cloudflare Web Analytics from outside the site', () => {
    const policy = read('_headers').match(/Content-Security-Policy: (.*)/)![1];
    expect(policy.match(/https:\/\/\S+?(?=;|\s|$)/g)).toEqual(['https://static.cloudflareinsights.com', 'https://cloudflareinsights.com']);
    expect(policy).toMatch(/script-src [^;]*https:\/\/static\.cloudflareinsights\.com;/);
    expect(policy).toContain("connect-src 'self' https://cloudflareinsights.com;");
  });

  it('allows every inline script', () => {
    const policy = read('_headers').match(/Content-Security-Policy: (.*)/)![1];
    for (const page of pages) {
      for (const [, attributes, body] of page.html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
        if (attributes.includes('src=') || attributes.includes('application/ld+json')) continue;
        expect(policy).toContain(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
      }
    }
  });
});
