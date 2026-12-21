import type { APIRoute } from 'astro';
import {
  getArticleHref,
  getBaseUrl,
  getPrimaryPosts,
  getPublishedPosts,
} from '../lib/articles';

export const prerender = true;

export const GET: APIRoute = async ({ site, url }) => {
  const baseUrl = getBaseUrl(site, url);
  const posts = getPrimaryPosts(await getPublishedPosts());

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'YASM — Learn. Build. Share.',
    home_page_url: `${baseUrl}/`,
    feed_url: `${baseUrl}/feed.json`,
    description:
      'Notes on software engineering, cloud infrastructure, and practical systems design.',
    language: 'en',
    authors: [{ name: 'Yash Pathak' }],
    items: posts.map((post) => {
      const itemUrl = `${baseUrl}${getArticleHref(post)}`;
      return {
        id: itemUrl,
        url: itemUrl,
        title: post.data.title,
        summary: post.data.description,
        date_published: post.data.pubDate.toISOString(),
        ...(post.data.updatedDate
          ? { date_modified: post.data.updatedDate.toISOString() }
          : {}),
        tags: [post.data.category, ...post.data.tags],
        language: post.data.lang,
      };
    }),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
    },
  });
};
