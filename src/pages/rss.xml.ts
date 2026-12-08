import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../site';
import { getProjectsByDate, url } from '../lib';

export async function GET(context: APIContext) {
  const posts = await getProjectsByDate();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: url(`/projects/${p.id}/`),
      categories: p.data.tags,
    })),
  });
}
