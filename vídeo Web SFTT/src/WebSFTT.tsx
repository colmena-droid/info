import React from "react";
import { AbsoluteFill, Series } from "remotion";
import "./fonts";
import { Apertura, Centros, Cierre, Formacion, Jornadas, Recursos, Transferencia } from "./Escenas";
import { C } from "./theme";
import { ESCENAS } from "./timeline";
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
  </AbsoluteFill>
);
