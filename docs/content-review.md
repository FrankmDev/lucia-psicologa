# Contenidos editoriales: estado y revisión

Actualización de diciembre de 2026. Los cuatro artículos editoriales nuevos se
publicaron el **1 de diciembre de 2026** tras la confirmación del cliente. El
build, el sitemap, el RSS, la portada, `/blog` y `public/llms.txt` ya los
incluyen, y el QA estático los trata como artículos públicos.

El mecanismo `status: draft` sigue disponible en `src/content/blog/` para
futuros borradores: un artículo en borrador no se genera, no se enlaza y no
aparece en sitemap ni RSS.

## Artículos publicados

| Archivo | Intención editorial | Enlaces internos principales | Fuentes |
| --- | --- | --- | --- |
| `como-saber-si-necesito-ir-al-psicologo.md` | Decidir si consultar cuando no hay un diagnóstico claro | Ansiedad, primera consulta, estrés laboral, contacto | OMS, APA, NHS Talking Therapies |
| `estres-laboral-agotamiento-emocional.md` | Reconocer estrés sostenido y agotamiento en el trabajo | Ansiedad, pensamientos repetitivos, mindfulness, contacto | OMS, NHS, NIMH |
| `limites-sin-culpa.md` | Expresar límites y entender la culpa | Autoestima, ansiedad, primera consulta, contacto | APA Dictionary, NHS |
| `pensamientos-repetitivos.md` | Entender la rumiación y salir del bucle | Ansiedad, mindfulness, estrés laboral, contacto | APA Dictionary, NHS, NIMH, OMS |

Los seis artículos anteriores también se revisaron en esta pasada: se
actualizaron `modifiedISO`, metadatos, entradillas y enlaces internos, y se
unificó la tipografía de comillas y la denominación de los enfoques
terapéuticos.

## Enlazado interno aplicado

- Ansiedad: `/blog/ansiedad-ciudad-real`.
- Trauma y EMDR: `/blog/emdr-ciudad-real`.
- Duelo: `/blog/duelo-perdida-ciudad-real`.
- Autoestima y límites: `/blog/autoestima-ciudad-real` y `/blog/limites-sin-culpa`.
- Regulación emocional: `/blog/mindfulness-regulacion-ciudad-real`.
- Primera consulta: `/blog/primera-consulta-ciudad-real`.
- Estrés: `/blog/estres-laboral-agotamiento-emocional`.
- Rumiación: `/blog/pensamientos-repetitivos`.
- Conversión: `/contacto` y perfil de Doctoralia mediante `ACTIONS`.

## Revisiones de mantenimiento

- [ ] Revisión clínica final y firma de los cuatro artículos nuevos por Lucía Millán Jiménez, si no se ha registrado todavía.
- [ ] Verificar periódicamente que las fuentes enlazadas siguen accesibles y actualizadas.
- [ ] Mantener actualizados `modifiedISO`, sitemap, RSS y `llms.txt` con cada edición.
- [ ] Revisar portada, texto alternativo y encuadre de las imágenes de Unsplash.
- [ ] Confirmar cualquier dato profesional, tarifa o condición antes de publicarlo.

## Criterio de canibalización

- La portada y `/contacto` conservan la intención comercial y local.
- Los artículos mantienen una intención informativa propia.
- No se crean páginas de servicio nuevas ni se duplican URLs.
- Las páginas de `src/content/services/` siguen en borrador y fuera del sitemap hasta contar con aprobación.
