# Refinamiento visual y de conversión — diciembre 2026

Actualización incremental sobre la identidad «Organic Editorial» existente.
No se ha cambiado la paleta, la tipografía ni la arquitectura general de URLs.

## Cambios de portada

- Hero: halo cálido detrás del titular, entrada escalonada más delicada, enlace
  discreto a Doctoralia y ajustes específicos para móvil y alturas cortas.
- Nueva sección `#en-que-puedo-ayudarte`: cinco ámbitos de intervención
  respaldados por contenido existente, con enlaces a los artículos publicados.
  Sustituye y amplía el antiguo bloque «Cuando algo pesa».
- `#servicios`: se retira el bloque duplicado, se suavizan sombras y se añade
  una ruta directa de reserva en Doctoralia.
- `#que-podemos-trabajar`: se reformula como «Lo que puedes encontrar en
  terapia» para diferenciarlo de los ámbitos de intervención. Las tarjetas
  pasan a entradas editoriales planas, sin sombra ni borde lateral grueso.
- `#proceso`: se mantiene la secuencia de cuatro pasos, pero sin cajas ni
  sombras; el peso visual recae en la línea y los números.
- Nueva sección `#tu-primera-sesion`: tres pasos prácticos con una composición
  editorial sin tarjetas, CTA a Doctoralia y consulta de disponibilidad.
- `#preguntas-frecuentes`: se amplía a 13 preguntas, se eliminan duplicidades y
  se añade un cierre hacia contacto.
- `/blog`: portada editorial con artículo destacado, índice de lecturas y banda
  de contacto. Se conservan todas las URLs.
- Artículos: lectura a dos columnas en escritorio con resumen pegajoso, hasta
  tres artículos relacionados, enlaces de vuelta y CTA final.
- 404 y páginas legales: fondo cálido con matices, mejor contraste del texto
  introductorio y acciones con foco/hover coherentes.
- `llms.txt`: se añaden las nuevas secciones de la portada.

## Pulido final (rendimiento y detalle)

- **Imágenes locales**: las diez portadas del blog y la imagen de servicios
  pasan de Unsplash a `src/assets`. Astro genera AVIF optimizado en build, con
  `position: entropy` para conservar el encuadre anterior. Ya no hay peticiones
  a `images.unsplash.com` en producción.
- **Peso**: las portadas de 1800×1200 quedan en 208–320 KB (antes 249–676 KB en
  WebP) y las tarjetas de la portada en 27–107 KB cada una. La imagen de
  servicios baja a 46 KB. El hero sirve 151/221/298 KB según viewport (antes
  601 KB en 1920). Los JPEG sociales se generan a calidad 72 y el `og:image` de
  artículo pasa a 1200×630.
- **Fuentes**: preload de los dos woff2 variables autoalojados, sin cargar las
  itálicas que no se usan.
- **Contraste AA**: CTA sólidos y etiquetas verdes pasan de 3.85–4.41:1 a
  4.91–6.24:1 sobre sus fondos.
- **JSON-LD**: `hasMap` en `ProfessionalService` y `knowsLanguage` en `Person`.
- **Copy**: se reducen las repeticiones de «espacio» y del aviso de información
  clínica, y se unifica el sufijo de los títulos legales con «| Lucía Millán».
- **Interacción**: parallax con lecturas agrupadas y spotlight por `transform`
  para evitar layout por frame; `will-change` de las luces ambientales limitado
  a puntero fino.


## Accesibilidad y rendimiento

- Se mantienen los `alt`, dimensiones explícitas, `srcset` y `sizes` de las
  imágenes.
- Las animaciones nuevas respetan `prefers-reduced-motion`.
- Los controles existentes conservan foco visible y áreas táctiles.
- No se han añadido dependencias, trackers, formularios ni pop-ups.
- El mecanismo de borradores se mantiene para futuros artículos; los cuatro artículos editoriales de diciembre de 2026 ya están publicados y validados por el QA.

## Validación

- `bun run check`: 0 errores, 0 avisos, 0 sugerencias.
- `bun run qa`: build correcto y QA estática sin incidencias.
- Comprobación HTTP de `/`, `/contacto`, `/blog`, un artículo publicado,
  `/sitemap.xml` y `/rss.xml`: 200. Los cuatro artículos nuevos generan su ruta propia y aparecen en sitemap y RSS.
- No se generaron capturas automatizadas en este entorno; la revisión visual se
  ha hecho sobre la implementación y el HTML construido.

## Pulir (tercera pasada: movimiento y detalle)

- **Stagger real**: las animaciones de entrada usan ahora `animation-delay:
  var(--motion-delay)`. Los elementos llevaban `transition-delay` en línea, que
  no afecta a las animaciones CSS (el stagger no existía) y además retrasaba
  los hover de tarjetas y puntos EMDR hasta 340ms. Corregido en FAQ, tarjetas
  del blog, ámbitos, primera sesión, tarjetas de «Lo que puedes encontrar» y
  puntos EMDR; el índice de `/blog` gana entrada escalonada.
- **Sin propiedades de layout animadas**: los adornos de línea que crecían con
  `width` ahora usan `transform: scaleX` (compositing).
- **`transition: all` eliminado** de los 7 interactivos que lo usaban (botones
  base, hero, nav, footer); propiedades explícitas.
- **Detalle óptico**: ordinales de los ámbitos alineados al tamaño y
  interlección de su titular; enlace «leer» anclado a la línea del titular;
  numeral 404 bajo el techo de 6rem; hover de gradiente decorativo con la
  curva orgánica del sistema.
- Verificado: `check` 0/0/0, `qa` 13 páginas 0 incidencias, `--motion-delay`
  presente en el HTML construido, sin `transition: all` ni `width` animadas,
  orden de encabezados e IDs correctos.

## Pulir (segunda pasada, diciembre 2026)

Contraste verificado por cálculo WCAG y corregido donde fallaba:

- Texto teñido por hue en los ámbitos de intervención y en las tarjetas de
  «Lo que puedes encontrar en terapia»: de 1.9:1 a ≥4.5:1 con el patrón
  `color-mix` que ya usa la sección de enfoques.
- Meta texto del artículo (breadcrumb, fecha, byline, fuentes, relacionados,
  citas): de ~2.5–4.2:1 a los tokens `--color-text-muted` / `--color-text-secondary`.
- Enlaces de navegación al hacer scroll y meta del menú móvil: al token muted.
- Nota de reserva del hero y etiqueta destacada del blog: más contraste sobre
  imagen, con variante para `prefers-reduced-transparency`.
- Hover del botón principal del artículo: de `taupe-dark` (4.2:1) a `ink-soft`.

Sistema y limpieza:

- Tokens nuevos `--grad-accent`, `--grad-accent-hover`, `--shadow-accent` y
  `--shadow-accent-lift`; los CTA del mismo family comparten superficie y
  elevación (sombra en reposo mínima, lift en hover, según la regla
  Flat-By-Default de DESIGN.md).
- Eliminada la invalidación redundante de `qt-card__label/__num` en la portada.
- Eliminados los componentes huérfanos `CuandoPesa` y `NumberedEditorialCard`.
- Áreas táctiles de enlaces secundarios a ≥44px (44px enlaces de contacto del
  artículo, «Consultar disponibilidad» de la primera sesión, nota del hero).
- Foco visible en el hero con contorno claro sobre fondo oscuro.
- Ancho de línea del cuerpo del artículo limitado a 72ch.
- Orden de encabezados y unicidad de IDs verificados en el HTML construido.
