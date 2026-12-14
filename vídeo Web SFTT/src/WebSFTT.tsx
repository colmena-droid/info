import React from "react";
import { AbsoluteFill, Audio, Sequence, Series, staticFile } from "remotion";
import "./fonts";
import { Apertura, Centros, Cierre, Formacion, Jornadas, Recursos, Transferencia } from "./Escenas";
import { C } from "./theme";
import { ESCENAS, VOZ, VOZ_OFFSET } from "./timeline";
import { Puntos } from "./ui";

export const WebSFTT: React.FC = () => (
  <AbsoluteFill style={{ background: C.fondo }}>
    <Series>
      <Series.Sequence durationInFrames={ESCENAS.apertura}>
        <Apertura />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.formacion}>
        <Formacion />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.jornadas}>
        <Jornadas />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.transferencia}>
        <Transferencia />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.centros}>
        <Centros />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.recursos}>
        <Recursos />
      </Series.Sequence>
      <Series.Sequence durationInFrames={ESCENAS.cierre}>
        <Cierre />
      </Series.Sequence>
    </Series>
    <Puntos />
    {VOZ.map((k, i) => {
      const inicio = VOZ.slice(0, i).reduce((a, n) => a + ESCENAS[n], 0);
      return (
        <Sequence key={k} from={inicio + VOZ_OFFSET} layout="none">
          <Audio src={staticFile(`voz/${i + 1}-${k}.mp3`)} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
