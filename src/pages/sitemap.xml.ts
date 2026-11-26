import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getSortedArticles } from '../data/blog';
import { SITE_ROUTES } from '../data/site';
import { absoluteUrl } from '../lib/seo';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function urlEntry(path: string, lastmod: string) {
  const loc = absoluteUrl(path);

  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
  </url>`;
}

export const GET: APIRoute = async () => {
  const staticEntries = SITE_ROUTES.map((route) =>
    urlEntry(route.path, route.lastmod),
  );
  const articles = await getCollection('blog');
  const articleEntries = getSortedArticles(articles).map((article) =>
    urlEntry(`/blog/${article.id}`, article.data.modifiedISO),
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...articleEntries].join('\n')}
</urlset>
`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      },
    },
  );
};
