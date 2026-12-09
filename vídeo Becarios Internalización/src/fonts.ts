import { continueRender, delayRender, staticFile } from "remotion";

// Avenir es la tipografía corporativa. Si está instalada en el equipo que
// renderiza, se usa; si no, Nunito Sans (empaquetada en el proyecto) hace de
// sustituta visual por su parecido geométrico-humanista.
export const FONT_FAMILY = `Avenir, "Avenir Next", "Nunito Sans", sans-serif`;

const weights = [400, 700, 800] as const;

if (typeof window !== "undefined" && "FontFace" in window) {
  const handle = delayRender("Cargando tipografías");
  Promise.all(
    weights.map((w) => {
      const face = new FontFace(
        "Nunito Sans",
        `url(${staticFile(`fonts/nunito-sans-latin-${w}-normal.woff2`)}) format("woff2")`,
        { weight: String(w) },
      );
      return face.load().then((f) => document.fonts.add(f));
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
