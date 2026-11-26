import type { CollectionEntry } from 'astro:content';

export type BlogArticle = CollectionEntry<'blog'>;

const articleImageUrls: Record<string, string> = {
  'emdr-ciudad-real':
    'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&auto=format&fit=crop&crop=entropy',
  'duelo-perdida-ciudad-real':
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&auto=format&fit=crop&crop=entropy',
  'mindfulness-regulacion-ciudad-real':
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&auto=format&fit=crop&crop=entropy',
  'ansiedad-ciudad-real':
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&auto=format&fit=crop&crop=entropy',
  'primera-consulta-ciudad-real':
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&auto=format&fit=crop&crop=entropy',
  'autoestima-ciudad-real':
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&auto=format&fit=crop&crop=entropy',
};

export function getArticleImage(slug: string, width = 1400, height = 980): string {
  const fallback =
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&auto=format&fit=crop&crop=entropy';

  return `${articleImageUrls[slug] ?? fallback}&w=${width}&h=${height}&fm=webp`;
}

export function getArticleImageSrcSet(
  slug: string,
  widths: number[],
  aspectRatio = 4 / 3,
): string {
  return widths
    .map((width) => `${getArticleImage(slug, width, Math.round(width / aspectRatio))} ${width}w`)
    .join(', ');
}

export function getSortedArticles(articles: readonly BlogArticle[]): BlogArticle[] {
  return [...articles].sort(
    (a, b) => new Date(b.data.dateISO).getTime() - new Date(a.data.dateISO).getTime(),
  );
}

export function getRelatedArticles(
  articles: readonly BlogArticle[],
  excludeSlug: string,
  limit = 2,
): BlogArticle[] {
  return getSortedArticles(articles)
    .filter((article) => article.id !== excludeSlug)
    .slice(0, limit);
}

export function getLatestArticles(
  articles: readonly BlogArticle[],
  limit = 3,
): BlogArticle[] {
  return getSortedArticles(articles).slice(0, limit);
}

export function formatArticleDate(dateISO: string): string {
  return new Date(`${dateISO}T00:00:00Z`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
