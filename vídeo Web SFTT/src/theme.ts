// Identidad SFTT
export const C = {
  naranja: "#f49b26",
  azul: "#33addf",
  verde: "#118a6d",
  texto: "#1d2b2f",
  gris: "#5d6b70",
  fondo: "#ffffff",
  tintNaranja: "#fef2e2",
  tintAzul: "#e6f5fb",
  tintVerde: "#e3f2ee",
} as const;

export type Tono = "naranja" | "azul" | "verde";

export const tint = (t: Tono) =>
  t === "naranja" ? C.tintNaranja : t === "azul" ? C.tintAzul : C.tintVerde;
