import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getPosts } from '../lib/content';

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter(({ data }) => !data.draft);
  return rss({
    title: `${site.name} blog`,
    description: 'Release notes, comparisons and guides about file uploads in Express.js.',
    site: site.url,
    trailingSlash: false,
    customData: '<language>en-gb</language>',
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.publishedAt,
      link: `/blog/${id}`,
      categories: [data.category, ...data.tags],
    })),
  });
};
