import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const root = path.resolve(import.meta.dirname, '..');

const readHead = (pathname) => {
  const file = path.join(root, 'dist', pathname === '/' ? 'index.html' : `${decodeURI(pathname)}.html`);
  if (!fs.existsSync(file)) return '';
  return fs.readFileSync(file, 'utf8').split('</head>')[0];
};

const blogDates = () => {
  const dir = path.join(root, 'src/content/blog');
  return new Map(
    fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => {
        const data = parse(fs.readFileSync(path.join(dir, file), 'utf8').split(/^---$/m)[1]);
        return [`/blog/${file.replace(/\.mdx$/, '')}`, new Date(data.updatedAt ?? data.publishedAt).toISOString()];
      }),
  );
};

let dates;

/** Keeps only pages that are indexable and canonical to themselves. */
export const serializeSitemapItem = (item) => {
  const url = new URL(item.url);
  const head = readHead(url.pathname);
  if (/<meta name="robots" content="[^"]*noindex/.test(head)) return undefined;
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical && new URL(canonical).href !== url.href) return undefined;
  dates ??= blogDates();
  const lastmod = dates.get(url.pathname);
  return lastmod ? { ...item, lastmod } : item;
};
