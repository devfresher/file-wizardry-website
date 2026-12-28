export type VersionId = 'v3' | 'v2';

export interface DocVersion {
  id: VersionId;
  label: string;
  packageVersion: string;
  tag: string;
  base: string;
  status: 'current' | 'legacy';
  /** Installed package used to check this version's examples. */
  installedAs: string;
}

export const versions: readonly DocVersion[] = [
  {
    id: 'v3',
    label: 'v3.1.0',
    packageVersion: '3.1.0',
    tag: 'v3.1.0',
    base: '/docs',
    status: 'current',
    installedAs: 'express-file-wizardry',
  },
  {
    id: 'v2',
    label: 'v2.2.0',
    packageVersion: '2.2.0',
    tag: 'v2.2.0',
    base: '/docs/v2',
    status: 'legacy',
    installedAs: 'express-file-wizardry-v2',
  },
];

export const getVersion = (id: VersionId): DocVersion => versions.find((version) => version.id === id)!;

const equivalents: [v3: string | RegExp, v2: string][] = [
  ['/docs', '/docs/v2'],
  ['/docs/getting-started', '/docs/v2/usage'],
  [/^\/docs\/guides\/(upload-configuration|single-uploads|multiple-uploads|multiple-fields|file-validation|file-metadata|error-handling)$/, '/docs/v2/usage'],
  [/^\/docs\/storage\//, '/docs/v2/storage'],
  [/^\/docs\/api-reference(\/types)?$/, '/docs/v2/api-reference'],
  ['/docs/security', '/docs/v2/security'],
];

const reverse: Record<string, string> = {
  '/docs/v2': '/docs',
  '/docs/v2/usage': '/docs/getting-started',
  '/docs/v2/storage': '/docs/storage/memory',
  '/docs/v2/api-reference': '/docs/api-reference',
  '/docs/v2/security': '/docs/security',
};

/** The page in `target` that best matches `route`. */
export const equivalentRoute = (route: string, target: VersionId): string => {
  const base = getVersion(target).base;
  if (target === 'v3') return reverse[route] ?? base;
  const match = equivalents.find(([v3]) => (typeof v3 === 'string' ? v3 === route : v3.test(route)));
  return match?.[1] ?? base;
};
