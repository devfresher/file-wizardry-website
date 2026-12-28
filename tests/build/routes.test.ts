import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { footerNav, mainNav } from '../../src/config/navigation';
import { site } from '../../src/config/site';
import { versions } from '../../src/config/versions';
import { byRoute, content, exists, pages, read, tags } from './site';

const docs = content('docs');
const posts = content('blog');
const published = posts.filter(({ data }) => data.draft === false);
const drafts = posts.filter(({ data }) => data.draft !== false);

const docRoute = (id: string) => {
  const [version, ...rest] = id.split('/');
  if (rest.at(-1) === 'index') rest.pop();
  return [version === 'v3' ? '/docs' : `/docs/${version}`, ...rest].join('/');
};

describe('routes', () => {
  it('builds exactly the expected pages', () => {
    const expected = [
      '/',
      '/examples',
      '/blog',
      '/changelog',
      '/community',
      '/404',
      ...docs.map(({ id }) => docRoute(id)),
      ...published.map(({ id }) => `/blog/${id}`),
    ];
    expect(pages.map((p) => p.route).sort()).toEqual(expected.sort());
  });

  it('matches the documented documentation structure', () => {
    const structure = fs.readFileSync('docs/documentation/DOCUMENTATION_STRUCTURE.md', 'utf8').split('## Version switching')[0];
    const listed = [...structure.matchAll(/\| `(\/docs[^`]*)` \|$/gm)].map((m) => m[1]);
    expect(listed.sort()).toEqual(docs.map(({ id }) => docRoute(id)).sort());
  });

  it('uses lowercase hyphenated URLs', () => {
    for (const { route } of pages) expect(route).toMatch(/^\/([a-z0-9-]+(\/[a-z0-9-]+)*)?$/);
  });

  it('keeps drafts out of the build', () => {
    const everything = pages.map((p) => p.html).join('') + read('rss.xml') + read('sitemap-0.xml') + read('llms-full.txt');
    for (const { id, data } of drafts) {
      expect(everything).not.toContain(`/blog/${id}`);
      expect(everything).not.toContain(data.title);
    }
  });

  it('lists the pinned release first in the changelog', () => {
    const releases = [...byRoute.get('/changelog')!.body.matchAll(/<li id="(v[\d.]+)"/g)].map((m) => m[1]);
    expect(releases[0]).toBe(`v${site.version}`);
    expect(releases).toEqual([...releases].sort((a, b) => b.localeCompare(a, 'en', { numeric: true })));
  });

  it('serves every navigation link', () => {
    for (const { href } of [...mainNav, ...footerNav.flatMap((g) => g.links)]) {
      if (href.startsWith('/')) expect(byRoute.has(href) || exists(href), href).toBe(true);
    }
  });

  it('indexes every docs page for search', () => {
    const entry = JSON.parse(read('pagefind/pagefind-entry.json'));
    expect(entry.languages.en.page_count).toBe(docs.length);
  });
});

describe('links', () => {
  it('resolves every internal link, anchor and asset', () => {
    const broken: string[] = [];
    for (const page of pages) {
      for (const { name, attrs } of tags(page.html)) {
        for (const key of ['href', 'src']) {
          const value = attrs[key];
          if (!value) continue;
          const url = new URL(value, `${site.url}${page.route}`);
          if (url.origin !== site.url) continue;
          const target = decodeURIComponent(url.pathname);
          const linked = byRoute.get(target);
          if (!linked && !exists(target)) broken.push(`${page.route}: <${name}> ${value}`);
          else if (linked && url.hash && !linked.ids.has(decodeURIComponent(url.hash.slice(1)))) broken.push(`${page.route}: ${value}`);
        }
      }
    }
    expect(broken).toEqual([]);
  });

  it('links docs pages to their pinned release', () => {
    for (const version of versions) {
      for (const { id } of docs.filter((d) => d.id.startsWith(`${version.id}/`))) {
        const route = docRoute(id);
        const { body } = byRoute.get(route)!;
        expect(body, route).toContain(`aria-label="Source for ${version.label}"`);
        const releases = [...body.matchAll(/express-file-wizardry\/(?:blob|tree)\/(v\d+\.\d+\.\d+)/g)].map((m) => m[1]);
        expect(new Set(releases), route).toEqual(new Set([version.tag]));
      }
    }
  });

  it('installs the documented major version', () => {
    for (const { id, source } of docs) {
      const version = versions.find((v) => id.startsWith(`${v.id}/`))!;
      const major = version.packageVersion.split('.')[0];
      const allowed = version.status === 'current' ? [undefined, major] : [major];
      for (const [, range] of source.matchAll(/^npm install .*?\bexpress-file-wizardry(?:@(\S+))?(?=\s|$)/gm)) {
        expect(allowed, id).toContain(range);
      }
    }
  });

  it('only links externally to the package repository, npm and the maintainer', () => {
    const external = new Set<string>();
    for (const page of pages) {
      for (const { attrs } of tags(page.body, 'a')) {
        const href = attrs.href ?? '';
        if (/^https?:/.test(href) && !href.startsWith(site.url)) external.add(href);
      }
    }
    expect(external.size).toBeGreaterThan(0);
    expect([...external].filter((href) => href !== site.npm && href !== site.authorUrl && href !== site.github && !href.startsWith(`${site.github}/`))).toEqual([]);
  });

  it('has unique ids and valid ARIA references', () => {
    const problems: string[] = [];
    for (const page of pages) {
      const seen = new Set<string>();
      for (const { attrs } of tags(page.body)) {
        if (attrs.id) {
          if (seen.has(attrs.id)) problems.push(`${page.route}: duplicate #${attrs.id}`);
          seen.add(attrs.id);
        }
        for (const key of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
          for (const id of attrs[key]?.split(' ') ?? []) if (!page.ids.has(id)) problems.push(`${page.route}: ${key}=${id}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('links every docs page to its neighbours in sidebar order', () => {
    for (const base of ['/docs', '/docs/v2']) {
      const sidebar = byRoute.get(base)!.body.match(/<nav aria-label="Documentation"[\s\S]*?<\/nav>/)![0];
      const order = tags(sidebar, 'a').map(({ attrs }) => attrs.href).filter((href) => href.startsWith('/docs'));
      order.forEach((route, index) => {
        const links = tags(byRoute.get(route)!.body, 'a');
        expect(links.find((l) => l.attrs.rel === 'prev')?.attrs.href).toBe(order[index - 1]);
        expect(links.find((l) => l.attrs.rel === 'next')?.attrs.href).toBe(order[index + 1]);
      });
    }
  });

  it('points v2 readers to the v3 migration guide', () => {
    for (const page of pages.filter((p) => p.route.startsWith('/docs/v2'))) expect(page.body).toContain('href="/docs/migration-v3"');
  });
});

describe('deployment files', () => {
  it('redirects only to existing pages', () => {
    const rules = read('_redirects').split('\n').filter((l) => l && !l.startsWith('#'));
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) {
      const [from, to, status] = rule.split(/\s+/);
      expect(status).toBe('301');
      expect(byRoute.has(from) || exists(from), from).toBe(false);
      if (!to.includes(':splat')) expect(byRoute.has(to) || exists(to), to).toBe(true);
    }
  });

  it('caches hashed assets and hides preview hosts', () => {
    const headers = read('_headers');
    expect(headers).toMatch(/\/_astro\/\*\n\s+Cache-Control: .*immutable/);
    expect(headers).toMatch(/https:\/\/:version\.:project\.pages\.dev\/\*\n\s+X-Robots-Tag: noindex/);
    expect(headers).not.toContain('https://:project.pages.dev/*');
  });

  it('uses the configured site address everywhere', () => {
    const files = fs.readdirSync('dist', { recursive: true }).map(String);
    for (const file of files.filter((f) => /\.(html|xml|txt|md)$/.test(f))) {
      for (const [host] of fs.readFileSync(`dist/${file}`, 'utf8').matchAll(/https:\/\/filewizardry\.[a-z.]+/g)) {
        expect(host, file).toBe(site.url);
      }
    }
    expect(read('markdown/docs/ai-agents.md')).toContain(`curl -fsSL ${site.url}/agents/file-wizardry/SKILL.md`);
  });
});
