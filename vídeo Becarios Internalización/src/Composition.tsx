import { Composition } from "remotion";
import { BecariosVideo } from "./BecariosVideo";
import { DURACION_TOTAL, FPS, HEIGHT, WIDTH } from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="BecariosInternalizacion"
      component={BecariosVideo}
      durationInFrames={DURACION_TOTAL}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
