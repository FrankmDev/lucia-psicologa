# Lucía Millán Jiménez — Psicología

Sitio estático de Lucía Millán Jiménez, psicóloga general sanitaria en Ciudad Real, construido con Astro.

## Stack

- Astro 7 con salida estática.
- Colecciones Astro tipadas para artículos y borradores internos de servicios.
- TypeScript en modo estricto y validación con `astro check`.
- CSS nativo, estilos encapsulados por componente y tokens globales.
- Fuentes autoalojadas mediante la API de fuentes de Astro.
- Imágenes locales optimizadas con `astro:assets`.
- Bun como único gestor de paquetes.

## Comandos

```bash
bun install       # Instalar dependencias
bun run dev       # Servidor de desarrollo
bun run check     # Validar Astro y TypeScript
bun run build     # Generar el sitio en dist/
bun run qa        # Ejecutar tipos, build y validación del HTML generado
bun run preview   # Previsualizar el build
```

## Estructura

```text
src/
├── assets/       # Imágenes y vídeo procesados por Astro
├── components/   # Secciones de página y componentes compartidos
│   └── ui/       # Primitivas visuales reutilizables
├── content/      # Artículos publicados y borradores tipados no enrutados
├── data/         # Contenido estructurado y datos globales
├── layouts/      # Layout principal y layout de páginas legales
├── pages/        # Rutas de Astro
└── styles/       # Tokens y estilos globales
scripts/           # Validaciones automatizadas del build
```

Las rutas principales se generan desde `src/pages/`. La portada compone sus secciones en `src/pages/index.astro`; los artículos del blog viven en `src/content/blog/` y se consultan como colección tipada. Las utilidades de imagen y ordenación están en `src/data/blog.ts`; los datos compartidos del sitio se mantienen en `src/data/site.ts`. Las portadas se alojan en `src/assets/blog/` y se declaran en el mapa `articleImages` de `src/data/blog.ts`: al añadir un artículo nuevo, importa su imagen ahí para que Astro genere el AVIF y el `srcset`.

Los artículos con `status: draft` permanecen en `src/content/blog/` pero no se generan, no se enlazan y no aparecen en sitemap ni RSS. El mecanismo sigue disponible para futuros borradores; los cuatro artículos editoriales de diciembre de 2026 ya están publicados y validados por el QA. Las revisiones pendientes se documentan en `docs/content-review.md`.

Los borradores de páginas de servicio están en `src/content/services/`, validados por el esquema `servicePages` de `src/content.config.ts`. No existe una ruta que los genere: no se publican ni entran en el sitemap hasta contar con aprobación.

## SEO e indexación

- `src/layouts/Layout.astro` centraliza title, description, canonical, robots, Open Graph, Twitter y JSON-LD.
- `src/data/site.ts` contiene la entidad profesional y el inventario de rutas indexables.
- `src/pages/sitemap.xml.ts` genera el sitemap con canonicals y fechas de modificación reales.
- `src/pages/rss.xml.ts` publica el feed del blog.
- `public/robots.txt` declara el sitemap y `public/llms.txt` resume el contenido para sistemas de respuesta.
- `bun run qa` comprueba metadatos únicos, H1, canonicals, robots, JSON-LD, enlaces internos y correspondencia completa con el sitemap.

## Contacto y aprobaciones

- No se activa un formulario mientras no haya un endpoint público revisado. El primer contacto se hace por WhatsApp, teléfono o email; el sitio no recoge el contenido de esos mensajes.
- No publicar páginas de servicios, tarifas ni afirmaciones clínicas nuevas sin aprobación de Lucía. Los cuatro artículos editoriales de diciembre de 2026 se publicaron tras la confirmación del cliente; cualquier cambio clínico posterior debe revisarse con Lucía.
- Mantener actualizados `public/llms.txt`, el sitemap y el RSS cuando se añada o modifique un artículo.
- Antes de publicar, confirmar: duración y frecuencia de sesiones, disponibilidad y plazo de respuesta, tarifas (incluida la discrepancia con el precio que figura en Doctoralia), prioridad del canal Doctoralia, credenciales/formación EMDR y datos biográficos.
- Revisar también la política de privacidad y las afirmaciones clínicas existentes con Lucía y asesoría pertinente.
- Lighthouse y comparativas visuales no se han medido en esta sesión; no se atribuyen resultados a esos indicadores.

Para verificar el dominio, copia `.env.example` a `.env` y añade los tokens facilitados por Google Search Console y Bing Webmaster Tools. El layout solo publica las etiquetas de verificación cuando existe un valor real. Después del despliegue, registra `https://luciamillanpsicologia.es/sitemap.xml` en ambas herramientas y solicita la inspección de la portada, `/blog` y los artículos prioritarios.

## Convenciones

- Mantener los assets importados dentro de `src/assets/` para que Astro pueda optimizarlos.
- Reservar `public/` para archivos que deban conservar una URL pública estable.
- Centralizar datos compartidos antes de repetirlos en componentes.
- Ejecutar `bun run qa` antes de publicar.
