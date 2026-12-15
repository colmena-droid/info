import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { getBoundingBox, getLength, getPointAtLength } from "@remotion/paths";
import {
  HEIGHT,
  LINE_D,
  LINE_STOPS,
  LINE_WIDTH,
  LOGO_SCALE,
  LOGO_X,
  LOGO_Y,
  SYMBOL_SPINE,
  SYMBOL_STOPS,
  WIDTH,
} from "./brand";
import { INFO, MSR, SEP, SYMBOL, WORD } from "./logoPaths";

export type EntradillaProps = {
  /** Primer plano del vídeo del evento (ruta dentro de public/ o URL). Vacío = transparente. */
  plano: string;
  /** Si el plano es una imagen fija en vez de un vídeo. */
  planoEsImagen: boolean;
  /** Incluir el whoosh. */
  conSonido: boolean;
  /** Fondo blanco: desactivar sólo para la versión con canal alfa. */
  fondoBlanco: boolean;
};

// ---- Tiempos (fotogramas a 25 fps; total 150 = 6 s) ----
const T = {
  lineStart: 0,
  lineEnd: 76, // 3,04 s: recorrido completo
  info: 18,
  sep: 26,
  symbol: [28, 66] as const,
  word: 42,
  wordStagger: 4,
  msr: 56,
  msrStagger: 6,
  exitStart: 110, // 4,40 s: la línea sigue y abre el vídeo
  exitEnd: 148, // 5,92 s: vídeo abierto del todo; no ocurre nada más
};

/** Distancia (px) entre la cola de la línea y el borde que abre el vídeo. */
const WIPE_GAP = 140;

const draw = Easing.bezier(0.6, 0.02, 0.25, 1);
const exit = Easing.bezier(0.55, 0, 0.3, 1);
const out = Easing.bezier(0.16, 1, 0.3, 1);

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const Gradient: React.FC<{
  id: string;
  stops: [number, string][];
  x1: number;
  x2: number;
}> = ({ id, stops, x1, x2 }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={0} x2={x2} y2={0}>
    {stops.map(([o, c]) => (
      <stop key={o} offset={o} stopColor={c} />
    ))}
  </linearGradient>
);

const Logo: React.FC<{ frame: number }> = ({ frame }) => {
  const spineLen = useMemo(() => getLength(SYMBOL_SPINE), []);
  const msrRows = useMemo(() => {
    const rows: { d: string; y: number }[] = MSR.map((d) => ({
      d,
      y: getBoundingBox(d).y1,
    }));
    const order = [...new Set(rows.map((r) => Math.round(r.y / 8)))].sort(
      (a, b) => a - b,
    );
    return order.map((k) => rows.filter((r) => Math.round(r.y / 8) === k).map((r) => r.d));
  }, []);
  const letters = useMemo(
    () => [...WORD].sort((a, b) => getBoundingBox(a).x1 - getBoundingBox(b).x1),
    [],
  );
  const [infoA, infoB] = useMemo(
    () => [...INFO].sort((a, b) => getBoundingBox(b).y2 - getBoundingBox(a).y2),
    [],
  ); // infoA = la "f", infoB = el punto

  const p = (start: number, dur: number) =>
    interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: out });

  // INFO
  const fP = p(T.info, 22);
  const dotP = p(T.info + 8, 16);
  // Separador
  const sepP = p(T.sep, 20);
  const sepBox = getBoundingBox(SEP[0]);
  const sepCy = (sepBox.y1 + sepBox.y2) / 2;
  // Símbolo: se dibuja siguiendo su propio trazo
  const symP = interpolate(frame, [T.symbol[0], T.symbol[1]], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });

  return (
    <g transform={`translate(${LOGO_X} ${LOGO_Y}) scale(${LOGO_SCALE})`}>
      <defs>
        <Gradient id="symgrad" stops={SYMBOL_STOPS} x1={147.65} x2={318.35} />
        <mask id="symmask" maskUnits="userSpaceOnUse" x={0} y={0} width={600} height={220}>
          <path
            d={SYMBOL_SPINE}
            transform="scale(0.25)"
            fill="none"
            stroke="white"
            strokeWidth={48}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${spineLen * symP} ${spineLen * 2}`}
          />
        </mask>
        <clipPath id="wordclip">
          <rect x={240} y={120} width={240} height={54.5} />
        </clipPath>
      </defs>

      {/* Símbolo INFO */}
      <g fill="#bfd14c">
        <path d={infoA} opacity={fP} transform={`translate(0 ${(1 - fP) * 10})`} />
        <path d={infoB} opacity={dotP} transform={`translate(0 ${(1 - dotP) * 6})`} />
      </g>

      {/* Separador */}
      <path
        d={SEP[0]}
        fill="#98999b"
        transform={`translate(0 ${sepCy}) scale(1 ${sepP}) translate(0 ${-sepCy})`}
      />

      {/* Símbolo WAYKUP */}
      <path d={SYMBOL} fill="url(#symgrad)" mask="url(#symmask)" />

      {/* WAYKUP: cada letra emerge desde la línea base */}
      <g clipPath="url(#wordclip)" fill="#253f5d">
        {letters.map((d, i) => {
          const lp = p(T.word + i * T.wordStagger, 20);
          return <path key={i} d={d} transform={`translate(0 ${(1 - lp) * 52})`} />;
        })}
      </g>

      {/* MURCIA / STARTUP / REGION */}
      <g fill="#253f5d">
        {msrRows.map((row, i) => {
          const rp = p(T.msr + i * T.msrStagger, 18);
          return (
            <g key={i} opacity={rp} transform={`translate(${(1 - rp) * -8} 0)`}>
              {row.map((d, j) => (
                <path key={j} d={d} />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
};

export const Entradilla: React.FC<EntradillaProps> = ({
  plano,
  planoEsImagen,
  conSonido,
  fondoBlanco,
}) => {
  const frame = useCurrentFrame();
  const L = useMemo(() => getLength(LINE_D), []);

  // Cabeza de la línea: entra desde la izquierda y recorre todo el trazado.
  const head =
    L *
    interpolate(frame, [T.lineStart, T.lineEnd], [0, 1], { ...clamp, easing: draw });
  // Cola: en la salida la línea sigue avanzando hacia la derecha y se va.
  const exitP = interpolate(frame, [T.exitStart, T.exitEnd], [0, 1], {
    ...clamp,
    easing: exit,
  });
  const tail = L * exitP;
  const headX = head;

  // Apertura del vídeo: borde a 45º (como los tramos diagonales de la línea)
  // que avanza pegado detrás de la cola, de modo que es la propia línea la que
  // "abre" el plano. En el último tramo el borde se adelanta a la cola para que
  // el blanco desaparezca mientras la línea aún está en cuadro: la línea sale
  // ya sobre el vídeo y, al terminar, no queda ningún barrido ni cierre.
  const [sU, sR] = useMemo(() => {
    // Longitud del trazado al llegar a la U y a mitad del tramo vertical final.
    let u = 0;
    let r = 0;
    for (let s = 0; s <= L; s += 2) {
      const q = getPointAtLength(LINE_D, s);
      if (!q) continue;
      if (!u && q.x >= 1268 && q.y >= 690) u = s;
      if (!r && q.x >= 1665 && q.y <= 560) r = s;
    }
    return [u, r];
  }, [L]);
  const wipe = useMemo(() => {
    if (frame < T.exitStart) return -HEIGHT - 40;
    let e = -Infinity;
    for (let f = T.exitStart; f <= frame; f++) {
      const p = interpolate(f, [T.exitStart, T.exitEnd], [0, 1], { ...clamp, easing: exit });
      const s = Math.min(L * p, L - 0.01);
      const pt = getPointAtLength(LINE_D, s);
      if (!pt) continue;
      // Al principio el borde va más retrasado para no abrir antes de tiempo;
      // en la U se adelanta hasta dejar el cuadro abierto.
      const gap =
        s < sU
          ? interpolate(p, [0, 0.45], [720, WIPE_GAP], clamp)
          : interpolate(s, [sU, sR], [WIPE_GAP, -1000], {
              ...clamp,
              easing: Easing.bezier(0.4, 0, 0.6, 1),
            });
      e = Math.max(e, pt.x + pt.y - HEIGHT - gap);
    }
    return Math.min(e, WIDTH + 40);
  }, [frame, L, sU, sR]);
  const plate = `M ${wipe} ${HEIGHT} L ${wipe + HEIGHT} 0 L ${WIDTH + HEIGHT + 200} 0 L ${WIDTH + HEIGHT + 200} ${HEIGHT} Z`;

  // El plano entra con un ligero acercamiento que se asienta.
  const zoom = interpolate(frame, [T.exitStart, T.exitEnd], [1.06, 1], {
    ...clamp,
    easing: Easing.bezier(0.2, 0.6, 0.3, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {plano ? (
        <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
          {planoEsImagen ? (
            <Img src={staticFile(plano)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <OffthreadVideo
              src={plano.startsWith("http") ? plano : staticFile(plano)}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
        </AbsoluteFill>
      ) : null}

      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <Gradient id="linegrad" stops={LINE_STOPS} x1={0} x2={WIDTH} />
          <clipPath id="plateclip">
            <path d={plate} />
          </clipPath>
        </defs>

        {/* Placa blanca + logo: la línea la "abre" al salir */}
        <g clipPath="url(#plateclip)">
          {fondoBlanco ? <rect width={WIDTH} height={HEIGHT} fill="#ffffff" /> : null}
          <Logo frame={frame} />
        </g>

        {/* Línea WAYKUP */}
        {headX > tail ? (
          <path
            d={LINE_D}
            fill="none"
            stroke="url(#linegrad)"
            strokeWidth={LINE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${Math.min(headX, L) - tail} ${L * 3}`}
            strokeDashoffset={-tail}
          />
        ) : null}
      </svg>

      {conSonido ? <Audio src={staticFile("whoosh.wav")} /> : null}
    </AbsoluteFill>
  );
};
