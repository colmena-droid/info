import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, INTRO_FRAMES, WIDTH } from "./brand";
import { Entradilla, EntradillaProps } from "./Entradilla";

const base: EntradillaProps = {
  plano: "plano-ejemplo.jpg",
  planoEsImagen: true,
  conSonido: true,
  fondoBlanco: true,
};

export const RemotionRoot: React.FC = () => (
  <>
    {/* Entradilla de 3 s que termina sobre el primer plano del vídeo. */}
    <Composition
      id="EntradillaWaykup"
      component={Entradilla}
      durationInFrames={INTRO_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={base}
    />
    {/* Vista previa: entradilla + 2 s del plano para valorar la transición. */}
    <Composition
      id="EntradillaWaykupPreview"
      component={Entradilla}
      durationInFrames={INTRO_FRAMES + 50}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={base}
    />
    {/* Versión con canal alfa para el editor: la línea "abre" a transparente. */}
    <Composition
      id="EntradillaWaykupAlfa"
      component={Entradilla}
      durationInFrames={INTRO_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ ...base, plano: "", conSonido: false }}
    />
  </>
);
