import type { VersionId } from './versions.ts';

export const docSections = [
  'Getting started',
  'Core concepts',
  'Storage',
  'Advanced',
  'Compare',
  'Migrate',
  'Reference',
  'Legacy',
] as const;

export type DocSection = (typeof docSections)[number];

/** Links shown in the sidebar that live outside the docs collection. */
export const extraDocLinks: { version: VersionId; section: DocSection; title: string; href: string }[] = [
  { version: 'v3', section: 'Reference', title: 'Changelog', href: '/changelog' },
];
