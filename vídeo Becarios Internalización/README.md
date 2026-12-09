# Vídeo resumen · Becas de Internacionalización (INFO Región de Murcia)

Pieza vertical 1080×1920, 30 fps, ~59 s. Composición Remotion: `BecariosInternalizacion`.

## Estructura
1. Ambiente de apertura (banner "Becas · Invierte en talento", entrega, prensa) + título.
2. Helena Martínez López-Pacheco — Dubái, Emiratos Árabes Unidos
3. Ana Seva Escolar — Toronto, Canadá
4. Luis de Juan de la Peña — Bogotá, Colombia
5. María González Ramón — Chicago, Estados Unidos (dos fragmentos unidos con corte con zoom)
6. Pablo Marín Martínez — São Paulo, Brasil
7. Foto de familia + cierre "Invierte en talento · Instituto de Fomento de la Región de Murcia".

Entre entrevistas se intercalan planos recurso (con zoom suave) del evento.

## Archivos
- `src/timeline.ts` — orden y duración de cada plano, textos de los rótulos.
- `src/Rotulo.tsx` — rótulo verde INFO `#b8d437`, texto blanco.
- `src/Titulos.tsx` — título de apertura y cierre.
- `src/BecariosVideo.tsx` — montaje y mezcla (música 0.5 en recursos, 0.1 bajo testimonios).
- `public/clips/` — fragmentos recortados del material original.
- `public/musica.mp3` — base musical original generada para la pieza (sustituible por una pista con licencia).

Tipografía: se usa Avenir si está instalada; si no, Nunito Sans (incluida, licencia OFL).

## Uso
```bash
npm i
npm run dev            # Remotion Studio
npx remotion render BecariosInternalizacion out/video.mp4
```
