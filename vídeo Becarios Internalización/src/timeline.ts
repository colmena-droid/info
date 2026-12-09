export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const VERDE_INFO = "#b8d437";

type Base = { src: string; frames: number };
export type BRoll = Base & { kind: "broll" };
export type Entrevista = Base & {
  kind: "entrevista";
  nombre: string;
  destino: string;
  /** Segundo tramo de la misma intervención, unido con un corte con zoom. */
  segundo?: Base;
};
export type Segmento = BRoll | Entrevista;

const b = (src: string, frames: number): BRoll => ({ kind: "broll", src, frames });

// Orden narrativo: arranque con ambiente -> destinos y expectativas ->
// el papel de embajadores de Murcia -> consejo final -> foto de familia.
export const TIMELINE: Segmento[] = [
  b("clips/b_banner.mp4", 78),
  b("clips/b_entrega.mp4", 72),
  b("clips/b_prensa.mp4", 60),
  {
    kind: "entrevista",
    src: "clips/helena.mp4",
    frames: 198,
    nombre: "Helena Martínez López-Pacheco",
    destino: "Dubái, Emiratos Árabes Unidos",
  },
  b("clips/b_mano.mp4", 96),
  {
    kind: "entrevista",
    src: "clips/ana.mp4",
    frames: 150,
    nombre: "Ana Seva Escolar",
    destino: "Toronto, Canadá",
  },
  b("clips/b_charla.mp4", 90),
  {
    kind: "entrevista",
    src: "clips/luis.mp4",
    frames: 174,
    nombre: "Luis de Juan de la Peña",
    destino: "Bogotá, Colombia",
  },
  b("clips/b_diploma.mp4", 90),
  {
    kind: "entrevista",
    src: "clips/maria1.mp4",
    frames: 92,
    nombre: "María González Ramón",
    destino: "Chicago, Estados Unidos",
    segundo: { src: "clips/maria2.mp4", frames: 161 },
  },
  b("clips/b_grupo.mp4", 90),
  {
    kind: "entrevista",
    src: "clips/pablo.mp4",
    frames: 230,
    nombre: "Pablo Marín Martínez",
    destino: "São Paulo, Brasil",
  },
  b("clips/b_foto.mp4", 195),
];

export const duracionSegmento = (s: Segmento) =>
  s.frames + (s.kind === "entrevista" && s.segundo ? s.segundo.frames : 0);

export const DURACION_TOTAL = TIMELINE.reduce((a, s) => a + duracionSegmento(s), 0);

/** Frame de inicio de cada segmento. */
export const INICIOS = TIMELINE.reduce<number[]>(
  (acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + duracionSegmento(TIMELINE[i - 1])],
  [],
);
