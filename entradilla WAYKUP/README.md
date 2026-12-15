# Entradilla animada · WAYKUP Murcia Startup Region

Pieza 16:9, 1920×1080, 25 fps, 6 s. Proyecto Remotion.

## Entregables (`entregables/`)
- `WAYKUP_entradilla_6s.mp4`: la entradilla con whoosh, terminando sobre un plano de ejemplo.
- `WAYKUP_entradilla_preview.mp4`: la entradilla y 2 s más del plano, para valorar la transición.
- `WAYKUP_entradilla_alfa_ProRes4444.mov`: versión con canal alfa y sin audio. Se coloca encima del primer plano del vídeo en Premiere, Final Cut o DaVinci; donde la línea "abre", el fondo pasa a ser transparente.
- `WAYKUP_whoosh.wav`: el efecto sonoro por separado (48 kHz, pico a −14 dBFS).

El plano de ejemplo (`public/plano-ejemplo.jpg`) es un fotograma del vídeo de referencia, que ya viene desenfocado. Sólo sirve para ver la transición.

## Estructura
| Tiempo | Qué ocurre |
|---|---|
| 0,00–0,80 s | Fondo blanco. La línea entra por la izquierda. |
| 0,80–3,04 s | La línea recorre la gráfica: ascenso, bajada, ascenso y curva amplia que sube hacia la derecha. A la vez aparece el logo: símbolo INFO, separador, símbolo WAYKUP (que se dibuja siguiendo su propio trazo), letras WAYKUP desde la línea base y "MURCIA STARTUP REGION" línea a línea. |
| 3,04–4,40 s | Composición completa, idéntica a la gráfica de cierre 16:9. |
| 4,40–5,92 s | La línea sigue avanzando hacia la derecha. Un borde a 45º (el ángulo de los tramos diagonales de la marca) avanza pegado a su cola y abre el primer plano, que entra con un ligero acercamiento. El blanco desaparece del todo mientras la línea aún está en cuadro y la línea sale sobre el vídeo. |
| 5,92–6,00 s | Sólo el plano del vídeo. Ningún efecto más. |

## Fidelidad a la marca
- Logo: trazados vectoriales extraídos del PDF corporativo (`src/logoPaths.ts`), con sus colores y proporciones originales.
- Línea: recorrido calcado de la gráfica de cierre (trazo de 51 px, esquinas redondeadas). Degradado muestreado de esa gráfica: amarillo, lima, verde, turquesa, azul.
- Logo y línea quedan en la misma posición que en la gráfica de cierre, así que la entrada y el final encajan.

## Usar un plano real
Copia el clip en `public/` y renderiza con estas props:
```bash
npx remotion render EntradillaWaykup out/entradilla.mp4 --props='{"plano":"mi-plano.mp4","planoEsImagen":false,"conSonido":true,"fondoBlanco":true}'
```

## Uso
```bash
npm i
npm run dev
npx remotion render EntradillaWaykupAlfa out/alfa.mov --codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le
python3 scripts/whoosh.py public/whoosh.wav   # regenera el whoosh
```
En un entorno sin acceso a remotion.media, añade `--browser-executable=<ruta a chrome-headless-shell>`.
