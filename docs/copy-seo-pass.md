# Revisión de copy y SEO — diciembre de 2026

Pasada editorial y técnica sobre todo el sitio. El objetivo fue unificar la voz,
mejorar la claridad y la precisión del lenguaje, reforzar la intención local y
dejar una estructura de contenidos e indexación coherente.

## Copy

- **Voz y tono:** se mantiene la voz cálida y profesional de Lucía, en primera
  persona y con tratamiento de «tú». Se eliminan formulaciones ambiguas,
  repeticiones y promesas que no se pueden sostener.
- **Portada:** nuevo eyebrow («Un espacio para entender lo que te ocurre»),
  entradilla con las áreas principales y ajustes en servicios, sobre mí,
  proceso, primera sesión, blog, FAQ y contacto.
- **Denominaciones unificadas:** «Terapia Cognitivo-Conductual (TCC)»,
  «Terapia de Aceptación y Compromiso (ACT)», «Terapia Focalizada en las
  Emociones (TFE)» y «Terapia de Sistemas de la Familia Interna (IFS)».
- **Tipografía:** comillas angulares («») en todo el cuerpo editorial, ordinal
  «2.ª planta», elipsis y guiones coherentes.
- **FAQ:** se amplía a 15 preguntas, con confidencialidad y cancelación de
  cita, y se reescriben las respuestas para que sean concretas y seguras.
- **Artículos:** se revisan los diez textos, se actualizan entradillas,
  metadatos y `modifiedISO`, y se añaden enlaces internos entre áreas
  relacionadas.

## SEO e indexación

- **Metadatos:** títulos únicos de menos de 60 caracteres y descripciones
  únicas dentro del rango editorial de 70–170 caracteres.
- **Contenido nuevo publicado:** los cuatro artículos de diciembre de 2026
  pasan a `status: published`; sus URLs entran en el sitemap, el RSS, el blog,
  la portada y `llms.txt`.
- **Enlazado interno:** cada artículo enlaza a contenidos relacionados y a
  `/contacto`; el QA comprueba que no haya páginas indexables huérfanas.
- **Datos estructurados:** se mantiene `Person`, `ProfessionalService`,
  `WebSite`, `WebPage`, `BlogPosting`, `BreadcrumbList`, `ItemList` y
  `FAQPage`. `/contacto` añade el `FAQPage` de sus preguntas visibles.
- **Rastreo:** `robots.txt` permite todo y declara el sitemap; `llms.txt`
  enumera las secciones y los diez artículos con su URL.
- **Fechas:** `SITE_ROUTES` usa la fecha real de las páginas legales
  (12 de junio de 2026) y los artículos publicados usan `modifiedISO:
  2026-12-01`.

## Validación

- `bun run check`: 0 errores, 0 avisos, 0 sugerencias.
- `bun run qa`: 17 páginas generadas y 0 incidencias.
- Sitemap: 16 URLs (6 páginas estáticas y 10 artículos).
- RSS: 10 entradas.
- Las cuatro portadas nuevas de Unsplash responden con HTTP 200.

## Pendiente fuera del repositorio

- Revisión clínica final y firma de los cuatro artículos nuevos por Lucía
  Millán Jiménez, si no se ha registrado todavía.
- Solicitar en Google Search Console y Bing Webmaster Tools la inspección de
  la portada, `/blog`, `/contacto` y las diez URLs de artículo.
- Confirmar tarifas, duración, disponibilidad y credenciales antes de añadir
  nuevas afirmaciones o páginas de servicio.
