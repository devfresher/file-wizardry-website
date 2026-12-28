// Generates public/llms.txt, public/llms-full.txt, a Markdown copy of each docs page and the agent skill.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { markdownPath, skill, skillPath } from '../src/config/agents.ts';
import { docSections } from '../src/config/docs.ts';
import { site } from '../src/config/site.ts';
import { versions } from '../src/config/versions.ts';

const root = path.resolve(import.meta.dirname, '..');
const version = versions.find(({ status }) => status === 'current');
const dir = path.join(root, 'src/content/docs', version.id);

const example = (name) => fs.readFileSync(path.join(root, 'examples/v3/agents', `${name}.ts`), 'utf8');
const skillText = skill({ route: example('route'), rules: example('rules'), storage: example('storage') });

const toMarkdown = (body) => {
  const out = [];
  let fence = false;
  let callout = null;
  for (const line of body.split('\n')) {
    const open = line.match(/^```(\S*)/);
    if (open) {
      fence = !fence;
      out.push(fence ? `\`\`\`${open[1]}` : '```');
      continue;
    }
    if (fence) {
      out.push(line);
      continue;
    }
    if (/^<AgentPrompts\s*\/>$/.test(line)) {
      out.push(`Agent skill: ${site.url}${skillPath}`);
      continue;
    }
    const start = line.match(/^<Callout([^>]*)>\s*$/);
    if (start) {
      const type = start[1].match(/type="([^"]+)"/)?.[1] ?? 'note';
      const title = start[1].match(/title="([^"]+)"/)?.[1] ?? type[0].toUpperCase() + type.slice(1);
      callout = [`> **${title}**`];
      continue;
    }
    const text = line.replace(/\]\((\/[^)]*)\)/g, `](${site.url}$1)`);
    if (callout) {
      if (line.trim() === '</Callout>') {
        while (callout.at(-1) === '>') callout.pop();
        out.push(callout.join('\n'));
        callout = null;
      } else callout.push(text ? `> ${text}` : '>');
      continue;
    }
    out.push(text);
  }
  return out.join('\n').trim();
};

const pages = fs
  .readdirSync(dir, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => {
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const [, front, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const data = parse(front);
    const slug = file.split(path.sep).join('/').replace(/\.mdx$/, '').replace(/(^|\/)index$/, '');
    return { ...data, route: `${version.base}${slug ? `/${slug}` : ''}`, url: `${site.url}${version.base}${slug ? `/${slug}` : ''}`, body: toMarkdown(body) };
  })
  .sort((a, b) => docSections.indexOf(a.section) - docSections.indexOf(b.section) || a.order - b.order);

const intro = [
  `# ${site.name}`,
  '',
  `> ${site.description}`,
  '',
  `This documentation covers the npm package \`${site.packageName}\` ${version.packageVersion}. Install it with \`${site.installCommand}\`.`,
  '',
  `Source code: ${site.github}/tree/${version.tag}`,
].join('\n');

const sections = docSections
  .map((section) => {
    const items = pages.filter((page) => page.section === section);
    return items.length ? `## ${section}\n\n${items.map((p) => `- [${p.title}](${p.url}): ${p.description}`).join('\n')}` : '';
  })
  .filter(Boolean);

const index = [
  intro,
  ...sections,
  `## Optional\n\n- [Agent skill](${site.url}${skillPath}): Instructions for coding agents that add or migrate uploads.\n- [Full documentation](${site.url}/llms-full.txt): The complete text of every page above.\n- [Examples](${site.url}/examples): Complete upload routes.\n- [Changelog](${site.url}/changelog): Release history.`,
].join('\n\n');

const full = [
  intro,
  ...pages.map((p) => `---\n\n# ${p.title}\n\nSource: ${p.url}\n\n${p.description}\n\n${p.body}`),
].join('\n\n');

fs.writeFileSync(path.join(root, 'public/llms.txt'), `${index}\n`);
fs.writeFileSync(path.join(root, 'public/llms-full.txt'), `${full}\n`);
const pub = path.join(root, 'public');
fs.rmSync(path.join(pub, 'markdown'), { recursive: true, force: true });
fs.rmSync(path.join(pub, 'agents'), { recursive: true, force: true });
const write = (route, text) => {
  const file = path.join(pub, route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
for (const p of pages) write(markdownPath(p.route), `# ${p.title}\n\nSource: ${p.url}\n\n${p.description}\n\n${p.body}\n`);
write(skillPath, skillText);
console.log(`Generated llms.txt, llms-full.txt, ${pages.length} Markdown pages and ${skillPath}`);
