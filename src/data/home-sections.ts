export interface EditorialItem {
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface InterventionArea extends EditorialItem {
  color: string;
  href: string;
  linkLabel: string;
}

/**
 * Ámbitos de intervención respaldados por el contenido profesional ya
 * existente en la web. Cada entrada apunta a un artículo publicado para que
 * la persona pueda profundizar antes de decidir si consulta.
 */
export const interventionAreas: InterventionArea[] = [
  {
    number: '01',
    label: 'Ansiedad',
    title: 'Cuando la alerta no se apaga.',
    description:
      'Preocupación constante, tensión, insomnio o esa sensación de que algo malo puede pasar. Podemos entender qué mantiene la alerta y qué recursos pueden ayudarte a regularla.',
    color: '111, 125, 103',
    href: '/blog/ansiedad-ciudad-real',
    linkLabel: 'Leer sobre ansiedad',
  },
  {
    number: '02',
    label: 'Trauma',
    title: 'Experiencias que siguen presentes.',
    description:
      'Recuerdos, imágenes o situaciones que activan una respuesta intensa mucho después. El trabajo con trauma se plantea con preparación, ritmo y seguridad.',
    color: '184, 168, 138',
    href: '/blog/emdr-ciudad-real',
    linkLabel: 'Entender el trauma y el EMDR',
  },
  {
    number: '03',
    label: 'Duelo',
    title: 'Una ausencia que cambia el día a día.',
    description:
      'Tristeza, rabia, culpa, bloqueo o la sensación de no saber cómo seguir. No hay un calendario único para el duelo; sí un espacio para acompañarlo.',
    color: '122, 138, 138',
    href: '/blog/duelo-perdida-ciudad-real',
    linkLabel: 'Leer sobre el duelo',
  },
  {
    number: '04',
    label: 'Autoestima',
    title: 'La relación que tienes contigo.',
    description:
      'Autocrítica, comparación, miedo a equivocarte o dificultad para reconocer lo que necesitas. Exploramos una relación más justa y menos exigente contigo.',
    color: '138, 154, 137',
    href: '/blog/autoestima-ciudad-real',
    linkLabel: 'Leer sobre autoestima',
  },
  {
    number: '05',
    label: 'Regulación',
    title: 'Emociones que desbordan.',
    description:
      'Cuando la emoción llega con demasiada intensidad o cuesta volver a la calma. Exploramos herramientas que puedas usar también fuera de sesión.',
    color: '168, 138, 122',
    href: '/blog/mindfulness-regulacion-ciudad-real',
    linkLabel: 'Leer sobre regulación emocional',
  },
];


export interface TherapyAspect extends EditorialItem {
  color: string;
}

export const therapyAspects: TherapyAspect[] = [
  {
    number: '01',
    label: 'SEGURIDAD',
    title: 'Un espacio libre de juicio.',
    description:
      'Hablar con libertad, sin miedo al juicio ni a tener que justificar lo que sientes. Un lugar donde puedes expresarte con calma y sentir que te escuchan de verdad.',
    color: '111, 125, 103',
  },
  {
    number: '02',
    label: 'CLARIDAD',
    title: 'Comprender lo que te ocurre.',
    description:
      'Poner nombre a lo que pasa para entender tus reacciones y reducir la culpa que cargas. Dar sentido a lo vivido y ganar perspectiva sobre lo que te ocurre.',
    color: '184, 168, 138',
  },
  {
    number: '03',
    label: 'REGULACIÓN',
    title: 'Herramientas para tus emociones.',
    description:
      'Incorporar recursos prácticos para calmar la ansiedad y responder de otra manera a lo que sientes. Herramientas que puedas usar también fuera de sesión.',
    color: '138, 154, 137',
  },
  {
    number: '04',
    label: 'HISTORIA',
    title: 'Procesar lo que aún te pesa.',
    description:
      'Identificar y trabajar experiencias del pasado que siguen condicionando tu presente. Revisar lo vivido para que deje de mandar en tu día a día.',
    color: '122, 138, 138',
  },
  {
    number: '05',
    label: 'VÍNCULOS',
    title: 'Límites, autoestima y vínculos.',
    description:
      'Aprender a cuidarte, expresar lo que necesitas y construir relaciones más equilibradas. Poner límites con claridad y relacionarte sin perderte.',
    color: '168, 138, 122',
  },
  {
    number: '06',
    label: 'VALORES',
    title: 'Una vida más alineada contigo.',
    description:
      'Tomar decisiones conectadas con tus valores y con lo que de verdad importa para ti. Orientar tu vida hacia aquello que te resulta significativo y coherente.',
    color: '141, 151, 132',
  },
];
