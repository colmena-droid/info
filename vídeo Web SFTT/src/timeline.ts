export const FPS = 30;

// Duración de cada escena en frames (30 fps).
export const ESCENAS = {
  apertura: 114,
  formacion: 126,
  jornadas: 126,
  transferencia: 132,
  centros: 132,
  recursos: 144,
  cierre: 174,
} as const;

export const DURACION_TOTAL = Object.values(ESCENAS).reduce((a, b) => a + b, 0);
