// Actividades extracátedra: solo Ajedrez y Danza (decisión de la institución, oct. 2026).
// Danza: texto de su página en WordPress (backup 2026-10-18). Ajedrez: no existía en WordPress.
import type { ImageMetadata } from 'astro';

export type ActivityIcon = 'chess' | 'dance';

/** Un grupo de la actividad: edad mínima y quién lo dirige */
export interface ActivityGroup {
  fromAge: number;
  teachers: string[];
}

/** Días de la actividad y la hora de cada turno */
export interface ActivitySchedule {
  days: string;
  shifts: { label: string; time: string }[];
}

export interface Activity {
  slug: string;
  name: string;
  /** Frase corta bajo el nombre */
  tagline: string;
  icon: ActivityIcon;
  /** Edad mínima del grupo más pequeño (se calcula a partir de `groups`) */
  minAge?: number;
  /** Vacío mientras no tengamos edades ni profesores confirmados */
  groups: ActivityGroup[];
  description: string;
  learn: string[];
  /** Dato extra que se muestra destacado */
  note?: string;
  /** Sin horario no se muestra el bloque de horario */
  schedule?: ActivitySchedule;
  /** Formulario de inscripción; sin él, el botón lleva a Contacto */
  signupUrl?: string;
  /** Sin foto se muestra un panel con el ícono de la actividad */
  image?: ImageMetadata;
  /** Video vertical en public/ (p. ej. '/videos/ajedrez.mp4'); por ahora solo se muestra en la tarjeta del inicio */
  video?: string;
  /** Tramo (en segundos) que se repite en silencio en la tarjeta; evita destellos o cierres del video */
  videoLoop?: { start: number; end: number };
}

const form = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform`;

// Ajedrez y Danza comparten horario (institución, dic. 2026)
const sharedSchedule: ActivitySchedule = {
  days: 'Lunes, martes y miércoles',
  shifts: [
    { label: 'Turno mañana', time: '11:10 a. m. a 12:20 p. m.' },
    { label: 'Turno tarde', time: '12:40 p. m. a 1:50 p. m.' },
  ],
};

const data: Omit<Activity, 'minAge'>[] = [
  {
    // TODO(contenido): todo Ajedrez es borrador. Faltan foto, edades, profesor y formulario de inscripción.
    // El video (nov. 2026) muestra al profesor presentando la actividad.
    slug: 'ajedrez',
    name: 'Ajedrez',
    tagline: 'Estrategia, concentración y paciencia',
    icon: 'chess',
    video: '/videos/ajedrez.mp4',
    // 0–0,7 s es un destello blanco y desde 23,2 s un cierre con el escudo sobre fondo blanco
    videoLoop: { start: 1, end: 22.8 },
    groups: [],
    schedule: sharedSchedule,
    description:
      'El ajedrez es un juego-ciencia que entrena la mente: obliga a pensar antes de actuar, a anticipar las consecuencias de cada decisión y a mantener la concentración durante toda la partida. Nuestros escolanos fortalecen la memoria, el razonamiento lógico y la paciencia, y aprenden a ganar y a perder con respeto por el rival.',
    learn: [
      'Movimiento de las piezas y reglas',
      'Aperturas básicas',
      'Táctica y combinaciones',
      'Finales',
      'Partidas y torneos',
    ],
  },
  {
    // TODO(contenido): el formulario es de 2022; confirmar que siga vigente.
    slug: 'danza',
    name: 'Danza',
    tagline: 'Arte, ritmo y expresión',
    icon: 'dance',
    groups: [{ fromAge: 5, teachers: ['Alicia Sánchez'] }],
    schedule: sharedSchedule,
    description:
      'La danza une movimiento corporal, ritmo, música y expresión. En nuestra institución tiene validez pedagógica: fomenta el sentido artístico mediante la creación de coreografías propias y la apreciación de otras. Su práctica favorece la socialización, el conocimiento cultural y la aceptación de la realidad pluricultural de nuestra sociedad.',
    learn: ['Danza tradicional', 'Danza nacionalista', 'Danza contemporánea', 'Danza moderna'],
    signupUrl: form('1FAIpQLSeyaqyqUPRLJsoGgEdVwZiJki4MUMM7sp9zHFnTvbL7fNmt_A'),
  },
];

export const activities: Activity[] = data.map((a) => ({
  ...a,
  minAge: a.groups.length ? Math.min(...a.groups.map((g) => g.fromAge)) : undefined,
}));
