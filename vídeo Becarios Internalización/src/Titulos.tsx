import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY } from "./fonts";
import { VERDE_INFO } from "./timeline";

const useEntradaSalida = (duracion: number, retardo = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame: frame - retardo, fps, config: { damping: 200 }, durationInFrames: 20 });
  const salida = interpolate(frame, [duracion - 12, duracion], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { entrada, salida };
};

const Bloque: React.FC<{ entrada: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  entrada,
  children,
  style,
}) => (
  <div
    style={{
      backgroundColor: VERDE_INFO,
      clipPath: `inset(0 ${interpolate(entrada, [0, 1], [50, 0])}% 0 ${interpolate(entrada, [0, 1], [50, 0])}%)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Título de apertura sobre los primeros planos de ambiente. */
export const TituloApertura: React.FC<{ duracion: number }> = ({ duracion }) => {
  const a = useEntradaSalida(duracion);
  const b = useEntradaSalida(duracion, 8);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 420,
        fontFamily: FONT_FAMILY,
        color: "white",
        textShadow: "0 2px 8px rgba(0,0,0,0.3)",
        opacity: a.salida,
        gap: 14,
      }}
    >
      <Bloque entrada={a.entrada} style={{ padding: "22px 40px", boxShadow: "0 12px 34px rgba(0,0,0,0.2)" }}>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, textAlign: "center" }}>
          Becas de
          <br />
          Internacionalización
        </div>
      </Bloque>
      <Bloque entrada={b.entrada} style={{ padding: "10px 28px" }}>
        <div style={{ fontSize: 36, fontWeight: 700 }}>Acto de entrega</div>
      </Bloque>
    </AbsoluteFill>
  );
};

/** Cierre sobre la foto de familia. */
export const Cierre: React.FC<{ duracion: number }> = ({ duracion }) => {
  const frame = useCurrentFrame();
  const a = useEntradaSalida(duracion + 100);
  const b = useEntradaSalida(duracion + 100, 8);
  const velo = interpolate(frame, [0, 20], [0, 0.35], { extrapolateRight: "clamp" });
  const fundido = interpolate(frame, [duracion - 15, duracion], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(to top, rgba(0,0,0,${velo}), rgba(0,0,0,0) 55%)` }} />
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 300,
          gap: 14,
          fontFamily: FONT_FAMILY,
          color: "white",
          textShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}
      >
        <Bloque entrada={a.entrada} style={{ padding: "22px 40px", boxShadow: "0 12px 34px rgba(0,0,0,0.2)" }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.05, textAlign: "center" }}>
            Invierte en talento
          </div>
        </Bloque>
        <Bloque entrada={b.entrada} style={{ padding: "12px 28px" }}>
          <div style={{ fontSize: 32, fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>
            Instituto de Fomento de la Región de Murcia
          </div>
        </Bloque>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: fundido }} />
    </AbsoluteFill>
  );
};
