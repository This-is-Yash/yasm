import type { APIRoute } from 'astro';
import {
  CATEGORY_META,
  escapeXml,
  getArticleHref,
  getBaseUrl,
  getPublishedPosts,
} from '../lib/articles';

export const prerender = true;

export const GET: APIRoute = async ({ site, url }) => {
  const baseUrl = getBaseUrl(site, url);
  const posts = await getPublishedPosts();

  const staticRoutes = [
    { loc: `${baseUrl}/`, lastmod: posts[0]?.data.pubDate },
    { loc: `${baseUrl}/articles`, lastmod: posts[0]?.data.pubDate },
    ...CATEGORY_META.map((cat) => ({
      loc: `${baseUrl}/categories/${cat.slug}`,
      lastmod: posts[0]?.data.pubDate,
    })),
    ...posts.map((post) => ({
      loc: `${baseUrl}${getArticleHref(post)}`,
      lastmod: post.data.updatedDate ?? post.data.pubDate,
    })),
  ];

  const entries = staticRoutes
    .map((entry) => {
      const lastmodTag = entry.lastmod
        ? `\n    <lastmod>${entry.lastmod.toISOString()}</lastmod>`
        : '';
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmodTag}\n  </url>`;
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
