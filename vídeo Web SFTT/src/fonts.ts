import { continueRender, delayRender, staticFile } from "remotion";

// Poppins (licencia OFL) empaquetada en public/fonts.
export const FONT = `"Poppins", sans-serif`;

const weights = [400, 500, 600, 700, 800] as const;

if (typeof window !== "undefined" && "FontFace" in window) {
  const handle = delayRender("Cargando Poppins");
  Promise.all(
    weights.map((w) =>
      new FontFace("Poppins", `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)}) format("woff2")`, {
        weight: String(w),
      })
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
