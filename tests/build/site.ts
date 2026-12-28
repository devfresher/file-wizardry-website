import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { site } from '../../src/config/site';

export const dist = path.resolve('dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('dist/ is missing. Run npm run build first.');

export const read = (file: string): string => fs.readFileSync(path.join(dist, file), 'utf8');
export const exists = (file: string): boolean => fs.existsSync(path.join(dist, file)) && fs.statSync(path.join(dist, file)).isFile();

export const decode = (text: string): string =>
  text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export const attrs = (tag: string): Record<string, string> =>
  Object.fromEntries([...tag.matchAll(/\s([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, decode(value)]));

export const tags = (html: string, name = '[a-z][\\w-]*'): { name: string; attrs: Record<string, string> }[] =>
  [...html.matchAll(new RegExp(`<(${name})(\\s[^>]*)?>`, 'g'))].map(([, tag, rest = '']) => ({ name: tag, attrs: attrs(rest) }));

export interface BuiltPage {
  route: string;
  html: string;
  head: string;
  body: string;
  title: string;
  description: string;
  canonical: string;
  noindex: boolean;
  ids: Set<string>;
}

export const meta = (head: string, key: string): string | undefined =>
  tags(head, 'meta').find(({ attrs: a }) => a.name === key || a.property === key)?.attrs.content;

export const pages: BuiltPage[] = fs
  .readdirSync(dist, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.html'))
  .map((file) => {
    const html = read(file);
    const [head, body] = html.split('</head>');
    const route = `/${file.split(path.sep).join('/').replace(/\.html$/, '')}`.replace(/^\/index$/, '/');
    return {
      route,
      html,
      head,
      body,
      title: decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
      description: meta(head, 'description') ?? '',
      canonical: tags(head, 'link').find(({ attrs: a }) => a.rel === 'canonical')?.attrs.href ?? '',
      noindex: meta(head, 'robots')?.includes('noindex') ?? false,
      ids: new Set(tags(body).flatMap(({ attrs: a }) => (a.id ? [a.id] : []))),
    };
  });

export const byRoute = new Map(pages.map((page) => [page.route, page]));

export const absolute = (route: string): string => new URL(route, site.url).href;

/** Reads frontmatter straight from the content folder. */
export const content = (collection: string): { id: string; data: Record<string, any>; source: string }[] => {
  const dir = path.resolve('src/content', collection);
  return fs
    .readdirSync(dir, { recursive: true })
    .map(String)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => {
      const source = fs.readFileSync(path.join(dir, file), 'utf8');
      return { id: file.split(path.sep).join('/').replace(/\.mdx?$/, ''), data: parse(source.split(/^---$/m)[1]), source };
    });
};

export const xmlValues = (xml: string, tag: string): string[] => [...xml.matchAll(new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`, 'g'))].map((m) => decode(m[1]));
