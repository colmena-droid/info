import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { entra, lineal, pop, scroll } from "./anim";
import { Laptop, Phone, Shot, Tablet } from "./Devices";
import { FONT } from "./fonts";
import { Icon } from "./Icon";
import { C } from "./theme";
import { ESCENAS } from "./timeline";
import { Antetitulo, Escena, FondoTarjeta, MARGEN, Pildora, Titular } from "./ui";

/** Coloca un elemento y lo hace entrar (desplazamiento + escala + opacidad). */
const Entra: React.FC<{
  delay: number;
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  s0?: number;
  dur?: number;
  z?: number;
  children: React.ReactNode;
}> = ({ delay, x, y, dx = 0, dy = 120, s0 = 0.92, dur = 22, z, children }) => {
  const frame = useCurrentFrame();
  const p = entra(frame, delay, dur);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: z,
        opacity: Math.min(1, p * 1.5),
        transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${s0 + (1 - s0) * p})`,
      }}
    >
      {children}
    </div>
  );
};

/** Grupo con leve zoom continuo (respiración de los dispositivos). */
const Respira: React.FC<{ dur: number; de?: number; a?: number; origen?: string; children: React.ReactNode }> = ({
  dur,
  de = 1,
  a = 1.04,
  origen = "50% 60%",
  children,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${lineal(frame, 0, dur, de, a)})`, transformOrigin: origen }}>
      {children}
    </div>
  );
};

const Circulo: React.FC<{ x: number; y: number; r: number; color: string; delay: number; ring?: boolean }> = ({
  x,
  y,
  r,
  color,
  delay,
  ring,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps, delay);
  const flota = Math.sin((frame + delay * 7) / 18) * 6;
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r + flota,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        background: ring ? "transparent" : color,
        border: ring ? `${Math.max(5, r * 0.22)}px solid ${color}` : undefined,
        boxSizing: "border-box",
        transform: `scale(${s})`,
      }}
    />
  );
};

const Url: React.FC<{ delay: number; top: number }> = ({ delay, top }) => {
  const frame = useCurrentFrame();
  const p = entra(frame, delay, 18);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 38,
        color: C.verde,
        letterSpacing: 1,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
      }}
    >
      sfttmurcia.es
    </div>
  );
};

/* ───────────────────────── 1 · APERTURA ───────────────────────── */
export const Apertura: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = ESCENAS.apertura;
  const logo = entra(frame, 0, 16);
  return (
    <Escena dur={dur}>
      <Img
        src={staticFile("web/logo-sftt@2x.png")}
        style={{ position: "absolute", top: 70, left: MARGEN - 8, width: 250, opacity: logo, transform: `translateY(${(1 - logo) * -20}px)` }}
      />
      <Titular top={300} size={92} delay={6} lineas={[<>Todo el <span style={{ color: C.verde }}>SFTT</span>,</>, "en un mismo lugar"]} />
      <Circulo x={540} y={1160} r={470} color={C.tintAzul} delay={8} />
      <Respira dur={dur}>
        <Entra delay={14} x={110} y={760} dy={160}>
          <Laptop width={860} src="web/home_laptop.jpg" scrollY={scroll(frame, 45, dur, 0, 150)} />
        </Entra>
        <Entra delay={24} x={720} y={860} dx={200} dy={40}>
          <Tablet width={290} src="web/home_tablet.jpg" scrollY={scroll(frame, 50, dur, 0, 260)} />
        </Entra>
        <Entra delay={32} x={150} y={1050} dy={220}>
          <Phone width={190} src="web/home_phone.jpg" scrollY={scroll(frame, 55, dur, 0, 420)} />
        </Entra>
      </Respira>
      <Circulo x={985} y={720} r={22} color={C.naranja} delay={40} />
      <Circulo x={96} y={880} r={30} color={C.azul} delay={46} ring />
      <Circulo x={960} y={1530} r={16} color={C.verde} delay={52} />
      <Url delay={46} top={1640} />
    </Escena>
  );
};

/* ───────────────────────── 2 · FORMACIÓN ───────────────────────── */
export const Formacion: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = ESCENAS.formacion;
  return (
    <Escena dur={dur}>
      <Antetitulo texto="FORMACIÓN" color={C.azul} />
      <Titular top={240} delay={3} lineas={["Encuentra la", <><span style={{ color: C.azul }}>formación</span> que</>, "necesitas"]} />
      <div style={{ position: "absolute", top: 610, left: MARGEN, display: "flex", gap: 18 }}>
        <Pildora texto="Cursos" icono="birrete" color={C.azul} delay={38} size={38} />
        <Pildora texto="Formación" icono="libro" color={C.verde} delay={50} size={38} />
        <Pildora texto="Centros" icono="edificio" color={C.naranja} delay={62} size={38} />
      </div>
      <FondoTarjeta top={760} height={1060} tint={C.tintAzul} circulo={C.azul} cx={840} cy={300} r={330} delay={6} />
      <Respira dur={dur} a={1.035}>
        <Entra delay={12} x={84} y={880} dy={160}>
          <Laptop width={880} src="web/formacion_laptop.jpg" scrollY={scroll(frame, 26, 100, 0, 140)} />
        </Entra>
        <Entra delay={24} x={760} y={1150} dx={120} dy={160}>
          <Phone width={240} src="web/formacion_phone.jpg" scrollY={scroll(frame, 34, 112, 0, 980)} />
        </Entra>
      </Respira>
    </Escena>
  );
};

/* ───────────────────────── 3 · JORNADAS ───────────────────────── */
export const Jornadas: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = ESCENAS.jornadas;
  return (
    <Escena dur={dur}>
      <Antetitulo texto="JORNADAS" color={C.naranja} />
      <Titular top={240} delay={3} lineas={["Consulta y", "apúntate a las", <span style={{ color: C.naranja }}>jornadas</span>]} />
      <FondoTarjeta top={640} height={1180} tint={C.tintNaranja} circulo={C.naranja} cx={830} cy={330} r={300} delay={4} />
      <Respira dur={dur} a={1.03}>
        <Entra delay={10} x={230} y={720} dx={160} dy={0}>
          <Laptop width={760} src="web/jornada_laptop.jpg" vw={1440} scrollY={scroll(frame, 30, 105, 0, 790)} />
        </Entra>
        <Entra delay={18} x={100} y={1000} dy={200}>
          <Phone width={330} src="web/jornadas_phone.jpg" scrollY={scroll(frame, 36, 110, 0, 140)} />
        </Entra>
      </Respira>
      <div style={{ position: "absolute", left: 500, top: 1290, display: "flex", flexDirection: "column", gap: 26, alignItems: "flex-start" }}>
        <Pildora texto="Programa" icono="lista" color={C.naranja} delay={44} size={44} />
        <Pildora texto="Información" icono="info" color={C.naranja} delay={56} size={44} />
        <Pildora texto="Inscripción" icono="lapiz" color={C.naranja} delay={68} size={44} />
      </div>
    </Escena>
  );
};

/* ───────────────────────── 4 · TRANSFERENCIA ───────────────────────── */
export const Transferencia: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = ESCENAS.transferencia;
  return (
    <Escena dur={dur}>
      <Antetitulo texto="TRANSFERENCIA" color={C.verde} />
      <Titular top={240} delay={3} lineas={[<span style={{ color: C.verde }}>Innovación</span>, "aplicada", "al sector"]} />
      <FondoTarjeta top={640} height={1180} tint={C.tintVerde} circulo={C.verde} cx={170} cy={1040} r={360} delay={4} />
      <Respira dur={dur} a={1.04} origen="50% 55%">
        <Entra delay={10} x={80} y={900} dy={160}>
          <Laptop width={920} src="web/proyectos_laptop.jpg" scrollY={scroll(frame, 24, 128, 0, 330)} />
        </Entra>
      </Respira>
      <div style={{ position: "absolute", left: 96, top: 780 }}>
        <Pildora texto="Proyectos" icono="brote" color={C.verde} delay={34} rot={-4} />
      </div>
      <div style={{ position: "absolute", left: 610, top: 800 }}>
        <Pildora texto="Ensayos" icono="matraz" color={C.verde} invert delay={46} rot={3} />
      </div>
      <div style={{ position: "absolute", left: 110, top: 1560 }}>
        <Pildora texto="Resultados" icono="barras" color={C.verde} invert delay={58} rot={3} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1600 }}>
        <Pildora texto="Experiencias" icono="personas" color={C.verde} delay={70} rot={-3} />
      </div>
    </Escena>
  );
};

/* ───────────────────────── 5 · CENTROS ───────────────────────── */
const TarjetaCentro: React.FC<{
  delay: number;
  top: number;
  nombre: string;
  texto: string;
  color: string;
  children: React.ReactNode;
}> = ({ delay, top, nombre, texto, color, children }) => {
  const frame = useCurrentFrame();
  const p = entra(frame, delay, 20);
  const img = entra(frame, delay + 8, 18);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 44,
        right: 44,
        height: 350,
        borderRadius: 40,
        background: "#fff",
        border: `3px solid ${color}33`,
        boxShadow: "0 24px 50px -24px rgba(20,40,45,0.25)",
        padding: "28px 32px",
        boxSizing: "border-box",
        opacity: Math.min(1, p * 1.4),
        transform: `translateX(${(1 - p) * 700}px)`,
        fontFamily: FONT,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 76, height: 76, borderRadius: 38, background: color, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="ubicacion" size={44} color="#fff" stroke={2.2} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 58, lineHeight: 1, color, letterSpacing: -1 }}>{nombre}</div>
          <div style={{ fontWeight: 500, fontSize: 30, color: C.gris, marginTop: 8 }}>{texto}</div>
        </div>
      </div>
      <div style={{ marginTop: 26, opacity: img, transform: `translateY(${(1 - img) * 24}px)` }}>{children}</div>
    </div>
  );
};

export const Centros: React.FC = () => {
  const dur = ESCENAS.centros;
  const ancho = 1080 - 88 - 64 - 6; // interior de la tarjeta
  const foto = (ancho - 3 * 12) / 4;
  return (
    <Escena dur={dur}>
      <Antetitulo texto="CENTROS" color={C.verde} />
      <Titular top={240} delay={3} lineas={["Conoce nuestra", <>red de <span style={{ color: C.verde }}>centros</span></>]} />
      <TarjetaCentro delay={22} top={530} nombre="CIFEAs" texto="4 centros integrados de formación" color={C.azul}>
        <div style={{ display: "flex", gap: 12 }}>
          {[0, 1, 2, 3].map((i) => (
            <Img key={i} src={staticFile(`web/cifea_${i}.jpg`)} style={{ width: foto, height: 160, objectFit: "cover", borderRadius: 16 }} />
          ))}
        </div>
      </TarjetaCentro>
      <TarjetaCentro delay={40} top={914} nombre="CDAs" texto="12 centros de demostración agraria" color={C.verde}>
        <div style={{ borderRadius: 16, overflow: "hidden", background: "#f9f9f9" }}>
          <Shot src="web/cdas_list.jpg" vw={1000} boxW={ancho} boxH={160} />
        </div>
      </TarjetaCentro>
      <TarjetaCentro delay={58} top={1298} nombre="CRNs" texto="2 centros de referencia nacional" color={C.naranja}>
        <div style={{ display: "flex", gap: 12 }}>
          {["crn_lorca", "crn_molina"].map((n) => (
            <div key={n} style={{ flex: 1, height: 160, borderRadius: 16, background: "#f9f9f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={staticFile(`web/${n}.jpg`)} style={{ height: 150 }} />
            </div>
          ))}
        </div>
      </TarjetaCentro>
    </Escena>
  );
};

/* ───────────────────────── 6 · RECURSOS ───────────────────────── */
const RECURSOS = [
  { t: "Publicaciones", i: "libro", c: C.verde, src: "web/publicaciones_page.jpg", y: 340 },
  { t: "Actualidad", i: "periodico", c: C.azul, src: "web/actualidad_page.jpg", y: 300 },
  { t: "Convenios", i: "apreton", c: C.naranja, src: "web/convenios_page.jpg", y: 340 },
  { t: "Trámites", i: "documento", c: C.verde, src: "web/tramites_page.jpg", y: 350 },
  { t: "Estadísticas", i: "grafica", c: C.azul, src: "web/estadisticas_page.jpg", y: 350 },
];

export const Recursos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = ESCENAS.recursos;
  return (
    <Escena dur={dur}>
      <Antetitulo texto="RECURSOS" color={C.azul} />
      <Titular top={240} delay={3} size={92} lineas={["Información para", <>seguir <span style={{ color: C.azul }}>avanzando</span></>]} />
      <FondoTarjeta top={540} height={1280} tint="#f3f6f1" circulo={C.tintNaranja} cx={900} cy={760} r={440} delay={4} />
      {RECURSOS.map((r, k) => {
        const d = 22 + k * 15;
        const s = pop(frame, fps, d);
        const p = entra(frame, d, 16);
        return (
          <div
            key={r.t}
            style={{
              position: "absolute",
              left: MARGEN + 10,
              top: 640 + k * 200,
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontFamily: FONT,
            }}
          >
            <div style={{ width: 92, height: 92, borderRadius: 46, background: r.c, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})` }}>
              <Icon name={r.i} size={50} color="#fff" stroke={2} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 44, color: C.texto, opacity: p, transform: `translateX(${(1 - p) * -30}px)` }}>{r.t}</div>
          </div>
        );
      })}
      {RECURSOS.map((r, k) => {
        const d = 24 + k * 15;
        const p = entra(frame, d, 20);
        const rot = (k % 2 === 0 ? -1 : 1) * 3.5;
        return (
          <div
            key={r.src}
            style={{
              position: "absolute",
              left: 560 + (k % 2) * 30,
              top: 610 + k * 190,
              zIndex: k,
              opacity: Math.min(1, p * 1.6),
              transform: `translate(${(1 - p) * 260}px, ${(1 - p) * 60}px) rotate(${rot * p + (1 - p) * 12}deg)`,
              borderRadius: 18,
              overflow: "hidden",
              boxShadow: "0 22px 40px -18px rgba(20,40,45,0.4)",
              border: "6px solid #fff",
            }}
          >
            <Shot src={r.src} vw={1440} boxW={420} boxH={300} x={140} y={r.y} w={1160} />
          </div>
        );
      })}
    </Escena>
  );
};

/* ───────────────────────── 7 · CIERRE ───────────────────────── */
export const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = ESCENAS.cierre;
  const palabras = [
    { t: "Formación.", c: C.azul },
    { t: "Innovación.", c: C.naranja },
    { t: "Transferencia.", c: C.verde },
  ];
  const sub = entra(frame, 104, 18);
  const cta = pop(frame, fps, 148);
  const latido = 1 + 0.025 * Math.max(0, Math.sin((frame - 175) / 7)) * (frame > 175 ? 1 : 0);
  const logo = entra(frame, 120, 20);
  return (
    <Escena dur={dur} sinSalida>
      <Titular top={190} size={100} delays={[4, 38, 69]} lineas={palabras.map((w) => <span style={{ color: w.c }}>{w.t}</span>)} />
      <Circulo x={540} y={1060} r={400} color={C.tintVerde} delay={10} />
      <Respira dur={dur} a={1.04} origen="50% 50%">
        <Entra delay={12} x={150} y={700} dy={160}>
          <Laptop width={780} src="web/home_laptop.jpg" scrollY={scroll(frame, 40, dur, 0, 120)} />
        </Entra>
        <Entra delay={20} x={730} y={790} dx={200} dy={40}>
          <Tablet width={270} src="web/home_tablet.jpg" scrollY={scroll(frame, 40, dur, 0, 200)} />
        </Entra>
        <Entra delay={28} x={160} y={940} dy={200}>
          <Phone width={180} src="web/home_phone.jpg" scrollY={scroll(frame, 40, dur, 0, 300)} />
        </Entra>
      </Respira>
      <div
        style={{
          position: "absolute",
          top: 1380,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 78,
          letterSpacing: -1.5,
          color: C.texto,
          opacity: sub,
          transform: `translateY(${(1 - sub) * 50}px)`,
        }}
      >
        Todo empieza aquí
      </div>
      <div style={{ position: "absolute", top: 1510, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            background: C.verde,
            color: "#fff",
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 54,
            padding: "26px 52px 22px",
            borderRadius: 80,
            boxShadow: "0 22px 40px -16px rgba(17,138,109,0.6)",
            transform: `scale(${cta * latido})`,
          }}
        >
          <span style={{ fontWeight: 500 }}>Visita</span>
          <span>sfttmurcia.es</span>
          <div style={{ width: 62, height: 62, borderRadius: 31, background: C.naranja, display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 6 }}>
            <Icon name="cursor" size={34} color="#fff" stroke={2.4} />
          </div>
        </div>
      </div>
      <Img
        src={staticFile("web/logo-sftt@2x.png")}
        style={{ position: "absolute", top: 1700, left: (1080 - 300) / 2, width: 300, opacity: logo, transform: `translateY(${(1 - logo) * 30}px)` }}
      />
    </Escena>
  );
};
