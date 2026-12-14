import React from "react";
import { Img, staticFile } from "remotion";

/**
 * Muestra una región de una captura real. Las coordenadas se expresan en
 * píxeles CSS del viewport con el que se capturó la página (`vw`).
 */
export const Shot: React.FC<{
  src: string;
  vw: number; // ancho del viewport original (px CSS)
  boxW: number; // ancho de la caja en el vídeo
  boxH: number;
  x?: number; // región visible (px CSS)
  y?: number;
  w?: number;
  radius?: number;
}> = ({ src, vw, boxW, boxH, x = 0, y = 0, w, radius = 0 }) => {
  const regionW = w ?? vw;
  const k = boxW / regionW;
  return (
    <div style={{ width: boxW, height: boxH, overflow: "hidden", position: "relative", borderRadius: radius, background: "#fff" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: vw * k,
          transform: `translate(${-x * k}px, ${-y * k}px)`,
          transformOrigin: "0 0",
        }}
      />
    </div>
  );
};

const sombra = "0 40px 80px -20px rgba(20,40,45,0.28), 0 12px 30px -10px rgba(20,40,45,0.18)";

/** Portátil (pantalla 16:10, capturas a 1440 px de ancho). */
export const Laptop: React.FC<{ width: number; src: string; scrollY?: number; vw?: number }> = ({
  width,
  src,
  scrollY = 0,
  vw = 1440,
}) => {
  const pad = width * 0.022;
  const screenW = width - pad * 2;
  const screenH = screenW * (900 / 1440);
  const baseW = width * 1.13;
  return (
    <div style={{ width, position: "relative" }}>
      <div
        style={{
          width,
          padding: pad,
          paddingTop: pad * 1.25,
          background: "#16191b",
          borderRadius: width * 0.028,
          boxShadow: sombra,
          boxSizing: "border-box",
        }}
      >
        <Shot src={src} vw={vw} boxW={screenW} boxH={screenH} y={scrollY} radius={width * 0.006} />
      </div>
      <div
        style={{
          position: "absolute",
          left: (width - baseW) / 2,
          width: baseW,
          height: width * 0.03,
          background: "linear-gradient(#e4e7e9, #b9bec2)",
          borderRadius: `${width * 0.004}px ${width * 0.004}px ${width * 0.02}px ${width * 0.02}px`,
          boxShadow: "0 14px 24px -10px rgba(20,40,45,0.35)",
        }}
      >
        <div
          style={{
            margin: "0 auto",
            width: width * 0.16,
            height: width * 0.009,
            background: "#a7adb1",
            borderRadius: `0 0 ${width * 0.01}px ${width * 0.01}px`,
          }}
        />
      </div>
    </div>
  );
};

/** Tablet vertical (capturas a 820 px de ancho). */
export const Tablet: React.FC<{ width: number; src: string; scrollY?: number; vw?: number }> = ({
  width,
  src,
  scrollY = 0,
  vw = 820,
}) => {
  const pad = width * 0.045;
  const screenW = width - pad * 2;
  const screenH = screenW * (1180 / 820);
  return (
    <div
      style={{
        width,
        padding: pad,
        background: "#16191b",
        borderRadius: width * 0.075,
        boxShadow: sombra,
        boxSizing: "border-box",
      }}
    >
      <Shot src={src} vw={vw} boxW={screenW} boxH={screenH} y={scrollY} radius={width * 0.03} />
    </div>
  );
};

/** Móvil (capturas a 390 px de ancho). */
export const Phone: React.FC<{ width: number; src: string; scrollY?: number; vw?: number }> = ({
  width,
  src,
  scrollY = 0,
  vw = 390,
}) => {
  const pad = width * 0.04;
  const screenW = width - pad * 2;
  const screenH = screenW * (844 / 390);
  return (
    <div
      style={{
        width,
        padding: pad,
        background: "#16191b",
        borderRadius: width * 0.17,
        boxShadow: sombra,
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      <Shot src={src} vw={vw} boxW={screenW} boxH={screenH} y={scrollY} radius={width * 0.13} />
      <div
        style={{
          position: "absolute",
          top: pad + width * 0.035,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.3,
          height: width * 0.085,
          borderRadius: width,
          background: "#16191b",
        }}
      />
    </div>
  );
};
