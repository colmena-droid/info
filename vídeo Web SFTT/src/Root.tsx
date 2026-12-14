import { Composition } from "remotion";
import { DURACION_TOTAL, FPS } from "./timeline";
import { WebSFTT } from "./WebSFTT";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="WebSFTT"
    component={WebSFTT}
    durationInFrames={DURACION_TOTAL}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
