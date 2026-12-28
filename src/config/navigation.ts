import { site } from './site';

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Documentation', href: '/docs' },
  { label: 'Examples', href: '/examples' },
  { label: 'Blog', href: '/blog' },
  { label: 'Changelog', href: '/changelog' },
  { label: 'Community', href: '/community' },
];

export const getStarted: NavLink = { label: 'Get Started', href: '/docs/getting-started' };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Examples', href: '/examples' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Getting started', href: '/docs/getting-started' },
      { label: 'Comparisons', href: '/docs/compare' },
      { label: 'Migration', href: '/docs/migrate/multer' },
      { label: 'Blog', href: '/blog' },
      { label: 'RSS feed', href: '/rss.xml' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: site.github },
      { label: 'npm', href: site.npm },
      { label: 'Community', href: '/community' },
      { label: 'Security policy', href: `${site.github}/blob/main/SECURITY.md` },
    ],
  },
];

export const isActive = (pathname: string, href: string): boolean => {
  const path = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
};
