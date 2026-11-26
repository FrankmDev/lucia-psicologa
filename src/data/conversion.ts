import { SITE } from './site';

export type ConversionIntent = 'booking' | 'contact' | 'information';

interface ConversionAction {
  label: string;
  href: string;
  intent: ConversionIntent;
  external?: boolean;
}

/**
 * Shared copy and destinations for the main visitor actions.
 * "booking" always points to Doctoralia's live appointment flow; contact
 * actions point to the site's channel selector and never imply a confirmed
 * appointment.
 */
export const ACTIONS = {
  availability: {
    label: 'Consultar disponibilidad',
    href: '/contacto',
    intent: 'contact',
  },
  booking: {
    label: 'Reservar cita en Doctoralia',
    href: SITE.bookingHref,
    intent: 'booking',
    external: true,
  },
  contact: {
    label: 'Ver opciones de contacto',
    href: '/contacto',
    intent: 'contact',
  },
  therapyOptions: {
    label: 'Consultar opciones de terapia',
    href: '/contacto',
    intent: 'contact',
  },
  practicalQuestions: {
    label: 'Resolver dudas prácticas',
    href: '/contacto',
    intent: 'contact',
  },
  about: {
    label: 'Conocer a Lucía',
    href: '/#sobre-mi',
    intent: 'information',
  },
  firstSession: {
    label: 'Qué esperar de la primera consulta',
    href: '/blog/primera-consulta-ciudad-real',
    intent: 'information',
  },
  whatsapp: {
    label: 'Escribir por WhatsApp',
    href: `${SITE.whatsappHref}?text=${encodeURIComponent(
      'Hola Lucía, me gustaría consultar disponibilidad para una primera sesión. Gracias.',
    )}`,
    intent: 'contact',
    external: true,
  },
  phone: {
    label: `Llamar al ${SITE.phoneDisplay}`,
    href: `tel:${SITE.phoneHref}`,
    intent: 'contact',
  },
  email: {
    label: 'Enviar un email',
    href: `mailto:${SITE.email}`,
    intent: 'contact',
  },
  directions: {
    label: 'Ver la consulta en Google Maps',
    href: SITE.mapsHref,
    intent: 'information',
    external: true,
  },
  reviews: {
    label: 'Ver opiniones en Doctoralia',
    href: `${SITE.bookingHref}#profile-reviews`,
    intent: 'information',
    external: true,
  },
  professionalRegister: {
    label: 'Consultar el directorio del COPCLM',
    href: SITE.professionalDirectoryHref,
    intent: 'information',
    external: true,
  },
} as const satisfies Record<string, ConversionAction>;

export type ConversionActionName = keyof typeof ACTIONS;
