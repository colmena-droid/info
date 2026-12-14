export const FPS = 30;

// Duración de cada escena en frames (30 fps).
export const ESCENAS = {
  apertura: 126,
  formacion: 126,
  jornadas: 126,
  transferencia: 156,
  centros: 132,
  recursos: 156,
  cierre: 310,
} as const;

export const DURACION_TOTAL = Object.values(ESCENAS).reduce((a, b) => a + b, 0);

// Locución (ElevenLabs, voz "Diego"): un clip por escena, entra 6 frames después del corte.
export const VOZ_OFFSET = 6;
export const VOZ = ["apertura", "formacion", "jornadas", "transferencia", "centros", "recursos", "cierre"] as const;
