import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { markdownPath, migrationPrompt, migrations, setupPrompt, skillName, skillPath } from '../../src/config/agents';
import { site } from '../../src/config/site';
import { byRoute, content, exists, read } from './site';

const example = (name: string) => fs.readFileSync(`examples/v3/agents/${name}.ts`, 'utf8');
const examples = { route: example('route'), rules: example('rules'), storage: example('storage') };
const skill = read(skillPath);
const prompts = [setupPrompt(examples), ...migrations.map((m) => migrationPrompt(m, examples))];

describe('agent resources', () => {
  it('publishes a valid skill', () => {
    const front = parse(skill.split(/^---$/m)[1]);
    expect(front.name).toBe(skillName);
    expect(front.description.length).toBeLessThanOrEqual(1024);
    for (const code of Object.values(examples)) expect(skill).toContain(code.trim());
  });

  it('covers every migration guide', () => {
    const guides = content('docs/v3').filter(({ data }) => data.section === 'Migrate').map(({ id }) => `/docs/${id}`);
    expect(migrations.map((m) => m.route).sort()).toEqual(guides.sort());
    for (const m of migrations) {
      expect(skill).toContain(`### From ${m.label}`);
      expect(byRoute.get(m.route)!.body).toContain(`/docs/ai-agents?task=${m.id}`);
    }
  });

  it('links only to published Markdown pages', () => {
    const links = [skill, ...prompts].flatMap((text) => [...text.matchAll(new RegExp(`${site.url.replaceAll('.', '\\.')}(/[^\\s,)\`]*[^\\s,)\`.])`, 'g'))].map((m) => m[1]));
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((l) => !exists(l))).toEqual([]);
  });

  it('publishes a Markdown copy of every v3 page', () => {
    for (const route of byRoute.keys()) {
      if (!route.startsWith('/docs') || route.startsWith('/docs/v2')) continue;
      const text = read(markdownPath(route));
      expect(text).toContain(`Source: ${site.url}${route}\n`);
      expect(text).not.toMatch(/<\/?(Callout|AgentPrompts)/);
    }
  });
});
