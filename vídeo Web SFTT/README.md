# Vídeo presentación · web del SFTT (sfttmurcia.es)

Pieza vertical 1080×1920, 30 fps, ~37,7 s, con locución. Composición Remotion: `WebSFTT`.

## Estructura (`src/timeline.ts`)
1. Apertura: la web en portátil, tablet y móvil. "Todo el SFTT, en un mismo lugar".
2. Formación (azul): página Formación + píldoras Cursos · Formación · Centros.
3. Jornadas (naranja): portal de jornadas (sftt.info, enlazado desde el menú "Jornadas") + Programa · Información · Inscripción.
4. Transferencia (verde): Proyectos de Transferencia Tecnológica + Proyectos · Ensayos · Resultados · Experiencias.
5. Centros: CIFEAs (4), CDAs (12), CRNs (2), con imágenes reales de cada página.
6. Recursos: Publicaciones, Actualidad, Convenios, Trámites, Estadísticas (iconos + capturas).
7. Cierre: "Formación. Innovación. Transferencia." → "Todo empieza aquí" → CTA "Visita sfttmurcia.es".

## Locución
Voz "Diego - Calm & Natural" (ElevenLabs, eleven_v4, castellano), un clip por escena en `public/voz/`,
normalizados a −16 LUFS. Entra 6 frames después de cada corte (`VOZ_OFFSET` en `src/timeline.ts`).
1. Todo el Servicio de Formación y Transferencia, en un mismo lugar.
2. Encuentra la formación que necesitas: cursos y centros.
3. Consulta las próximas jornadas: programa e inscripción.
4. Innovación aplicada al sector: proyectos, ensayos y resultados.
5. Conoce nuestra red de centros en toda la Región.
6. Publicaciones, actualidad, convenios, trámites y estadísticas.
7. Formación. Innovación. Transferencia. Todo empieza aquí. Visita ese, efe, te, te, murcia punto es.

## Archivos
- `public/web/` — capturas reales de sfttmurcia.es y sftt.info (diciembre 2026, Playwright).
- `src/Devices.tsx` — portátil, tablet y móvil; `Shot` recorta regiones de una captura.
- `src/Escenas.tsx` — las siete escenas. `src/ui.tsx` — titulares, píldoras, puntos, fondos.
- Colores: `#f49b26`, `#33addf`, `#118a6d`. Tipografía: Poppins (OFL, en `public/fonts`).

## Uso
```bash
npm i
npm run dev
npx remotion render WebSFTT out/video-web-sftt.mp4
```
