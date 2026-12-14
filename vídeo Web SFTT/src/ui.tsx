import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { entra, pop } from "./anim";
import { FONT } from "./fonts";
import { Icon } from "./Icon";
import { C } from "./theme";

export const MARGEN = 84;

/** Titular grande: cada línea sube desde una máscara. */
export const Titular: React.FC<{
  lineas: React.ReactNode[];
  delay?: number;
  size?: number;
  top?: number;
  align?: "left" | "center";
  delays?: number[]; // retardo propio por línea (p. ej. sincronizado con la voz)
}> = ({ lineas, delay = 4, size = 100, top = 250, align = "left", delays }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: MARGEN,
        right: MARGEN,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: -2,
        color: C.texto,
        textAlign: align,
      }}
    >
      {lineas.map((l, i) => {
        const p = entra(frame, delays ? delays[i] : delay + i * 5, delays ? 14 : 20);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: size * 0.08, marginBottom: -size * 0.08 }}>
            <div style={{ transform: `translateY(${(1 - p) * 110}%)`, opacity: Math.min(1, p * 1.6) }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Etiqueta pequeña superior (tipo "ÁREA DE CLIENTE" de la referencia). */
export const Antetitulo: React.FC<{ texto: string; color: string; delay?: number; top?: number }> = ({
  texto,
  color,
  delay = 0,
  top = 170,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: MARGEN,
        background: color,
        color: "#fff",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 30,
        letterSpacing: 3,
        padding: "8px 22px 6px",
        borderRadius: 40,
        transform: `scale(${s})`,
        transformOrigin: "left center",
      }}
    >
      {texto}
    </div>
  );
};

/** Píldora de color con icono opcional, entra con muelle. */
export const Pildora: React.FC<{
  texto: string;
  color: string;
  delay: number;
  icono?: string;
  size?: number;
  rot?: number;
  style?: React.CSSProperties;
  invert?: boolean;
}> = ({ texto, color, delay, icono, size = 42, rot = 0, style, invert }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps, delay);
  const fg = invert ? color : "#fff";
  const bg = invert ? "#fff" : color;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.32,
        background: bg,
        color: fg,
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1,
        padding: `${size * 0.36}px ${size * 0.62}px ${size * 0.32}px`,
        borderRadius: size * 2,
        boxShadow: "0 10px 24px -10px rgba(20,40,45,0.35)",
        transform: `scale(${s}) rotate(${rot * s}deg)`,
        opacity: Math.min(1, s * 2),
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {icono ? <Icon name={icono} size={size * 1.05} color={fg} stroke={2.2} /> : null}
      <span style={{ marginTop: size * 0.06 }}>{texto}</span>
    </div>
  );
};

/** Tres puntos de color de la identidad, arriba a la derecha. */
export const Puntos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cols = [C.naranja, C.azul, C.verde];
  return (
    <div style={{ position: "absolute", top: 96, right: MARGEN, display: "flex", gap: 14 }}>
      {cols.map((c, i) => {
        const s = pop(frame, fps, 2 + i * 4);
        return <div key={c} style={{ width: 26, height: 26, borderRadius: 13, background: c, transform: `scale(${s})` }} />;
      })}
    </div>
  );
};

/** Envoltorio de escena: salida limpia (fundido + leve subida). */
export const Escena: React.FC<{ dur: number; children: React.ReactNode; sinSalida?: boolean }> = ({
  dur,
  children,
  sinSalida,
}) => {
  const frame = useCurrentFrame();
  const out = sinSalida ? 0 : entra(frame, dur - 9, 9);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `translateY(${-out * 30}px)` }}>{children}</AbsoluteFill>
  );
};

/** Tarjeta de fondo tintada con un gran círculo de color (motivo del logo). */
export const FondoTarjeta: React.FC<{
  top: number;
  height: number;
  tint: string;
  circulo: string;
  delay?: number;
  cx?: number; // posición del círculo relativa a la tarjeta
  cy?: number;
  r?: number;
}> = ({ top, height, tint, circulo, delay = 0, cx = 820, cy = 520, r = 360 }) => {
  const frame = useCurrentFrame();
  const p = entra(frame, delay, 22);
  const pc = entra(frame, delay + 6, 30);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 44,
        right: 44,
        height,
        borderRadius: 48,
        background: tint,
        overflow: "hidden",
        opacity: p,
        transform: `scale(${0.94 + 0.06 * p})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: cx - r,
          top: cy - r,
          width: r * 2,
          height: r * 2,
          borderRadius: r,
          background: circulo,
          transform: `scale(${pc})`,
        }}
      />
    </div>
  );
};
