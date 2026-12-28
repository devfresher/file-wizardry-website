import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { footerNav, isActive, mainNav } from '../../src/config/navigation';
import { site } from '../../src/config/site';
import { equivalentRoute, getVersion, versions } from '../../src/config/versions';

describe('versions', () => {
  it('has exactly one current version at /docs', () => {
    expect(versions.filter((v) => v.status === 'current').map((v) => v.base)).toEqual(['/docs']);
  });

  it.each(versions)('installs the pinned $id release', (version) => {
    const installed = JSON.parse(fs.readFileSync(`node_modules/${version.installedAs}/package.json`, 'utf8'));
    expect(installed.version).toBe(version.packageVersion);
    expect(version.tag).toBe(`v${version.packageVersion}`);
  });

  it.each([
    ['/docs', 'v2', '/docs/v2'],
    ['/docs/getting-started', 'v2', '/docs/v2/usage'],
    ['/docs/guides/file-validation', 'v2', '/docs/v2/usage'],
    ['/docs/storage/s3', 'v2', '/docs/v2/storage'],
    ['/docs/api-reference/types', 'v2', '/docs/v2/api-reference'],
    ['/docs/security', 'v2', '/docs/v2/security'],
    ['/docs/compare/multer', 'v2', '/docs/v2'],
    ['/docs/v2/usage', 'v3', '/docs/getting-started'],
    ['/docs/v2/storage', 'v3', '/docs/storage/memory'],
    ['/docs/v2/security', 'v3', '/docs/security'],
  ] as const)('maps %s to %s', (route, target, expected) => {
    expect(equivalentRoute(route, target)).toBe(expected);
  });
});

describe('site', () => {
  it('uses the current package version', () => {
    expect(site.version).toBe(getVersion('v3').packageVersion);
  });

  it('lists the main navigation in order', () => {
    expect(mainNav.map((l) => l.label)).toEqual(['Home', 'Documentation', 'Examples', 'Blog', 'Changelog', 'Community']);
    expect(footerNav.map((g) => g.title)).toEqual(['Product', 'Learn', 'Project']);
  });

  it.each([
    ['/index.html', '/', true],
    ['/docs.html', '/', false],
    ['/docs/storage/s3.html', '/docs', true],
    ['/blog', '/blog', true],
    ['/blogroll', '/blog', false],
  ])('isActive(%s, %s) is %s', (path, href, expected) => {
    expect(isActive(path, href)).toBe(expected);
  });
});
