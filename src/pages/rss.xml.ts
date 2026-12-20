import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { profile } from '../data/portfolio';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  if (!context.site) throw new Error('The site URL must be configured for RSS.');
  return rss({
    title: `${profile.name} — Blog`,
    description: 'Notes on software, engineering and learning.',
    site: context.site,
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
      categories: post.data.tags,
    })),
  });
}
