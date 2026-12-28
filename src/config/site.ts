import { getVersion } from './versions.ts';

export const site = {
  name: 'File Wizardry',
  url: 'https://filewizardry.pages.dev',
  tagline: 'File uploads, without the complexity.',
  description:
    'A TypeScript-first file upload toolkit that simplifies how your Express.js applications receive, validate and store files across multiple storage providers.',
  packageName: 'express-file-wizardry',
  version: getVersion('v3').packageVersion,
  installCommand: 'npm install express-file-wizardry',
  github: 'https://github.com/devfresher/express-file-wizardry',
  npm: 'https://www.npmjs.com/package/express-file-wizardry',
  ogImage: '/brand/og-default.png',
  author: 'Usman Soliu',
  authorUrl: 'https://devfresher.me',
  googleSiteVerification: 'MxhuTbts3-HJN_VcADX13MU-kbpZMWD7R3zdLJCv6s8',
} as const;

export const announcement = {
  label: getVersion('v3').id,
  text: `${site.packageName} ${getVersion('v3').id} is out now`,
  href: `/changelog#${getVersion('v3').tag}`,
} as const;
