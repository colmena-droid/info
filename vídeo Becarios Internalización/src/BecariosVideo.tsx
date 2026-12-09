import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "./fonts";
import { Rotulo } from "./Rotulo";
import { Cierre, TituloApertura } from "./Titulos";
import { DURACION_TOTAL, duracionSegmento, INICIOS, Segmento, TIMELINE } from "./timeline";

// Volumen de la música: más alto en planos recurso, bajo bajo los testimonios.
const VOL_RECURSO = 0.5;
const VOL_TESTIMONIO = 0.1;
const RAMPA = 8; // frames

const tramosTestimonio = TIMELINE.map((s, i) => ({ s, inicio: INICIOS[i] }))
  .filter(({ s }) => s.kind === "entrevista")
  .map(({ s, inicio }) => [inicio, inicio + duracionSegmento(s)] as const);

const volumenMusica = (f: number) => {
  let v = VOL_RECURSO;
  for (const [a, b] of tramosTestimonio) {
    const dentro = interpolate(f, [a - RAMPA, a, b - 2, b + RAMPA - 2], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    v = Math.min(v, VOL_RECURSO - (VOL_RECURSO - VOL_TESTIMONIO) * dentro);
  }
  const fadeIn = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(f, [DURACION_TOTAL - 45, DURACION_TOTAL], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return v * fadeIn * fadeOut;
};

// Microfundidos de 2 frames en las voces para evitar chasquidos en los cortes.
const volumenVoz = (duracion: number) => (f: number) =>
  interpolate(f, [0, 2, duracion - 2, duracion], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/** Plano recurso con un leve zoom continuo para dar dinamismo. */
const PlanoRecurso: React.FC<{ src: string; duracion: number }> = ({ src, duracion }) => {
  const frame = useCurrentFrame();
  const escala = interpolate(frame, [0, duracion], [1.0, 1.07]);
  return (
    <AbsoluteFill style={{ transform: `scale(${escala})` }}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

const PlanoEntrevista: React.FC<{ src: string; duracion: number; zoom?: number }> = ({ src, duracion, zoom = 1 }) => (
  <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 35%" }}>
    <OffthreadVideo
      src={staticFile(src)}
      volume={volumenVoz(duracion)}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);

const SegmentoVideo: React.FC<{ s: Segmento }> = ({ s }) => {
  if (s.kind === "broll") return <PlanoRecurso src={s.src} duracion={s.frames} />;
  const total = duracionSegmento(s);
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={s.frames}>
        <PlanoEntrevista src={s.src} duracion={s.frames} />
      </Sequence>
      {s.segundo ? (
        <Sequence from={s.frames} durationInFrames={s.segundo.frames}>
          {/* Corte con zoom para disimular el salto entre los dos fragmentos */}
          <PlanoEntrevista src={s.segundo.src} duracion={s.segundo.frames} zoom={1.14} />
        </Sequence>
      ) : null}
      <Sequence from={8} durationInFrames={Math.min(total - 8, 120)}>
        <Rotulo nombre={s.nombre} destino={s.destino} duracion={Math.min(total - 8, 120)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const BecariosVideo: React.FC = () => {
  const finalInicio = INICIOS[INICIOS.length - 1];
  const finalDur = duracionSegmento(TIMELINE[TIMELINE.length - 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {TIMELINE.map((s, i) => (
        <Sequence key={i} from={INICIOS[i]} durationInFrames={duracionSegmento(s)} name={s.src}>
          <SegmentoVideo s={s} />
        </Sequence>
      ))}
      <Sequence from={10} durationInFrames={INICIOS[3] - 10} name="Título">
        <TituloApertura duracion={INICIOS[3] - 10} />
      </Sequence>
      <Sequence from={finalInicio + 15} durationInFrames={finalDur - 15} name="Cierre">
        <Cierre duracion={finalDur - 15} />
      </Sequence>
      <Audio src={staticFile("musica.mp3")} volume={volumenMusica} />
    </AbsoluteFill>
  );
};
