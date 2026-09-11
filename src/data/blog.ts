/**
 * Blog articles data — single source of truth.
 * All blog articles are defined here and consumed by
 *  - src/components/BlogSection.astro  (landing page cards)
 *  - src/pages/blog.astro              (blog listing)
 *  - src/pages/blog/[slug].astro       (individual article)
 */

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  categoryLabel: string;
  date: string;
  dateISO: string;
  modifiedISO: string;
  readTime: string;
  excerpt: string;
  imageAlt: string;
  content: string;
  keywords: string[];
  sources: Array<{
    title: string;
    publisher: string;
    url: string;
  }>;
}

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

export const articles: BlogArticle[] = [
  // ════════════════════════════════════════════════════
  // Article 1 — EMDR
  // ════════════════════════════════════════════════════
  {
    slug: 'emdr-ciudad-real',
    title: 'EMDR y trauma: qué es y cómo se trabaja en terapia',
    metaTitle: 'EMDR y trauma en Ciudad Real | Cómo se trabaja',
    metaDescription: 'Qué es el EMDR, para qué se utiliza en trauma, cómo se organiza el proceso y por qué la valoración profesional es importante.',
    category: 'trauma',
    categoryLabel: 'Trauma',
    date: '11 de mayo de 2025',
    dateISO: '2025-05-11',
    modifiedISO: '2026-09-11',
    readTime: '7 min',
    excerpt: 'Una explicación profesional y accesible sobre EMDR, trauma, regulación emocional y preparación antes de iniciar el procesamiento.',
    imageAlt: 'Bosque iluminado entre la niebla, imagen asociada al procesamiento del trauma',
    keywords: ['EMDR y trauma', 'terapia EMDR en Ciudad Real', 'trastorno de estrés postraumático', 'reprocesamiento de recuerdos'],
    sources: [
      {
        title: 'Trastorno de estrés postraumático: tratamiento y EMDR',
        publisher: 'Organización Mundial de la Salud',
        url: 'https://www.who.int/news-room/fact-sheets/detail/post-traumatic-stress-disorder',
      },
      {
        title: 'Intervenciones psicológicas para adultos con TEPT',
        publisher: 'Organización Mundial de la Salud, mhGAP',
        url: 'https://www.who.int/teams/mental-health-and-substance-use/treatment-care/mental-health-gap-action-programme/evidence-centre/conditions-related-to-stress/posttraumatic-stress-disorder-%28ptsd%29--psychological-interventions---adults',
      },
    ],
    content: `
<p class="lead">
  La terapia EMDR es un abordaje estructurado que puede ser útil, especialmente, cuando una experiencia traumática sigue asociándose a miedo, culpa, indefensión, imágenes intrusivas o una fuerte activación corporal. No todas las personas que viven un acontecimiento difícil desarrollan un trastorno de estrés postraumático (TEPT), y una valoración profesional es necesaria para decidir qué tratamiento encaja.
</p>

<p>
  El EMDR no borra recuerdos ni garantiza un resultado concreto. Su objetivo terapéutico habitual es que la persona pueda recordar lo ocurrido con menos malestar y más sensación de seguridad y control, dentro de un proceso adaptado a su historia y a su situación actual.
</p>

<p>
  En este artículo encontrarás una explicación clara de qué es el EMDR, para qué se utiliza con más respaldo, cómo se organiza el proceso y qué conviene tener en cuenta antes de comenzar.
</p>

<h2>¿Qué es la terapia EMDR?</h2>

<p>
  EMDR son las siglas de <em>Eye Movement Desensitization and Reprocessing</em>, que suele traducirse como desensibilización y reprocesamiento por movimientos oculares. Es una psicoterapia con un protocolo estructurado, desarrollada por Francine Shapiro, que combina la atención a un recuerdo o situación objetivo con estimulación bilateral —por ejemplo, movimientos oculares guiados, sonidos alternos o toques alternos—.
</p>

<p>
  La estimulación bilateral forma parte del procedimiento, pero su mecanismo exacto sigue siendo objeto de investigación. No es adecuado presentar el EMDR como una técnica que "repara" el cerebro ni atribuirle cambios cerebrales concretos como explicación necesaria de sus efectos.
</p>

<h3>El modelo PAI: qué significa</h3>

<p>
  El modelo de <strong>Procesamiento Adaptativo de la Información (PAI)</strong> es el marco teórico propio del EMDR. Propone que algunas experiencias pueden quedar almacenadas de una manera que mantiene asociadas emociones, sensaciones, creencias y recuerdos perturbadores. Es un modelo clínico que orienta la intervención; no equivale a una prueba de que exista un "recuerdo congelado" literalmente en el cerebro.
</p>

<h2>¿Para qué se utiliza el EMDR?</h2>

<p>
  La evidencia y las guías clínicas respaldan el uso de intervenciones psicológicas específicas, entre ellas el EMDR, para el TEPT en determinadas personas. También puede considerarse para trabajar recuerdos traumáticos o síntomas relacionados con experiencias adversas, siempre después de valorar el caso y la idoneidad del enfoque. Tener un recuerdo doloroso no implica por sí mismo tener TEPT.
</p>

<ul>
  <li>Recuerdos intrusivos, pesadillas o sensación de revivir un acontecimiento.</li>
  <li>Evitación de lugares, conversaciones o situaciones asociadas a lo ocurrido.</li>
  <li>Alerta, sobresalto, culpa o miedo persistentes después de una experiencia difícil.</li>
  <li>Malestar vinculado a una pérdida traumática u otra experiencia que necesita un abordaje específico.</li>
</ul>

<p>
  El EMDR no es una respuesta universal para la ansiedad, el pánico, las fobias, el duelo o la autoestima. En algunos casos puede formar parte del plan terapéutico; en otros, pueden ser más adecuados la TCC, la ACT, la TFE, el IFS u otros tratamientos. La elección debe partir de una evaluación, no solo del nombre de la técnica.
</p>

<h2>¿Cómo se organiza un proceso de EMDR?</h2>

<p>
  El protocolo EMDR se describe habitualmente en ocho fases. No significa que cada fase corresponda a una sesión ni que exista un número fijo de citas. El ritmo depende de la historia, los recursos, la estabilidad y los objetivos de cada persona.
</p>

<h3>1. Historia, evaluación y planificación</h3>

<p>
  Se explora el motivo de consulta, la historia relevante, los síntomas actuales, los recursos disponibles y las condiciones que podrían influir en el tratamiento. También se acuerdan objetivos y se valora si el EMDR es la mejor opción en ese momento.
</p>

<h3>2. Preparación y estabilización</h3>

<p>
  Antes de trabajar recuerdos difíciles, se explican el procedimiento y las señales a las que prestar atención. Pueden practicarse recursos de orientación, regulación y cierre. Si existe una situación de peligro actual, una inestabilidad importante o faltan recursos suficientes, puede ser necesario priorizar la seguridad y la estabilización antes del reprocesamiento.
</p>

<h3>3–8. Recuerdo objetivo, reprocesamiento, instalación, escaneo, cierre y reevaluación</h3>

<p>
  Cuando procede, se selecciona un objetivo y se atiende a los aspectos que lo acompañan —imagen, pensamientos, emociones y sensaciones corporales— mientras se aplica la estimulación bilateral. Pueden aparecer asociaciones espontáneas, pero no es necesario interpretar cada imagen ni forzar una narración detallada. El terapeuta acompaña el proceso, comprueba el nivel de activación y ayuda a cerrar la sesión de forma segura.
</p>

<p>
  En sesiones posteriores se reevalúa lo trabajado y, cuando corresponde, se fortalece una perspectiva más adaptativa. El objetivo no es sustituir un pensamiento por una frase positiva de manera automática, sino favorecer una valoración de la experiencia que resulte más realista y útil para la persona.
</p>

<h2>¿El EMDR es seguro para todo el mundo?</h2>

<p>
  Ninguna psicoterapia es idéntica para todas las personas. Durante el procesamiento pueden aparecer emociones, recuerdos o sensaciones intensas; por eso el profesional debe observar el ritmo, ofrecer pausas y cerrar la sesión con recursos suficientes. También conviene revisar qué ocurre entre sesiones y ajustar el plan si aparece un aumento relevante del malestar.
</p>

<p>
  La formación específica del profesional es importante, pero no sustituye la evaluación clínica, la supervisión ni el consentimiento informado. Si hay violencia o amenaza en curso, consumo problemático, síntomas disociativos intensos, riesgo para la propia seguridad u otra dificultad relevante, es necesario abordarlo de forma prioritaria y decidir con cuidado el momento y el formato de la intervención.
</p>

<h2>¿Cómo saber si conviene pedir una valoración?</h2>

<p>
  Puede ser útil consultar si, después de una experiencia difícil, notas recuerdos intrusivos, evitación, sobresaltos, pesadillas, desconexión, culpa intensa o una activación que interfiere con el sueño, las relaciones o el trabajo. No necesitas llegar con un diagnóstico ni decidir de antemano que quieres EMDR.
</p>

<p>
  Una primera conversación permite comprender qué está ocurriendo, explicar las alternativas y acordar un objetivo inicial. Si el EMDR no es adecuado en ese momento, se puede plantear otro enfoque o preparar mejor el proceso.
</p>

<p>
  Si buscas orientación psicológica en Ciudad Real y sientes que una experiencia pasada sigue condicionando tu presente, puedes solicitar una primera sesión para valorar tu caso con calma.
</p>

<p>
  <a href="/blog/duelo-perdida-ciudad-real">
    Cuando la experiencia difícil está relacionada con una pérdida, puedes leer también cómo se aborda el duelo y cuándo conviene pedir ayuda.
  </a>
</p>
    
    `
  },

  // ════════════════════════════════════════════════════
  // Article 2 — Duelo
  // ════════════════════════════════════════════════════
  {
    slug: 'duelo-perdida-ciudad-real',
    title: 'Duelo: cuándo pedir ayuda psicológica',
    metaTitle: 'Duelo en Ciudad Real | Cuándo pedir ayuda psicológica',
    metaDescription: 'Cómo puede manifestarse el duelo, cuándo conviene consultar y qué puede trabajarse en terapia sin imponer un calendario.',
    category: 'duelo',
    categoryLabel: 'Duelo',
    date: '11 de mayo de 2025',
    dateISO: '2025-05-11',
    modifiedISO: '2026-09-11',
    readTime: '7 min',
    excerpt: 'No todo duelo sigue el mismo recorrido. Revisamos señales de sufrimiento persistente y formas de trabajarlo en terapia.',
    imageAlt: 'Paisaje de montaña junto a un lago, imagen asociada al proceso de duelo',
    keywords: ['duelo y pérdida', 'terapia de duelo en Ciudad Real', 'duelo prolongado', 'ayuda psicológica por duelo'],
    sources: [
      {
        title: 'Descripciones clínicas y requisitos diagnósticos de la CIE-11',
        publisher: 'Organización Mundial de la Salud',
        url: 'https://www.who.int/publications/i/item/9789240077263',
      },
      {
        title: 'Orientación sobre salud mental tras experiencias traumáticas y pérdidas',
        publisher: 'Organización Mundial de la Salud',
        url: 'https://www.who.int/news-room/detail/06-08-2013-who-releases-guidance-on-mental-health-care-after-trauma',
      },
    ],
    content: `
<p class="lead">
  El duelo es una respuesta humana a una pérdida significativa. Puede incluir tristeza, rabia, culpa, alivio, confusión, cambios en el sueño o dificultad para concentrarse, y no sigue un calendario idéntico para todas las personas. Cuando el dolor interfiere de forma persistente en la vida diaria, pedir una valoración puede ayudar.
</p>

<p>
  No existe una manera única ni una secuencia obligatoria de etapas. El objetivo de la terapia no es olvidar a quien ha muerto ni "superar" la pérdida rápidamente, sino acompañar lo que está ocurriendo, recuperar recursos y encontrar una forma posible de seguir viviendo con la ausencia.
</p>

<p>
  Esta guía explica cómo puede manifestarse el duelo, cuándo conviene consultar y qué puede trabajarse en terapia. La información es general y no permite determinar por sí sola si existe un trastorno.
</p>

<h2>¿Qué es el duelo?</h2>

<p>
  El duelo puede afectar a las emociones, el cuerpo, la atención, las relaciones y la imagen de futuro. Algunas personas lloran mucho; otras sienten bloqueo o no pueden llorar. También puede haber momentos de alivio, enfado o normalidad sin que eso invalide el vínculo ni la pérdida.
</p>

<p>
  Además de la muerte de una persona, puede haber duelo tras una pérdida gestacional, la ruptura de una relación, un cambio importante de salud, una migración forzada, la pérdida de un proyecto o la muerte de un animal de compañía. La intensidad depende de muchos factores: el vínculo, las circunstancias, el apoyo disponible, pérdidas anteriores y la situación actual.
</p>

<h2>Las fases del duelo no son un recorrido obligatorio</h2>

<p>
  El modelo de negación, ira, negociación, depresión y aceptación se asocia a Elisabeth Kübler-Ross, que lo desarrolló originalmente a partir de su trabajo con personas al final de la vida. No describía una secuencia universal para quienes están de duelo. Aplicarlo como un calendario puede hacer que alguien piense que está haciéndolo mal.
</p>

<p>
  En la práctica, el duelo suele fluctuar. Una fecha, una conversación o un lugar pueden reactivar el dolor incluso después de periodos de mayor estabilidad. Estas variaciones no permiten diagnosticar ni descartar nada por sí solas; importa el conjunto de la experiencia y su impacto.
</p>

<h2>¿Cuándo conviene pedir ayuda psicológica?</h2>

<p>
  No hace falta esperar un número concreto de meses. Puede ser razonable consultar cuando el malestar es muy intenso, no disminuye o aumenta, impide atender necesidades básicas, deteriora las relaciones o mantiene una evitación que limita mucho la vida. También si la persona no cuenta con apoyo, la pérdida fue especialmente traumática o aparecen consumo problemático, desesperanza o pensamientos de muerte.
</p>

<ul>
  <li>Dificultad persistente para realizar tareas cotidianas, trabajar, estudiar o cuidar de ti.</li>
  <li>Preocupación o añoranza muy intensas, sensación de no poder aceptar la muerte o desconexión sostenida de la vida.</li>
  <li>Culpa, rabia, imágenes de la muerte o recuerdos de las circunstancias que resultan difíciles de manejar.</li>
  <li>Aislamiento, consumo de alcohol u otras sustancias, insomnio mantenido o empeoramiento del estado de ánimo.</li>
  <li>Ideas de hacerte daño o de no querer seguir viviendo.</li>
</ul>

<p>
  Algunos síntomas físicos pueden estar relacionados con el estrés, pero no conviene atribuirlos automáticamente al duelo. Si hay dolor nuevo, palpitaciones, pérdida de peso, fatiga intensa u otro síntoma persistente, también es aconsejable consultar con un profesional sanitario.
</p>

<h3>Duelo prolongado: un diagnóstico que requiere valoración</h3>

<p>
  La CIE-11 de la OMS y el DSM-5-TR de la APA incluyen el duelo prolongado, aunque sus criterios y umbrales temporales no son idénticos. En términos generales, se considera cuando existe una añoranza o preocupación persistente e intensa por la persona fallecida, junto con un deterioro significativo, más allá de lo esperable según el contexto cultural y el tiempo transcurrido. No se diagnostica solo porque haya pasado seis meses o un año.
</p>

<p>
  Una etiqueta diagnóstica no debe utilizarse para juzgar el duelo ni para que el lector se autodiagnostique. Una evaluación profesional tiene en cuenta el contexto, la historia, la intensidad, el funcionamiento y la seguridad de la persona.
</p>

<h2>¿Cómo se trabaja el duelo en terapia?</h2>

<h3>Un espacio para comprender lo que está pasando</h3>

<p>
  La terapia puede ayudar a poner palabras a la tristeza, la rabia, la culpa, el alivio o el vacío sin imponer una emoción correcta. También permite observar qué momentos son más difíciles y qué apoyos, rutinas y decisiones pueden sostenerte.
</p>

<h3>Adaptación a una vida que ha cambiado</h3>

<p>
  Elaborar una pérdida puede implicar reorganizar rutinas, roles, relaciones y planes. No se trata de reemplazar a la persona ni de dejarla atrás, sino de construir un modo de vincularte con el recuerdo mientras recuperas actividades y fuentes de sentido que ahora pueden necesitar otra forma.
</p>

<h3>Cuando hay circunstancias traumáticas</h3>

<p>
  Si la muerte o la pérdida estuvo acompañada de imágenes intrusivas, miedo intenso o sensación de peligro, puede valorarse un abordaje centrado en el trauma, incluido EMDR cuando está indicado. No toda pérdida necesita esta intervención y no se debe aplicar como respuesta automática al dolor.
</p>

<h2>Pérdidas que reciben poco reconocimiento</h2>

<p>
  Algunas pérdidas no son reconocidas por el entorno o no permiten rituales compartidos: una pérdida gestacional, la muerte de un animal, una ruptura, la pérdida de salud, la migración o el final de un proyecto. Que otras personas no comprendan su impacto no significa que no sea legítimo pedir apoyo.
</p>

<h2>Cuándo buscar apoyo urgente</h2>

<p>
  Si tienes intención de hacerte daño, no puedes mantenerte a salvo o existe una emergencia, contacta con el 112 o acude a urgencias. Si no hay peligro inmediato pero aparecen pensamientos de muerte, coméntalo cuanto antes con un profesional de salud mental y con alguien de confianza.
</p>

<p>
  Si el duelo está interfiriendo en tu vida, puedes solicitar una primera sesión de orientación psicológica en Ciudad Real. Una valoración permite decidir si necesitas acompañamiento, qué objetivos serían realistas y qué enfoque puede ajustarse mejor a ti.
</p>

<p>
  <a href="/blog/emdr-ciudad-real">
    Si la pérdida estuvo acompañada de una experiencia traumática, puedes leer también qué es el EMDR y cómo se valora su uso.
  </a>
</p>
    
    `
  },

  // ════════════════════════════════════════════════════
  // Article 3 — Mindfulness
  // ════════════════════════════════════════════════════
  {
    slug: 'mindfulness-regulacion-ciudad-real',
    title: 'Mindfulness y regulación emocional: usos y límites',
    metaTitle: 'Mindfulness en Ciudad Real | Usos y límites',
    metaDescription: 'Qué es el mindfulness, cómo puede apoyar la regulación emocional y qué precauciones conviene tener en cuenta.',
    category: 'bienestar',
    categoryLabel: 'Bienestar',
    date: '11 de mayo de 2025',
    dateISO: '2025-05-11',
    modifiedISO: '2026-09-11',
    readTime: '6 min',
    excerpt: 'Una mirada profesional al mindfulness como herramienta de regulación emocional, con límites, usos y ejemplos prácticos.',
    imageAlt: 'Mar en calma visto desde la orilla, imagen asociada a la atención plena',
    keywords: ['mindfulness y regulación emocional', 'atención plena', 'ejercicios de regulación emocional', 'mindfulness en Ciudad Real'],
    sources: [
      {
        title: 'Meditación y mindfulness: eficacia y seguridad',
        publisher: 'National Center for Complementary and Integrative Health',
        url: 'https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety',
      },
    ],
    content: `
<p class="lead">
  El mindfulness, o atención plena, puede ayudar a observar pensamientos, emociones y sensaciones con más claridad y menos reacción automática. No consiste en dejar la mente en blanco ni sirve igual para todo el mundo. Es una herramienta que puede complementar, pero no sustituir, una valoración y un tratamiento psicológico cuando existe un problema clínico.
</p>

<p>
  En este artículo encontrarás una explicación práctica de la relación entre mindfulness y regulación emocional, qué se puede esperar de sus ejercicios y qué precauciones conviene tener.
</p>

<h2>¿Qué es el mindfulness?</h2>

<p>
  El mindfulness es una forma de prestar atención al momento presente de manera intencionada y con una actitud abierta, sin convertir cada pensamiento en un hecho ni juzgar automáticamente la experiencia. Puede entrenarse mediante meditación formal, pero también mediante prácticas breves mientras caminas, comes o realizas una tarea cotidiana.
</p>

<p>
  La atención plena no pretende eliminar las emociones. Busca ampliar la capacidad de reconocerlas y responder a ellas con algo más de elección. A veces eso reduce el malestar; otras veces permite comprender mejor una necesidad, un límite o una conducta que conviene revisar.
</p>

<h2>¿Qué relación tiene con la regulación emocional?</h2>

<p>
  Regular una emoción no significa suprimirla ni mantener siempre la calma. Puede implicar identificar qué está ocurriendo, tolerar cierta activación, modificar el contexto, pedir apoyo y elegir una conducta que no empeore la situación. El mindfulness puede contribuir a detectar antes las señales internas y a separar una emoción de la acción inmediata, pero no reemplaza el aprendizaje de otras habilidades.
</p>

<h3>Lo que sabemos y lo que no</h3>

<p>
  La investigación sobre intervenciones basadas en mindfulness encuentra beneficios posibles para el estrés y algunos síntomas de ansiedad o depresión, con resultados variables según la práctica, la persona y la comparación utilizada. No permite prometer cambios cerebrales concretos, una eficacia universal ni un plazo fijo. Las imágenes de neurociencia no convierten por sí solas una práctica en tratamiento suficiente.
</p>

<h2>Prácticas que pueden formar parte de un entrenamiento</h2>

<h3>Atención a la respiración</h3>

<p>
  Puedes observar durante un minuto el movimiento natural de la respiración, sin forzarla ni intentar alcanzar un ritmo determinado. Si concentrarte en respirar aumenta la angustia, deja los ojos abiertos, orienta la atención a los pies y a los objetos de la habitación, o interrumpe el ejercicio.
</p>

<h3>Observación de pensamientos</h3>

<p>
  En ACT se habla de <strong>defusión cognitiva</strong> para describir la posibilidad de observar un pensamiento como un evento mental, no como una orden o una verdad absoluta. Se puede practicar nombrándolo —"estoy teniendo el pensamiento de que..."— y volviendo a la actividad elegida, sin pelearse con la mente.
</p>

<h3>Escaneo corporal</h3>

<p>
  Consiste en recorrer la atención por distintas zonas del cuerpo y describir sensaciones como presión, calor, tensión o cosquilleo. No es necesario encontrar una causa ni cambiar lo que se siente. Puede mejorar la conciencia corporal, aunque para algunas personas atender al cuerpo resulta demasiado intenso al principio.
</p>

<h3>Pausa STOP</h3>

<p>
  Como ejercicio de pausa, puedes detenerte, hacer una respiración cómoda, observar qué sientes y qué necesitas, y elegir el siguiente paso. No garantiza que desaparezca la emoción ni sustituye un plan de seguridad o una intervención profesional cuando hay riesgo.
</p>

<h3>Autocompasión</h3>

<p>
  Las prácticas de autocompasión invitan a reconocer el sufrimiento, recordar que no es una experiencia exclusivamente personal y responder con amabilidad en lugar de añadir autocrítica. No significan justificar cualquier conducta ni renunciar a reparar lo que sea necesario.
</p>

<h2>¿Cuándo puede ser útil practicar mindfulness?</h2>

<p>
  Puede encajar como apoyo para observar la reactividad, mejorar la relación con el estrés o acompañar objetivos terapéuticos concretos. Las prácticas se pueden adaptar a la vida diaria con ejercicios breves, atención durante una actividad o meditación guiada; la duración y la frecuencia deben ser sostenibles, no una prueba de voluntad.
</p>

<p>
  Si tienes ansiedad intensa, trauma, disociación, depresión, dificultades relacionadas con la alimentación o una crisis reciente, conviene comentarlo con un profesional antes de practicar de forma intensiva. La meditación suele tolerarse bien, pero algunas personas experimentan más ansiedad, tristeza, recuerdos intrusivos o desconexión. Si el malestar aumenta, detén la práctica y busca orientación.
</p>

<h2>¿Cuánto tiempo hace falta para notar cambios?</h2>

<p>
  No existe un plazo universal ni una cantidad de minutos que garantice resultados. La respuesta depende del objetivo, el contexto, la práctica y otros factores. La regularidad puede ser más útil que hacer sesiones muy largas de manera ocasional, pero una práctica breve no debe convertirse en una obligación más ni retrasar la consulta cuando el malestar interfiere en tu vida.
</p>

<h2>Mindfulness dentro de un proceso psicológico</h2>

<p>
  El mindfulness puede combinarse con TCC, ACT, TFE, IFS, EMDR u otros enfoques cuando tiene sentido para la persona. No todas las técnicas sirven para todos los problemas: una evaluación permite escoger si conviene entrenar atención, trabajar pensamientos y conductas, procesar emociones, abordar una experiencia traumática o priorizar seguridad y apoyo.
</p>

<p>
  Si buscas aprender herramientas de regulación emocional en Ciudad Real y no sabes por dónde empezar, puedes solicitar una primera sesión para valorar qué práctica, si alguna, encaja con tus objetivos.
</p>

<p>
  <a href="/blog/ansiedad-ciudad-real">
    Si tu principal dificultad es la preocupación, la tensión o el insomnio, puedes leer también cómo reconocer la ansiedad y cuándo pedir ayuda.
  </a>
</p>
    
    `
  },

  // ════════════════════════════════════════════════════
  // Article 4 — Ansiedad
  // ════════════════════════════════════════════════════
  {
    slug: 'ansiedad-ciudad-real',
    title: 'Ansiedad: señales y cuándo pedir ayuda',
    metaTitle: 'Ansiedad en Ciudad Real | Señales y ayuda psicológica',
    metaDescription: 'Señales frecuentes de ansiedad, cuándo conviene consultar y cómo puede valorarse y trabajarse en terapia psicológica.',
    category: 'ansiedad',
    categoryLabel: 'Ansiedad',
    date: '24 de abril de 2025',
    dateISO: '2025-04-24',
    modifiedISO: '2026-09-11',
    readTime: '6 min',
    excerpt: 'Señales frecuentes de ansiedad, criterios para pedir ayuda y cómo puede abordarse en un proceso de terapia individual.',
    imageAlt: 'Campo abierto al amanecer, imagen asociada a reconocer y afrontar la ansiedad',
    keywords: ['síntomas de ansiedad', 'ayuda psicológica para la ansiedad', 'terapia para la ansiedad en Ciudad Real', 'preocupación constante'],
    sources: [
      {
        title: 'Trastornos de ansiedad: síntomas, factores y tratamiento',
        publisher: 'Organización Mundial de la Salud',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/anxiety-disorders',
      },
    ],
    content: `
<p class="lead">
  La ansiedad es una respuesta de alerta que puede ser útil ante una amenaza, una incertidumbre o una exigencia. Se convierte en un problema que conviene valorar cuando es muy intensa, persiste, aparece sin que puedas entenderla o empieza a limitar el sueño, las relaciones, el trabajo, los estudios o las decisiones cotidianas.
</p>

<p>
  No hace falta tener ataques de pánico para pedir ayuda. La ansiedad también puede presentarse como preocupación constante, tensión, irritabilidad, cansancio, molestias digestivas, dificultad para concentrarse o evitación. Estos signos no permiten hacer un diagnóstico por internet, pero sí pueden indicar que merece la pena consultar.
</p>

<h2>¿Qué es la ansiedad?</h2>

<p>
  La ansiedad combina cambios físicos, pensamientos, emociones y conductas de preparación ante una amenaza posible. Puede aumentar la frecuencia cardiaca, la tensión muscular y la atención a señales de peligro. En una situación concreta puede ser una respuesta proporcionada; en otras, se mantiene aunque el peligro haya pasado o anticipa escenarios que quizá no ocurran.
</p>

<p>
  La metáfora de una alarma puede ayudar a entenderlo, siempre que no se use para concluir que la amenaza es imaginaria. Una valoración tiene en cuenta el contexto: no es lo mismo una preocupación ante una situación insegura que un ciclo de miedo y evitación que se activa en contextos cotidianos.
</p>

<h2>Señales frecuentes de ansiedad</h2>

<h3>En el cuerpo</h3>

<ul>
  <li>Tensión muscular, temblor, sudoración o sensación de opresión.</li>
  <li>Palpitaciones, respiración rápida, mareo o molestias digestivas.</li>
  <li>Dificultad para conciliar o mantener el sueño y cansancio durante el día.</li>
</ul>

<h3>En la mente y la conducta</h3>

<ul>
  <li>Preocupación difícil de controlar, anticipación de problemas o necesidad constante de comprobar.</li>
  <li>Problemas de atención, sensación de urgencia o dificultad para tomar decisiones.</li>
  <li>Evitación de lugares, conversaciones, tareas o sensaciones corporales por miedo a sentirse mal.</li>
  <li>Irritabilidad, inquietud o reducción de actividades importantes.</li>
</ul>

<p>
  Una misma señal puede tener causas psicológicas, médicas, farmacológicas o relacionadas con el consumo de sustancias. Por eso, si los síntomas son nuevos, intensos o persistentes, conviene valorar también la salud física y no asumir que todo es ansiedad.
</p>

<h2>¿Cuándo es buen momento para consultar?</h2>

<p>
  No hay una regla de seis meses ni un umbral de sufrimiento que debas alcanzar. Puedes pedir ayuda cuando notas que la ansiedad te hace organizar tu vida alrededor de la evitación, te impide descansar o cumplir tus responsabilidades, afecta a tus relaciones, o te cuesta recuperar tu funcionamiento habitual. Consultar pronto no obliga a iniciar un tratamiento largo: permite entender qué ocurre y decidir con información.
</p>

<p>
  Si tienes dolor torácico nuevo, desmayo, dificultad respiratoria intensa u otro síntoma físico agudo, busca atención médica urgente. Si aparecen ideas de hacerte daño o no puedes mantenerte a salvo, contacta con el 112 o acude a urgencias.
</p>

<h2>¿Cómo puede trabajarse la ansiedad en terapia?</h2>

<p>
  El primer paso es una evaluación compartida: qué síntomas aparecen, en qué situaciones, desde cuándo, qué haces para manejarlos, qué los mantiene y qué apoyos tienes. También se revisan objetivos y, cuando es necesario, se recomienda una valoración médica.
</p>

<p>
  Según el caso, pueden trabajarse la relación entre pensamientos, emociones y conductas desde la <strong>Terapia Cognitivo-Conductual (TCC)</strong>; la flexibilidad psicológica, los valores y la relación con la experiencia desde la <strong>Terapia de Aceptación y Compromiso (ACT)</strong>; o aspectos emocionales y relacionales desde la <strong>Terapia Focalizada en las Emociones (TFE)</strong>. El <strong>IFS</strong> puede utilizarse como un marco para explorar distintas partes o tendencias internas, sin entenderlas como diagnósticos ni como entidades literales. Si existe un trauma concreto, se valora si EMDR u otro tratamiento centrado en trauma es apropiado.
</p>

<p>
  El objetivo no es no sentir ansiedad nunca. Es comprender su función, reducir la interferencia y poder actuar con más margen de elección. Algunas personas necesitan aprender habilidades y modificar patrones; otras necesitan abordar una pérdida, una experiencia traumática, una situación actual difícil o una combinación de factores.
</p>

<h2>Qué puedes hacer mientras buscas orientación</h2>

<ul>
  <li>Observar cuándo aparece la ansiedad y qué ocurre justo antes, sin usar el registro para vigilarte constantemente.</li>
  <li>Mantener, en la medida posible, sueño, alimentación, movimiento y contacto social básicos.</li>
  <li>Reducir la evitación de manera gradual y segura, sin forzarte ni exponerte a situaciones de riesgo.</li>
  <li>Probar una pausa breve o una práctica de atención plena si te resulta reguladora; si aumenta el malestar, detenerla.</li>
</ul>

<p>
  Si la ansiedad está condicionando tu vida, puedes solicitar una primera sesión de orientación psicológica en Ciudad Real para valorar qué necesitas y qué enfoque puede encajar contigo.
</p>

<p>
  <a href="/blog/mindfulness-regulacion-ciudad-real">
    Si buscas ejercicios de atención y regulación, aquí puedes leer qué puede aportar el mindfulness y cuáles son sus límites.
  </a>
</p>
    
    `
  },

  // ════════════════════════════════════════════════════
  // Article 5 — Primera consulta
  // ════════════════════════════════════════════════════
  {
    slug: 'primera-consulta-ciudad-real',
    title: 'Primera consulta de terapia psicológica: qué esperar',
    metaTitle: 'Primera consulta psicológica en Ciudad Real | Qué esperar',
    metaDescription: 'Qué ocurre en una primera consulta psicológica, qué puedes contar, qué preguntas hacer y cómo se acuerdan los siguientes pasos.',
    category: 'terapia',
    categoryLabel: 'Terapia',
    date: '24 de abril de 2025',
    dateISO: '2025-04-24',
    modifiedISO: '2026-09-11',
    readTime: '7 min',
    excerpt: 'Qué puedes esperar en una primera sesión: motivo de consulta, dudas frecuentes, objetivos iniciales y siguientes pasos.',
    imageAlt: 'Camino entre un paisaje natural, imagen asociada al inicio de la terapia',
    keywords: ['primera consulta psicológica', 'cómo es ir al psicólogo', 'terapia psicológica en Ciudad Real', 'empezar terapia'],
    sources: [
      {
        title: 'Código Deontológico del Psicólogo',
        publisher: 'Consejo General de la Psicología de España',
        url: 'https://www.cop.es/index.php?page=CodigoDeontologico',
      },
      {
        title: 'Qué ocurre en una primera cita de terapia psicológica',
        publisher: 'NHS Talking Therapies',
        url: 'https://www.talkworks.dpt.nhs.uk/about-us/what-to-expect-at-your-first-appointment',
      },
    ],
    content: `
<p class="lead">
  En una primera consulta de terapia psicológica se intenta comprender qué te trae, cómo está afectando a tu vida y qué tipo de ayuda puede tener sentido. No necesitas llegar con un diagnóstico, una explicación cerrada ni la capacidad de contarlo todo en una hora.
</p>

<p>
  La primera sesión también sirve para conocer el encuadre de trabajo, resolver dudas y valorar si existe un buen punto de partida para continuar. Esta información es general: la organización concreta, la modalidad y las condiciones de la consulta se acuerdan al reservar.
</p>

<h2>¿Qué ocurre en una primera sesión?</h2>

<h3>1. Motivo de consulta y contexto</h3>

<p>
  Puedes explicar qué te preocupa, desde cuándo, en qué situaciones aparece y qué impacto tiene en el sueño, el cuerpo, las relaciones, el trabajo o los estudios. También puede ser útil comentar qué has probado, qué te ha ayudado aunque sea un poco y qué esperas de la terapia.
</p>

<p>
  No es necesario contar toda tu historia desde el principio. La evaluación se construye de forma gradual y se prioriza la información relevante para tu seguridad y para los objetivos que acordemos.
</p>

<h3>2. Cómo trabajaremos y qué puedes esperar</h3>

<p>
  Se explica el modo de trabajo, la frecuencia orientativa, la comunicación entre sesiones si la hubiera y cómo se revisará el proceso. También puedes preguntar por la confidencialidad, sus límites legales y de seguridad, la protección de tus datos, los honorarios o la posibilidad de adaptar el ritmo.
</p>

<p>
  Una consulta psicológica debe ser un espacio respetuoso, pero eso no significa que se pueda prometer ausencia de incomodidad: hablar de algunos temas puede resultar difícil. Puedes pedir una pausa, decir que no quieres responder algo todavía o señalar que una propuesta no te encaja.
</p>

<h3>3. Objetivos iniciales y siguientes pasos</h3>

<p>
  Con la información disponible se pueden formular objetivos iniciales y decidir qué conviene explorar primero. No es un contrato rígido ni una promesa de resultados. A medida que se comprende mejor el problema, los objetivos y las herramientas pueden ajustarse.
</p>

<h2>¿Hay que saber qué terapia necesitas?</h2>

<p>
  No. La elección del enfoque depende del motivo de consulta, la evaluación, la evidencia disponible, tus preferencias, los recursos actuales y la formación del profesional. En función del caso pueden integrarse diferentes marcos, sin convertirlos en etiquetas para la persona.
</p>

<ul>
  <li><strong>Terapia Cognitivo-Conductual (TCC):</strong> trabaja la relación entre pensamientos, emociones y conductas, y puede incluir aprendizaje de habilidades y cambios graduales.</li>
  <li><strong>Terapia de Aceptación y Compromiso (ACT):</strong> busca aumentar la flexibilidad psicológica y actuar de acuerdo con valores, sin hacer depender la vida de eliminar todo malestar.</li>
  <li><strong>Terapia Focalizada en las Emociones (TFE):</strong> presta atención a cómo se experimentan, expresan y transforman las emociones dentro de una relación terapéutica segura.</li>
  <li><strong>Terapia de Sistemas de la Familia Interna (IFS):</strong> utiliza el lenguaje de las "partes" como un marco experiencial para explorar tendencias internas, conflictos y recursos; no implica que existan personalidades separadas ni permite autodiagnosticarse.</li>
  <li><strong>EMDR:</strong> es un abordaje estructurado que puede valorarse especialmente cuando hay recuerdos traumáticos o síntomas relacionados, después de revisar su idoneidad y preparación.</li>
</ul>

<p>
  Estos enfoques no son intercambiables ni tienen la misma evidencia para todas las dificultades. Una buena práctica consiste en explicar por qué se propone una intervención, qué alternativas existen y cómo se comprobará si está siendo útil.
</p>

<h2>¿Cuánto dura la terapia?</h2>

<p>
  No existe una duración universal. Depende del problema, su intensidad y duración, las circunstancias actuales, los objetivos, los recursos y la respuesta al tratamiento. Algunas consultas se centran en una dificultad concreta; otras requieren un proceso más prolongado. Desconfía de las promesas de resultados garantizados o de plazos cerrados para cualquier persona.
</p>

<p>
  El progreso se revisa con indicadores concretos y con tu experiencia: qué ha cambiado, qué sigue interfiriendo y si el plan continúa teniendo sentido. Si no notas avances o el enfoque no te encaja, es legítimo hablarlo y valorar ajustes, una derivación u otra opinión profesional.
</p>

<h2>¿Qué puedes preparar antes de ir?</h2>

<ul>
  <li>Una frase sencilla sobre qué te ha llevado a pedir ayuda.</li>
  <li>Desde cuándo ocurre y en qué áreas de tu vida notas más impacto.</li>
  <li>Tratamientos, medicación o apoyos que estés utilizando, si procede.</li>
  <li>Preguntas sobre el método de trabajo, la privacidad, la frecuencia y los objetivos.</li>
</ul>

<p>
  No tienes que presentarte de una forma concreta ni tener claro qué decir. La colaboración se construye entre ambas partes y puedes decidir, con la información suficiente, si quieres continuar.
</p>

<h2>Dar el primer paso sin promesas irreales</h2>

<p>
  Pedir una primera consulta no significa que estés obligado a iniciar un proceso ni que hayas fallado por necesitar apoyo. Significa abrir un espacio para entender qué ocurre y qué opciones existen.
</p>

<p>
  Si estás buscando terapia psicológica en Ciudad Real, puedes solicitar una primera sesión y explicar qué te preocupa. A partir de ahí se valorará contigo el siguiente paso más adecuado.
</p>

<p>
  <a href="/blog/ansiedad-ciudad-real">
    Si tu motivo principal es la preocupación, la tensión o el insomnio, puedes consultar también esta guía sobre ansiedad.
  </a>
</p>
    
    `
  },

  // ════════════════════════════════════════════════════
  // Article 6 — Autoestima
  // ════════════════════════════════════════════════════
  {
    slug: 'autoestima-ciudad-real',
    title: 'Autoestima: cómo trabajar la relación contigo',
    metaTitle: 'Autoestima en Ciudad Real | Cómo trabajarla en terapia',
    metaDescription: 'Qué es la autoestima, qué señales pueden indicar una relación difícil contigo y cómo puede trabajarse en terapia.',
    category: 'autoestima',
    categoryLabel: 'Autoestima',
    date: '24 de abril de 2025',
    dateISO: '2025-04-24',
    modifiedISO: '2026-09-11',
    readTime: '6 min',
    excerpt: 'Qué es la autoestima, cómo se manifiesta cuando está dañada y qué se trabaja en terapia para construir una relación más justa contigo.',
    imageAlt: 'Flores silvestres con luz suave, imagen asociada al cuidado de la autoestima',
    keywords: ['autoestima y autocrítica', 'terapia para la autoestima', 'trabajar la autoestima en Ciudad Real', 'perfeccionismo y autoestima'],
    sources: [
      {
        title: 'Definición de autoestima',
        publisher: 'APA Dictionary of Psychology',
        url: 'https://dictionary.apa.org/self-esteem',
      },
    ],
    content: `
<p class="lead">
  La autoestima no es sentirse seguro todo el tiempo ni aprobar cada aspecto de ti. Tiene que ver con la valoración y el trato que te das, especialmente cuando cometes un error, recibes una crítica o atraviesas una etapa difícil. Puede cambiar a lo largo de la vida y trabajarse sin recurrir a afirmaciones que no resultan creíbles.
</p>

<p>
  Si la autocrítica, la comparación o el miedo a equivocarte están limitando tus relaciones, tus estudios, tu trabajo o tus decisiones, una valoración profesional puede ayudar a comprender qué mantiene ese patrón y qué objetivos serían útiles.
</p>

<h2>¿Qué es la autoestima?</h2>

<p>
  La autoestima incluye la forma en que interpretas tus cualidades, límites y experiencias, así como el valor que te concedes como persona. No equivale a arrogancia, optimismo constante ni confianza en todas las situaciones. Puedes sentir inseguridad y, al mismo tiempo, tratarte con respeto y actuar de acuerdo con tus necesidades.
</p>

<p>
  No hay una única causa de una autoestima baja. Pueden influir críticas repetidas, rechazo, violencia, comparación, dificultades de aprendizaje, cambios vitales, problemas de salud, relaciones actuales o una forma muy exigente de evaluar los propios errores. Una explicación clínica debe tener en cuenta la historia concreta, no reducirlo todo a la infancia.
</p>

<h2>Señales de una relación difícil contigo</h2>

<ul>
  <li>Autocrítica intensa ante errores pequeños o dificultad para reconocer logros sin restarles importancia.</li>
  <li>Comparación constante, vergüenza o sensación de no estar a la altura.</li>
  <li>Perfeccionismo, postergación o evitación de oportunidades por miedo a fallar.</li>
  <li>Dificultad para poner límites, pedir lo que necesitas o aceptar un cumplido.</li>
  <li>Dependencia de la aprobación externa o temor persistente a ser rechazado.</li>
  <li>Aislamiento, indecisión o conductas que te alejan de actividades valiosas.</li>
</ul>

<p>
  Estas señales también pueden aparecer en ansiedad, depresión, trauma, problemas relacionales u otras situaciones. No permiten concluir por sí solas que tengas un problema de autoestima ni sustituyen una evaluación.
</p>

<h2>Autoestima, perfeccionismo y límites</h2>

<p>
  A veces el perfeccionismo funciona como una estrategia para evitar la crítica o sentir control; otras veces responde a exigencias reales del entorno. Del mismo modo, decir que sí a todo puede proteger temporalmente de un conflicto, aunque termine generando agotamiento o resentimiento. Explorar la función de estas conductas ayuda más que etiquetarlas como un defecto.
</p>

<p>
  Trabajar los límites no consiste en dejar de tener en cuenta a los demás. Consiste en poder expresar preferencias, necesidades y un no sin asumir automáticamente que eso te convierte en una mala persona. La respuesta del entorno no siempre será positiva, y la terapia no puede garantizar que los demás cambien.
</p>

<h2>¿Cómo puede trabajarse la autoestima en terapia?</h2>

<h3>Identificar la autocrítica y sus efectos</h3>

<p>
  Se observa qué te dices, en qué situaciones aparece, qué emoción genera y qué haces después. Diferenciar una evaluación concreta —"esta tarea no salió como quería"— de una conclusión global —"soy un fracaso"— permite revisar el patrón sin negar los errores reales.
</p>

<h3>Revisar creencias con información equilibrada</h3>

<p>
  Desde la TCC se pueden examinar las pruebas a favor y en contra de una interpretación, detectar sesgos de atención y ensayar conductas nuevas. El objetivo no es fabricar una imagen positiva, sino construir una valoración más precisa, flexible y completa.
</p>

<h3>Practicar un trato menos punitivo</h3>

<p>
  La autocompasión no significa conformarse ni evitar responsabilidades. Consiste en responder a la dificultad con comprensión, humanidad y disposición a reparar. Para algunas personas, este trabajo se integra con ACT, TFE u otros enfoques que ayudan a relacionarse de otra manera con emociones exigentes.
</p>

<h3>Tomar decisiones y actuar con más autonomía</h3>

<p>
  La autoestima no se fortalece solo pensando distinto. También se construye mediante experiencias repetidas de pedir, elegir, poner límites, tolerar la desaprobación y comprobar qué ocurre cuando actúas en línea con tus valores. Estos pasos se ajustan al ritmo y a la seguridad de cada persona.
</p>

<h2>Cuándo pedir ayuda</h2>

<p>
  Puede ser buen momento para consultar si la autocrítica, la vergüenza o el miedo al rechazo llevan tiempo condicionando tus decisiones, si afectan a tus relaciones o si se acompañan de tristeza intensa, ansiedad, aislamiento o conductas de riesgo. No necesitas esperar a sentirte "preparado" ni demostrar que el problema es suficientemente grave.
</p>

<p>
  Si buscas trabajar tu relación contigo en Ciudad Real, puedes solicitar una primera sesión para valorar qué está ocurriendo y qué objetivos tendrían sentido. El proceso debe ser colaborativo y revisable, no una promesa de convertirte en otra persona.
</p>

<p>
  <a href="/blog/primera-consulta-ciudad-real">
    Si tienes dudas sobre cómo empezar, puedes leer qué esperar de una primera consulta de terapia psicológica.
  </a>
</p>
    
    `
  },
];

const byNewest = (a: BlogArticle, b: BlogArticle) =>
  new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime();

export function getSortedArticles(): BlogArticle[] {
  return [...articles].sort(byNewest);
}

/**
 * Get all articles except one
 */
export function getRelatedArticles(excludeSlug: string, limit = 2): BlogArticle[] {
  return getSortedArticles()
    .filter(a => a.slug !== excludeSlug)
    .slice(0, limit);
}

/**
 * Get latest articles (for landing page)
 */
export function getLatestArticles(limit = 3): BlogArticle[] {
  return getSortedArticles().slice(0, limit);
}

export default articles;
