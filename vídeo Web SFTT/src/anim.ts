import { Easing, interpolate, spring } from "remotion";

const suave = Easing.bezier(0.22, 1, 0.36, 1);

/** 0→1 con curva suave entre `delay` y `delay + dur`. */
export const entra = (frame: number, delay: number, dur = 18) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: suave,
  });

/** Muelle con un ligero rebote para píldoras e iconos. */
export const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });

/** Desplazamiento suave (scroll) entre dos valores. */
export const scroll = (frame: number, desde: number, hasta: number, a: number, b: number) =>
  interpolate(frame, [desde, hasta], [a, b], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });

export const lineal = (frame: number, desde: number, hasta: number, a: number, b: number) =>
  interpolate(frame, [desde, hasta], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
