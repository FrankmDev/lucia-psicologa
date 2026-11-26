# Medición comercial y seguimiento

Plan de medición agregado para evaluar si la web facilita contactos y primeras consultas sin transmitir información sanitaria a plataformas de analítica o publicidad.

## Estado y baseline

- No se encontró integración de Google Analytics, Tag Manager, Plausible, Matomo o similar en el código revisado.
- No se dispone de acceso a Search Console ni a la cuenta de Google Business Profile.
- No hay una cifra verificada de tráfico, solicitudes, citas confirmadas o primeras sesiones atribuibles a la web.
- Por tanto, la baseline anterior a publicación queda **pendiente**. No se estiman ni completan cifras.

Antes de publicar, guardar en un repositorio privado de Lucía una exportación de los **90 días completos anteriores** desde Search Console, segmentada por consulta, página, dispositivo, impresiones, clics, CTR y posición media. Separar marca y consultas genéricas. Si existen datos de periodos previos, archivarlos también. Obtener el mismo periodo de interacciones y reservas desde las herramientas autorizadas, siempre en agregado.

La fecha de puesta en producción debe registrarse como T0. Este documento no afirma que el código esté desplegado.

## Métricas y definiciones

| Métrica | Definición operativa | Fuente prevista |
| --- | --- | --- |
| Impresiones orgánicas | Veces que una URL apareció en resultados orgánicos | Search Console |
| Clics orgánicos | Clics desde resultados orgánicos, separados marca/genérico y dispositivo | Search Console |
| CTR / posición media | Métricas de Search Console; describen visibilidad, no clientes | Search Console |
| Visitas a páginas comerciales | Sesiones o vistas agregadas de `/contacto` y, tras aprobación, páginas de servicio | Analítica aprobada o logs agregados respetuosos |
| Interacciones de contacto | Clic en reservar, teléfono, email o WhatsApp; un clic no equivale a solicitud | Analítica agregada con revisión de privacidad, o conteo manual |
| Solicitudes recibidas | Consultas nuevas recibidas por Doctoralia y canales directos, contadas sin conservar contenido para el informe | Recuento operativo de Lucía |
| Citas confirmadas | Citas nuevas confirmadas, no solicitudes ni clics | Doctoralia / agenda de Lucía, agregado |
| Primeras sesiones realizadas | Primeras consultas efectivamente realizadas | Registro agregado de Lucía |
| Canal de procedencia | Google orgánico, Google Business Profile, Doctoralia, Instagram, LinkedIn, referencia, otro o desconocido | UTM genérica / pregunta opcional al contacto / memoria operativa |
| Incidencias y cambios | Problemas en enlaces, disponibilidad, copy, privacidad y cambios aplicados | Registro mensual |

### Definiciones de conversión

- **Clic de reserva:** apertura del perfil/flujo de Doctoralia.
- **Solicitud recibida:** un nuevo contacto real recibido por Lucía o una solicitud de cita visible en Doctoralia.
- **Cita confirmada:** una cita con confirmación de reserva.
- **Primera sesión realizada:** la primera consulta efectivamente atendida.

No denominar «conversión» a una visita ni a un clic. Una cita nueva no se atribuye automáticamente a la web: registrar «canal declarado» por separado de «último enlace medido».

## Eventos digitales opcionales

No se implementan en esta fase. Requieren decisión expresa de Lucía, revisión de cookies/consentimiento, responsable, proveedor, retención y contrato de tratamiento.

Si se aprueban, usar solo nombres genéricos:

- `contact_click`
- `booking_click`
- `phone_click`
- `email_click`
- `contact_confirmed`

No adjuntar nombres, correo, teléfono, mensajes, identificadores de pacientes, motivo de consulta, categoría clínica, nombre del artículo, URL/referrer de una página sanitaria, texto libre ni parámetros de sesión. El evento `contact_confirmed` no debe dispararse por pulsar un botón: solo puede ser un recuento posterior agregado de solicitudes realmente recibidas. No enviar eventos de salud a plataformas publicitarias ni activar retargeting.

## Conteo manual de bajo riesgo

Mientras no exista una analítica aprobada:

1. Lucía mantiene un recuento mensual separado de la agenda clínica.
2. Apunta solo cantidades agregadas de solicitudes, citas confirmadas y primeras sesiones realizadas.
3. Clasifica el canal como Google orgánico, Google Business Profile, Doctoralia, Instagram, LinkedIn, referencia, otro o desconocido, si la persona lo indica voluntariamente o la procedencia es clara.
4. No registra nombres, mensajes ni motivos clínicos en esta hoja.
5. FRN.Q recibe solo los totales del informe, no acceso a agenda, mensajes o historias clínicas.

## Plantilla mensual

Copiar una tabla por mes. Completar `No disponible` cuando no se tenga acceso o la fuente no proporcione el dato.

| Campo | Valor |
| --- | --- |
| Mes / fechas | |
| Fecha de publicación (T0) | |
| Impresiones orgánicas, marca / genéricas | |
| Clics orgánicos, marca / genéricos | |
| CTR y posición media por dispositivo | |
| Páginas prioritarias: clics, impresiones y tendencia | |
| Visitas agregadas a páginas comerciales | |
| Clics a Doctoralia / teléfono / email / WhatsApp (si medición aprobada) | |
| Solicitudes nuevas recibidas, total agregado | |
| Citas confirmadas, total agregado | |
| Primeras sesiones realizadas, total agregado | |
| Canal agregado (GBP, orgánico, Doctoralia, social, referencia, otro, desconocido) | |
| Incidencias detectadas | |
| Mejoras realizadas | |
| Próximas tres acciones | |
| Fuente y limitaciones de los datos | |

No incluir nombres, detalles de caso, textos de reseñas ni capturas de conversaciones.

## Revisiones a 30, 60 y 90 días

| Momento | Revisar | Decisión |
| --- | --- | --- |
| 30 días | Rastreo/indexación de `/contacto`, enlaces y errores; primeras consultas de Search Console; reservas/solicitudes agregadas | Corregir fricción comprobable; no sacar conclusiones con muestras pequeñas |
| 60 días | Marca frente a genéricas, dispositivo, páginas con impresiones/clics; canales que generan solicitudes; coherencia Doctoralia y ficha local | Actualizar páginas con demanda observada y corregir discrepancias operativas |
| 90 días | Tendencia frente a baseline, solicitudes → citas confirmadas → primeras sesiones; canal declarado y no atribuido; incidencias | Priorizar trabajo del siguiente trimestre; documentar incertidumbre y factores externos |

Comparar periodos equivalentes y anotar cambios de disponibilidad, precios, perfil de Doctoralia, GBP, estacionalidad, referencias y publicaciones externas. No prometer posiciones, pacientes o rentabilidad.
