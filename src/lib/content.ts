import { getCollection, type CollectionEntry } from 'astro:content';
import { docSections, extraDocLinks, type DocSection } from '../config/docs';
import { getVersion, type VersionId } from '../config/versions';

export interface DocPage {
  entry: CollectionEntry<'docs'>;
  version: VersionId;
  route: string;
  slug: string | undefined;
  title: string;
  description: string;
  section: DocSection;
}

export const docRoute = (id: string): { version: VersionId; route: string } => {
  const [version, ...rest] = id.split('/') as [VersionId, ...string[]];
  if (rest.at(-1) === 'index') rest.pop();
  return { version, route: [getVersion(version).base, ...rest].join('/') };
};

export const getDocs = async (): Promise<DocPage[]> =>
  (await getCollection('docs'))
    .map((entry) => {
      const { version, route } = docRoute(entry.id);
      const { title, description, section } = entry.data;
      return { entry, version, route, slug: route.slice('/docs/'.length) || undefined, title, description, section };
    })
    .sort(
      (a, b) =>
        docSections.indexOf(a.section) - docSections.indexOf(b.section) || a.entry.data.order - b.entry.data.order,
    );

export interface SidebarSection {
  title: DocSection;
  links: { title: string; href: string }[];
}

export const getSidebar = (pages: DocPage[], version: VersionId): SidebarSection[] =>
  docSections
    .map((section) => ({
      title: section,
      links: [
        ...pages.filter((p) => p.version === version && p.section === section).map((p) => ({ title: p.title, href: p.route })),
        ...extraDocLinks.filter((l) => l.version === version && l.section === section).map(({ title, href }) => ({ title, href })),
      ],
    }))
    .filter((section) => section.links.length);

export const getPosts = async (): Promise<CollectionEntry<'blog'>[]> =>
  (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) =>
      b.data.publishedAt.getTime() - a.data.publishedAt.getTime() ||
      Number(b.data.category === 'Product updates') - Number(a.data.category === 'Product updates') ||
      a.data.title.localeCompare(b.data.title),
  );

export const readingTime = (body = ''): number => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

export const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

export const relatedLinks = (pages: DocPage[], routes: string[]): DocPage[] =>
  routes.map((route) => {
    const page = pages.find((p) => p.route === route);
    if (!page) throw new Error(`Unknown related docs route: ${route}`);
    return page;
  });
