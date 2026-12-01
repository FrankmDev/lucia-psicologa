import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import emdrImage from '../assets/blog/emdr-ciudad-real.jpg';
import dueloImage from '../assets/blog/duelo-perdida-ciudad-real.jpg';
import mindfulnessImage from '../assets/blog/mindfulness-regulacion-ciudad-real.jpg';
import ansiedadImage from '../assets/blog/ansiedad-ciudad-real.jpg';
import primeraConsultaImage from '../assets/blog/primera-consulta-ciudad-real.jpg';
import autoestimaImage from '../assets/blog/autoestima-ciudad-real.jpg';
import comoSaberImage from '../assets/blog/como-saber-si-necesito-ir-al-psicologo.jpg';
import estresImage from '../assets/blog/estres-laboral-agotamiento-emocional.jpg';
import limitesImage from '../assets/blog/limites-sin-culpa.jpg';
import pensamientosImage from '../assets/blog/pensamientos-repetitivos.jpg';

export type BlogArticle = CollectionEntry<'blog'>;

/**
 * Portadas locales. Se sirven a través del pipeline de imágenes de Astro para
 * generar AVIF optimizado en build, sin depender de Unsplash en producción.
 */
const articleImages: Record<string, ImageMetadata> = {
  'emdr-ciudad-real': emdrImage,
  'duelo-perdida-ciudad-real': dueloImage,
  'mindfulness-regulacion-ciudad-real': mindfulnessImage,
  'ansiedad-ciudad-real': ansiedadImage,
  'primera-consulta-ciudad-real': primeraConsultaImage,
  'autoestima-ciudad-real': autoestimaImage,
  'como-saber-si-necesito-ir-al-psicologo': comoSaberImage,
  'estres-laboral-agotamiento-emocional': estresImage,
  'limites-sin-culpa': limitesImage,
  'pensamientos-repetitivos': pensamientosImage,
};

const fallbackArticleImage = ansiedadImage;

export type ArticleImageFormat = 'avif' | 'webp' | 'jpg';

export function isPublishedArticle(article: BlogArticle): boolean {
  return article.data.status !== 'draft';
}

export function getPublishedArticles(articles: readonly BlogArticle[]): BlogArticle[] {
  return articles.filter(isPublishedArticle);
}

export async function getArticleImage(
  slug: string,
  width = 1400,
  height = 980,
  format: ArticleImageFormat = 'avif',
  quality = 55,
  position = 'entropy',
): Promise<string> {
  const src = articleImages[slug] ?? fallbackArticleImage;
  const optimized = await getImage({ src, width, height, format, quality, position });

  return optimized.src;
}

export async function getArticleImageSrcSet(
  slug: string,
  widths: number[],
  aspectRatio = 4 / 3,
  format: ArticleImageFormat = 'avif',
  quality = 55,
  position = 'entropy',
): Promise<string> {
  return (
    await Promise.all(
      widths.map(async (width) => {
        const height = Math.round(width / aspectRatio);
        return `${await getArticleImage(slug, width, height, format, quality, position)} ${width}w`;
      }),
    )
  ).join(', ');
}

export function getSortedArticles(articles: readonly BlogArticle[]): BlogArticle[] {
  return [...getPublishedArticles(articles)].sort(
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
