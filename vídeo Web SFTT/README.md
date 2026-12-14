# Vídeo presentación · web del SFTT (sfttmurcia.es)

Pieza vertical 1080×1920, 30 fps, ~31,6 s, sin audio. Composición Remotion: `WebSFTT`.

## Estructura (`src/timeline.ts`)
1. Apertura: la web en portátil, tablet y móvil. "Todo el SFTT, en un mismo lugar".
2. Formación (azul): página Formación + píldoras Cursos · Formación · Centros.
3. Jornadas (naranja): portal de jornadas (sftt.info, enlazado desde el menú "Jornadas") + Programa · Información · Inscripción.
4. Transferencia (verde): Proyectos de Transferencia Tecnológica + Proyectos · Ensayos · Resultados · Experiencias.
5. Centros: CIFEAs (4), CDAs (12), CRNs (2), con imágenes reales de cada página.
6. Recursos: Publicaciones, Actualidad, Convenios, Trámites, Estadísticas (iconos + capturas).
7. Cierre: "Formación. Innovación. Transferencia." → "Todo empieza aquí" → CTA "Visita sfttmurcia.es".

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
