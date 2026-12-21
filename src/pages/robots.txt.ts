import type { APIRoute } from 'astro';
import { getBaseUrl } from '../lib/articles';

export const prerender = true;

export const GET: APIRoute = ({ site, url }) => {
  const baseUrl = getBaseUrl(site, url);
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
