import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { FONT_FAMILY } from "./fonts";
import { VERDE_INFO } from "./timeline";

const sombraTexto = "0 2px 6px rgba(0,0,0,0.28)";

const Caja: React.FC<{
  progreso: number;
  salida: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ progreso, salida, children, style }) => {
  const recorte = interpolate(progreso, [0, 1], [100, 0]);
  return (
    <div
      style={{
        alignSelf: "flex-start",
        backgroundColor: VERDE_INFO,
        clipPath: `inset(0 ${recorte}% 0 0)`,
        opacity: salida,
        boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
        ...style,
      }}
    >
      <div
        style={{
          transform: `translateY(${interpolate(progreso, [0, 1], [24, 0])}px)`,
          opacity: interpolate(progreso, [0.3, 1], [0, 1], { extrapolateLeft: "clamp" }),
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Rótulo de identificación: nombre + destino de la beca. */
export const Rotulo: React.FC<{
  nombre: string;
  destino: string;
  duracion: number;
}> = ({ nombre, destino, duracion }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada1 = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  const entrada2 = spring({ frame: frame - 6, fps, config: { damping: 200 }, durationInFrames: 18 });
  const salida = interpolate(frame, [duracion - 12, duracion], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 1330,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        fontFamily: FONT_FAMILY,
        color: "white",
        textShadow: sombraTexto,
      }}
    >
      <Caja progreso={entrada1} salida={salida} style={{ padding: "16px 30px 18px" }}>
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, letterSpacing: -0.5 }}>
          {nombre}
        </div>
      </Caja>
      <Caja progreso={entrada2} salida={salida} style={{ padding: "10px 30px 12px" }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            lineHeight: 1.15,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <svg width="26" height="34" viewBox="0 0 24 32" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }}>
            <path
              d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0zm0 16.5a4.8 4.8 0 1 1 0-9.6 4.8 4.8 0 0 1 0 9.6z"
              fill="white"
            />
          </svg>
          {destino}
        </div>
      </Caja>
    </div>
  );
};
