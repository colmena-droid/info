export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
/** Duración de la entradilla: 6 s. */
export const INTRO_FRAMES = 150;

export const NAVY = "#253f5d";

/**
 * Recorrido de la línea corporativa, calcado de la gráfica de cierre 16:9
 * (trazo de 51 px, esquinas redondeadas). Empieza y acaba fuera de cuadro.
 */
export const LINE_D =
  "M -80 706 L 444.44 706 A 110 110 0 0 0 522.22 673.78 L 804.25 391.75 A 35 35 0 0 1 864 416.5 L 864 918.26 A 38 38 0 0 0 928.87 945.13 L 1216.79 657.21 A 30 30 0 0 1 1268 678.43 L 1268 697 A 199 199 0 0 0 1666 697 L 1666 414 A 50 50 0 0 1 1716 364 L 2000 364";
export const LINE_WIDTH = 51;

/** Degradado de la línea muestreado de la gráfica de cierre (horizontal, en píxeles de pantalla). */
export const LINE_STOPS: [number, string][] = [
  [0, "#f4e736"],
  [0.25, "#bbce00"],
  [0.45, "#25b286"],
  [0.5, "#00aba8"],
  [0.75, "#00b4ec"],
  [1, "#0081c6"],
];

/** Degradado del símbolo, tal como viene en el PDF. */
export const SYMBOL_STOPS: [number, string][] = [
  [0, "#b8ce3c"],
  [0.3, "#40b398"],
  [0.5, "#1ab3b9"],
  [0.633, "#00b2cf"],
  [1, "#0488c1"],
];

/** Colocación del logo (coordenadas PDF -> pantalla), igual que en la gráfica de cierre. */
export const LOGO_SCALE = 1.691;
export const LOGO_X = 530 - 42.5 * LOGO_SCALE;
export const LOGO_Y = 47 - 55 * LOGO_SCALE;

/**
 * Eje central del símbolo "W" (en píxeles del logo a 4x), usado como máscara
 * para que el símbolo se dibuje como la propia línea.
 */
export const SYMBOL_SPINE =
  "M 600 300 L 708 652 C 722 695 766 695 766 645 L 766 355 A 33.5 33.5 0 0 1 833 355 L 833 645 C 833 698 888 700 899 652 L 1018 258 C 1030 222 1081 225 1081 265 L 1081 365 A 88.5 88.5 0 0 0 1258 365 L 1258 215";
