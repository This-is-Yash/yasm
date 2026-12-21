import type { APIRoute } from 'astro';
import {
  escapeXml,
  getArticleHref,
  getBaseUrl,
  getPrimaryPosts,
  getPublishedPosts,
} from '../lib/articles';

export const prerender = true;

export const GET: APIRoute = async ({ site, url }) => {
  const baseUrl = getBaseUrl(site, url);
  const posts = getPrimaryPosts(await getPublishedPosts());

  const items = posts
    .map((post) => {
      const link = `${baseUrl}${getArticleHref(post)}`;
      return [
        '    <item>',
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>`,
        `      <category>${escapeXml(post.data.category)}</category>`,
        `      <description>${escapeXml(post.data.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>YASM — Learn. Build. Share.</title>',
    `    <link>${escapeXml(baseUrl)}/</link>`,
    `    <atom:link href="${escapeXml(baseUrl)}/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Notes on software engineering, cloud infrastructure, and the things Yash Pathak learns while building.</description>',
    '    <language>en-us</language>',
    items,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
