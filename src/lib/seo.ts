import type { CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import { getVersion } from '../config/versions';
import type { DocPage } from './content';

export type JsonLdNode = Record<string, unknown>;

export const absoluteUrl = (path: string): string => new URL(path, site.url).href;

export const pagePath = (pathname: string): string => pathname.replace(/\.html$/, '').replace(/\/index$/, '/');

const person = (name: string): JsonLdNode => ({ '@type': 'Person', name });

const publisher: JsonLdNode = {
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/favicons/icon-512.png') },
};

const softwareId = `${site.url}/#software`;

export const softwareSchema = (): JsonLdNode => ({
  '@type': 'SoftwareSourceCode',
  '@id': softwareId,
  name: site.name,
  alternateName: site.packageName,
  description: site.description,
  url: absoluteUrl('/'),
  codeRepository: site.github,
  programmingLanguage: 'TypeScript',
  runtimePlatform: 'Node.js',
  version: site.version,
  license: 'https://opensource.org/licenses/MIT',
  author: person(site.author),
  sameAs: [site.github, site.npm],
});

/** A descriptive browser title for a docs page. Sidebar labels stay short. */
export const docTitle = ({ title, section, route, version }: DocPage): string => {
  if (getVersion(version).status === 'legacy') return `${title} (${version})`;
  if (route === getVersion(version).base) return `${site.name} documentation`;
  if (section === 'Migrate') return title.replace(/^From /, 'Migrate from ');
  if (route === '/docs/compare/other-libraries') return 'Comparing other upload libraries';
  if (section === 'Compare' && !title.includes(site.name)) return `Comparing ${title}`;
  if (section === 'Storage') {
    if (route.endsWith('/custom')) return title;
    return route.endsWith('/memory') || route.endsWith('/disk') ? `${title} storage` : `Upload files to ${title}`;
  }
  return title;
};

export const docSchema = (page: DocPage): JsonLdNode[] => {
  const version = getVersion(page.version);
  const url = absoluteUrl(page.route);
  const crumbs = [
    { name: site.name, item: absoluteUrl('/') },
    ...(page.route === version.base ? [] : [{ name: 'Docs', item: absoluteUrl(version.base) }]),
    { name: page.title, item: url },
  ];
  return [
    {
      '@type': 'TechArticle',
      headline: docTitle(page),
      description: page.description,
      url,
      mainEntityOfPage: url,
      articleSection: page.section,
      inLanguage: 'en',
      image: absoluteUrl(site.ogImage),
      author: person(site.author),
      publisher,
      about: {
        '@type': 'SoftwareSourceCode',
        '@id': softwareId,
        name: site.packageName,
        version: version.packageVersion,
        codeRepository: site.github,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
    },
  ];
};

export const postSchema = ({ id, data }: CollectionEntry<'blog'>): JsonLdNode => {
  const url = data.canonical ?? absoluteUrl(`/blog/${id}`);
  return {
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.description,
    url,
    mainEntityOfPage: url,
    datePublished: data.publishedAt.toISOString(),
    dateModified: (data.updatedAt ?? data.publishedAt).toISOString(),
    author: person(data.author),
    publisher,
    image: absoluteUrl(data.cover?.src ?? site.ogImage),
    articleSection: data.category,
    ...(data.tags.length ? { keywords: data.tags } : {}),
    inLanguage: 'en',
  };
};

export const serialiseJsonLd = (nodes: JsonLdNode[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
