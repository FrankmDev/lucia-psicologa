import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getSortedArticles } from '../data/blog';
import { SITE } from '../data/site';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function toRssDate(dateISO: string): string {
  return new Date(`${dateISO}T00:00:00Z`).toUTCString();
}

export const GET: APIRoute = async () => {
  const sortedArticles = getSortedArticles(await getCollection('blog'));
  const items = sortedArticles.map((article) => {
    const url = `${SITE.url}/blog/${article.id}`;

    return `    <item>
      <title>${escapeXml(article.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(article.data.excerpt)}</description>
      <category>${escapeXml(article.data.categoryLabel)}</category>
      <dc:creator>${escapeXml(SITE.name)}</dc:creator>
      <pubDate>${toRssDate(article.data.dateISO)}</pubDate>
    </item>`;
  });
  const latestModifiedISO = sortedArticles.reduce(
    (latest, article) => (article.data.modifiedISO > latest ? article.data.modifiedISO : latest),
    sortedArticles[0]?.data.modifiedISO || '',
  );
  const lastBuildDate = latestModifiedISO
    ? `    <lastBuildDate>${toRssDate(latestModifiedISO)}</lastBuildDate>`
    : '';

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`Blog de ${SITE.businessName}`)}</title>
    <link>${SITE.url}/blog</link>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml('Artículos de psicología sobre ansiedad, estrés, trauma, duelo, autoestima, límites y regulación emocional.')}</description>
    <language>es-ES</language>
${lastBuildDate}
${items.join('\n')}
  </channel>
</rss>
`,
    {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      },
    },
  );
};
