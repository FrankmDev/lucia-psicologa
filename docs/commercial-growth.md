# Captación y conversión

Revisión de la segunda fase comercial de Lucía Millán Psicología. Auditoría de código y fuentes públicas consultadas el **26 de noviembre de 2026**. No sustituye la revisión profesional ni una auditoría desde las cuentas privadas de Google.

## Decisiones aplicadas

- La portada presenta a Lucía, la atención presencial en Ciudad Real y online, el público adulto, su credencial y un acceso visible para consultar disponibilidad.
- `/contacto` es el centro de conversión para web, redes, artículos y ficha local. Permite reservar en Doctoralia o elegir WhatsApp, teléfono y email.
- El enlace de Doctoralia se presenta como reserva externa porque su perfil muestra calendario, selección de fecha y confirmación. No se simula una reserva propia.
- Los textos y destinos de CTA están centralizados en `src/data/conversion.ts`. «Consultar disponibilidad» lleva a la página de contacto; «Reservar cita en Doctoralia» lleva al calendario externo.
- Se retiró del footer el horario de lunes a viernes, 9:00–20:00. No se ha confirmado y las fuentes públicas consultadas discrepan.
- No se publican importes en la web. La página de contacto dirige al perfil de Doctoralia para consultar el importe publicado y ofrece la posibilidad de confirmarlo antes de reservar.
- El contacto no solicita motivo clínico. No hay formulario, endpoint ni confirmación de envío ficticia.
- Los borradores de servicio en `src/content/services/` permanecen como borradores y fuera del sitemap mientras tengan aprobaciones pendientes.

## Comparativa de la implementación

Revisión estática de la fuente y el diff local. No se usó navegador automatizado ni se generaron capturas; por ello no se afirman mediciones visuales por viewport.

| Área | Antes | Ahora |
| --- | --- | --- |
| Primer viewport | Titular local seguido de «Terapia adaptada a tu medida», tres etiquetas de técnicas/modalidad y CTA a una sección de la portada | H1 «Psicóloga en Ciudad Real y online», descripción de terapia individual para adultos, credencial y matrícula, foto real, dos acciones claras |
| Conversión principal | El CTA de portada dependía del ancla de contacto; el fallback publicado informado por el cliente abría `mailto` | CTA principal lleva al centro `/contacto`; desde allí se accede a calendario real de Doctoralia o a un canal directo |
| Contacto | La fuente local ya contenía un selector de WhatsApp, teléfono, email y dirección, sin ruta explícita de reserva | Añade reserva Doctoralia, detalles prácticos, privacidad, tarifas sin importes no aprobados y FAQ de citas |
| Navegación | Accesos a anclas y contacto mezclados entre páginas | Contacto es una ruta permanente; primera consulta y servicios informativos enlazan de forma descriptiva |
| Operativa publicada | Footer incluía un horario no conciliado | El horario se retira hasta confirmar la diferencia entre horario de consulta, atención y disponibilidad |
| Rendimiento / privacidad | Sitio estático Astro sin analítica detectada | Se mantiene estático, sin widget de terceros, envío de formularios ni nuevos trackers; reserva por enlace |

## Recorridos de decisión

Los pasos cuentan los clics desde la superficie de entrada hasta un canal de acción; no incluyen la selección de fecha dentro de Doctoralia ni la respuesta de Lucía.

| Situación de llegada | Necesidad / duda principal | Confianza disponible y fricción detectada | Recorrido, CTA y pasos |
| --- | --- | --- | --- |
| Busca psicóloga en Ciudad Real | Saber quién atiende, dónde está la consulta y si ve a personas adultas | H1 local, foto, colegiación y dirección reducen incertidumbre; antes, la ubicación y los canales quedaban al final de una portada larga | Portada → «Consultar disponibilidad» → dirección, modalidad o reserva. 2 clics al calendario; 1 a la página de contacto |
| Compara precios | Precio actual por tipo de sesión, modalidad y posibles condiciones | Los importes públicos no coinciden entre el briefing y el perfil actual. Publicarlos sin resolverlo crearía una expectativa incorrecta | Página de contacto → «Ver servicios y precios en Doctoralia» o preguntar antes. 1 clic desde contacto; los importes quedan fuera de la web hasta confirmación |
| Busca terapia online | Si se ofrece a adultos, cómo se accede y qué ocurre después de reservar | La portada y el centro de contacto muestran ambas modalidades; la información técnica se deja para después de elegir | Portada o artículo → contacto → reserva online en Doctoralia. 2 clics; el perfil detalla el acceso a la videollamada |
| Busca ayuda para ansiedad | Si el motivo puede consultarse y qué puede esperar del primer contacto | Hay artículo existente sobre ansiedad; hace falta evitar promesas clínicas y unir contenido con una opción de cita | `/blog/ansiedad-ciudad-real` → contacto contextual → reserva o consulta. 1 clic al contacto desde el artículo; 2 al calendario |
| Busca EMDR | Formación real, adecuación individual y límites del abordaje | El perfil público indica terapia EMDR; la web evita presentarla como solución universal y muestra formación EMDR Nivel I | `/blog/emdr-ciudad-real` y sección de servicios → consulta o reserva. No se promete idoneidad ni resultado |
| Nunca ha acudido a terapia | Si necesita saber qué decir o contar toda su historia | FAQ y artículo de primera consulta explican que puede empezar sin una explicación cerrada y sin relatarlo todo | FAQ/artículo → «Qué esperar de la primera consulta» o contacto. 1 clic al artículo relacionado o a contacto |
| Llega desde Google Maps | Confirmar nombre, dirección, teléfono, modalidad y cómo reservar | Doctoralia ofrece reserva y mapa; no se dispone de acceso autorizado a la ficha de Google para comprobarla o editarla | Ficha → enlace de cita a `/contacto` con UTM, o enlace de cita Doctoralia si se confirma como destino preferido. 1 clic hasta contacto |
| Llega desde Instagram | Saber si es una profesional real y llegar a una acción sin un agregador intermedio | La web ya concentra credencial, servicios y canales; falta que el enlace de perfil use una URL propia etiquetada | Bio → `/contacto?utm_source=instagram...` → reserva o canal. 1 clic a la web y 1 al canal |
| Llega desde un artículo | Entender el tema y decidir si quiere consultar | Ya existen artículos de ansiedad, duelo, EMDR y primera consulta; las llamadas al final no deben ser la única conexión | Enlace contextual y CTA editorial → `/contacto`. 1 clic al contacto, 2 al calendario |
| Quiere reservar directamente | Ver fecha, modalidad y confirmación reales | El perfil de Doctoralia tiene calendario y reserva; un formulario propio o un `mailto` pueden confundirse con una cita | `/contacto` → «Reservar cita en Doctoralia». 1 clic hasta el flujo externo |
| Todavía tiene dudas | Preguntar por precio, cancelación, duración, privacidad o qué sucede después | Los tiempos de respuesta y las condiciones directas no están confirmados | Página de contacto → preguntas breves → teléfono, email o WhatsApp. 1 clic al canal elegido |

## Propuesta de valor y CTA

**Copy principal implementado**

> Psicóloga en Ciudad Real y online.<br>
> Terapia psicológica individual para adultos. Un enfoque integrador para dificultades emocionales, ansiedad, duelo y experiencias de trauma.<br>
> Psicóloga general sanitaria · Colegiada CM03673.

El H1 conserva la intención local y añade la modalidad online. La descripción evita prometer resultados y no presenta la formación EMDR Nivel I como especialidad clínica. La fotografía procede del activo local ya usado en la página profesional.

| Intención | Texto | Destino |
| --- | --- | --- |
| Alta, consultar | Consultar disponibilidad | `/contacto` |
| Alta, reservar | Reservar cita en Doctoralia | Perfil con calendario de reserva |
| Intermedia | Escribir por WhatsApp / llamar / enviar un email | Canal elegido |
| Informativa | Conocer a Lucía | `/#sobre-mi` |
| Informativa | Qué esperar de la primera consulta | Artículo existente |
| Informativa | Ver opiniones en Doctoralia | Ancla pública de opiniones |
| Autoridad | Consultar el directorio del COPCLM | Buscador público oficial |

La palabra «reservar» solo se usa para el calendario externo; el contacto directo se describe como consulta de disponibilidad, no como cita confirmada.

## Mapa de intención de búsqueda y páginas

Hipótesis pendientes de validación en Search Console. No se dispone aquí de consultas, impresiones, posición media, CTR ni conversiones reales.

| Tipo | Consultas de referencia | URL asignada | Estado / siguiente paso |
| --- | --- | --- | --- |
| Marca | Lucía Millán Psicología; Lucía Millán psicóloga | `/` | Portada y datos profesionales |
| Marca / reserva | Lucía Millán cita; reservar Lucía Millán | `/contacto` y perfil Doctoralia | Centro de contacto con enlace al calendario |
| Local | Psicóloga Ciudad Real; psicóloga privada Ciudad Real; psicóloga para adultos Ciudad Real | `/` | Intención principal de la portada |
| Servicio local | Terapia psicológica Ciudad Real; terapia individual Ciudad Real | `/` | La portada cubre la oferta general; la página específica sigue en borrador |
| Servicio online | Terapia online adultos; psicóloga online | `/` y `/contacto` | Modalidad en portada; instrucciones prácticas en contacto |
| Problema | Psicóloga ansiedad Ciudad Real | `/blog/ansiedad-ciudad-real` | Intención informativa existente; página de servicio separada pendiente de aprobación |
| Problema | Terapia duelo Ciudad Real | `/blog/duelo-perdida-ciudad-real` | Información existente; enlazar a contacto solo donde aporte |
| Precio | Psicóloga Ciudad Real precio; primera consulta psicología Ciudad Real | `/contacto#tarifas` | Sin importes propios hasta conciliación y aprobación |
| EMDR / trauma | Terapia EMDR Ciudad Real; psicóloga trauma Ciudad Real | `/blog/emdr-ciudad-real` | Contenido existente; servicio comercial específico pendiente de revisión profesional |
| Primera consulta | Qué pasa en la primera sesión; cómo elegir psicóloga | `/blog/primera-consulta-ciudad-real` | Intención ya cubierta; actualizar antes de crear otra URL |
| Pareja | Terapia de pareja Ciudad Real | Sin URL propia | Doctoralia muestra un servicio y precio, pero Lucía debe confirmar que sigue prestándolo antes de publicarlo |
| Divulgativa | Mindfulness, autoestima, duelo, EMDR | Artículos existentes en `/blog/` | Mantener intención informativa, evitar duplicar páginas de servicio |

**Prevención de canibalización:** la portada es la página de servicio local general; cada artículo conserva una intención informativa concreta; `/contacto` resuelve reserva, tarifas y dudas prácticas. Las tres páginas en `src/content/services/` siguen en borrador hasta validar alcance, modalidad, disponibilidad, duración, tarifas y credenciales.

## Benchmark público local

Muestra de consultas, perfiles y páginas públicas, revisada el 26-11-2026. Los precios y servicios pueden cambiar; no se compararon posiciones de Google ni volúmenes de búsqueda. Los recorridos móviles y las fichas privadas de GBP no se pudieron inspeccionar desde una sesión de navegador.

| Consulta / plataforma | Oferta y precio visible en las fuentes consultadas | CTA y aprendizaje aplicable |
| --- | --- | --- |
| [Lola Díaz Psicología](https://www.psicologialoladiaz.com/) | Presencial y online; la web pública indica 60 min, 50 € individual y 40 € online | Información de tarifas y contacto en una misma web. Oportunidad para Lucía: ofrecer un calendario de reserva que cierre la acción sin depender de un formulario |
| [Ángela Peco Psicología](https://angelapecopsicologia.com/) y [tarifas](https://angelapecopsicologia.com/tarifas/) | Catálogo amplio de terapia individual, pareja, familiar, online y otros servicios. La página de tarifas detalla duración y precios por tipo de sesión | Menú muy extenso para quien solo busca terapia individual. Mantener una navegación compacta y priorizar adulto, modalidad y cita |
| [María Laguna Tudela en Doctoralia](https://www.doctoralia.es/psicologo/ciudad-real) | Listado público consultado: primera visita 60 €, online desde 40 €, con varias especialidades | Perfil y reserva dentro de la plataforma. No competir en amplitud de catálogo; destacar con claridad la oferta confirmada de Lucía |
| [Elsa Sánchez Psicóloga](https://elsasanchezpsicologa.com/) | Web enfocada en Ciudad Real y online, con CTA de primera sesión; Doctoralia/directorios muestran precios de 50 € primera visita y 55 € online | Mensaje de modalidad claro y contacto visible. Confirmar precios antes de cualquier comparación pública |
| [Ana Belén Sánchez-Medina en Doctoralia](https://www.doctoralia.es/ana-belen-sanchez-medina-calderon/psicologo-psicologo-infantil/ciudad-real) | Presencial y online; el listado de la plataforma consultado muestra consultas en torno a 60 € | Perfil, disponibilidad y reserva en una plataforma. Reforzar un enlace visible a reserva en el sitio de Lucía |
| [Alba Antequera Psicología](https://albaantequerapsicologia.es/) | Web propia presenta consulta presencial y online; 60 € individual de 60 min y tarifas de pareja separadas | Contenido comercial muy explícito y tarifas accesibles. Para Lucía, el primer paso es resolver su propio cuadro de precios, no copiarlo |
| [Grupo VOLMAE / listados de Doctoralia en Ciudad Real](https://www.doctoralia.es/psicologo/ciudad-real) | Oferta de equipo y numerosos perfiles; el listado muestra una primera visita de 55 € para el centro | Los directorios concentran variedad, disponibilidad y opiniones. Diferenciar la consulta individual con identidad profesional clara y reserva directa |
| [Doctoralia, psicólogos en Ciudad Real](https://www.doctoralia.es/psicologo/ciudad-real) | Comparador de profesionales, modalidad, calendario, opiniones y precios. El perfil de Lucía permite reserva en calendario | Es un competidor de descubrimiento y también un canal útil de conversión; mantener el perfil coherente con la web |

### Datos públicos de Doctoralia de Lucía que requieren conciliación

El perfil consultado presenta calendario para reservar online, avisos/confirmación y enlace a opiniones públicas. En la consulta del 26-11-2026 muestra **55 € para terapia individual, 55 € para consulta online y 65 € para terapia de pareja**. El briefing de esta fase citaba como referencia **50 €, 55 € y 60 €**, respectivamente. No se ha asumido cuál de las dos fuentes es la tarifa aprobada y no se copia ningún importe a la web.

Fuentes: [perfil de Lucía en Doctoralia](https://www.doctoralia.es/lucia-millan-jimenez/psicologo/ciudad-real), [directorio COPCLM](https://www.copclm.com/busqueda/). Las opiniones se enlazan, pero no se reproducen, resumen ni convierten en promesas.

## Google Business Profile

No hay acceso autorizado a la consola de propietario/administrador, por tanto no se modificó la ficha. Una búsqueda pública/local consultada devolvió nombre, categoría «Psychologist», dirección C. de Toledo, 8, teléfono +34 722 53 59 14 y horarios de lunes a viernes 10:00–14:00 y 17:00–20:00. Es una referencia de terceros, no una comprobación en la consola de Google.

El horario visible anteriormente en el footer del sitio era lunes a viernes, 9:00–20:00; el usuario también indicó un plazo de respuesta de 24–48 horas. Ambos datos requieren confirmación. No se publican en esta implementación.

**Checklist para la cuenta autorizada**

- [ ] Confirmar que el nombre de ficha coincide con «Lucía Millán Psicología» y no añadir palabras clave artificiales.
- [ ] Confirmar categoría principal y secundarias pertinentes.
- [ ] Confirmar dirección completa, planta, teléfono, horarios de atención y si son distintos del horario de consulta.
- [ ] Conciliar modalidad online, servicios, perfil y tarifas con Doctoralia y con esta web.
- [ ] Revisar fotos reales autorizadas, enlace a web y enlace de reserva.
- [ ] Usar como web principal `/contacto` y, si el campo permite enlace de cita, el perfil/flujo de Doctoralia.
- [ ] No crear duplicados ni pedir reseñas a cambio de incentivos.

**Descripción propuesta para aprobación**

> Consulta de psicología general sanitaria de Lucía Millán Jiménez en Ciudad Real. Terapia individual para personas adultas, con atención presencial y online desde un enfoque integrador. Colegiada CM03673. Consulta disponibilidad o reserva una cita online.

Validar cada dato y el texto con Lucía antes de guardar. Añadir «formación en trauma y EMDR Nivel I» únicamente si ella aprueba esa formulación para GBP.

**Servicios propuestos para revisar:** terapia individual presencial en Ciudad Real; terapia psicológica online para personas adultas; primera consulta. No añadir terapia de pareja hasta confirmación expresa.

**UTM genéricas:** enlazar la ficha a `https://luciamillanpsicologia.es/contacto?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=website` y la acción de cita, si la ficha lo permite, al perfil de Doctoralia etiquetado con `utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=appointment`. No añadir correo, teléfono, motivo de consulta, servicio clínico ni otro identificador.

## Mensajes iniciales y operación

No prometer un plazo de respuesta hasta que Lucía confirme su operativa. El calendario de Doctoralia puede confirmar una reserva directamente; los mensajes por canales propios necesitan respuesta humana.

**WhatsApp**

> Hola, Lucía. He visto tu web y quería consultar disponibilidad para una primera sesión. ¿Podrías indicarme las opciones de modalidad y la tarifa vigente? Gracias.

**Email**

> Asunto: Consulta de disponibilidad<br>
> Hola, Lucía. Quería preguntar por la disponibilidad para una primera sesión y confirmar la modalidad y la tarifa. No hace falta que incluya aquí información clínica. Gracias.

Recorrido que debe mantenerse en la operativa: visita → elección de Doctoralia o canal directo → respuesta/disponibilidad, si procede → cita confirmada → primera sesión realizada. El recuento comercial debe ser agregado; FRN.Q no recibe mensajes, nombres ni historiales clínicos.

## Prioridades y plan de 90 días

| Prioridad | Mejora | Impacto / evidencia | Dependencia o aprobación |
| --- | --- | --- | --- |
| P0 | Reserva real, página de contacto y CTAs honestos | Alto; perfil público confirma calendario y el sitio necesitaba un destino comercial claro | Lucía debe comprobar que Doctoralia sigue siendo el canal de reserva preferido |
| P0 | Oferta y datos prácticos visibles | Alto; modalidad, público, duración y credencial resuelven preguntas iniciales | Confirmar que siguen vigentes atención, duración y dirección |
| P0 | Retirar precio/horario/plazo no conciliados | Alto; fuentes públicas muestran discrepancias | Confirmar precios, horarios y tiempo real de respuesta |
| P1 | Publicar páginas de servicios locales/online | Potencial alto en búsquedas comerciales; borradores existentes | Revisión clínica, alcance, modalidad, tarifas y credenciales |
| P1 | Completar perfil COPCLM, Doctoralia y GBP | Confianza y coherencia local | Acceso y aprobación profesional |
| P1 | Enlazar artículos a servicios y a primera consulta | Reduce salto de contenido informativo a decisión | Revisar copy sanitario existente antes de publicarlo o ampliarlo |
| P2 | Crear contenido comercial adicional | Solo si Search Console y preguntas reales muestran demanda no cubierta | Aprobación profesional del contenido |
| P2 | Medición digital agregada | Permite distinguir clics de solicitudes | Revisión de privacidad, cookies, consentimiento y proveedor |

**Días 0–30:** confirmar tarifa, condiciones, horarios, respuesta, oferta para parejas y perfil Doctoralia; acceder a Search Console/GBP; guardar exportación de baseline; validar destino/UTM de la ficha. Revisar que reservas y canales se reciben correctamente, sin hacer reservas ficticias.

**Días 31–60:** comparar consultas de Search Console, páginas de entrada, visitas/contactos agregados y reservas reales; revisar coherencia web–Doctoralia–GBP. Priorizar mejoras sobre consultas con evidencia, no por posiciones supuestas.

**Días 61–90:** revisar primeras sesiones realizadas y canal declarado de forma agregada; ajustar el contenido y el enlace de cita según fricción observada; registrar incidencias y decidir siguientes páginas solo con aprobación profesional.

## Aprobaciones pendientes de Lucía

- [ ] Tarifas vigentes por sesión y modalidad, diferencia de primera visita, terapia de pareja y vigencia del precio público de Doctoralia.
- [ ] Duración de otras modalidades, si existen.
- [ ] Si se presta terapia de pareja actualmente.
- [ ] Horario de consulta, horario de atención y disponibilidad de citas, distinguiéndolos.
- [ ] Plazo real de respuesta a llamadas, email y WhatsApp.
- [ ] Política de cambios y cancelaciones para citas directas; mantener separadas las condiciones externas de Doctoralia.
- [ ] Formulación pública de formación, técnicas y alcance clínico; formación EMDR Nivel I y trauma.
- [ ] Fotos del despacho/entrada: propiedad, autorización, vigencia y utilidad para orientar a pacientes.
- [ ] Confirmar que el enlace actual de Doctoralia es el destino operativo deseado para reservas presenciales y online.
