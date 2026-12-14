# Cómo colaborar

Podés aportar una corrección histórica, una mejora de accesibilidad, una prueba para otro dispositivo o una mecánica nueva. Si algo se traba, incluí el capítulo, la acción, el navegador, el dispositivo y los pasos para reproducirlo. Si es un dato histórico, indicá la fuente y la página o sección.

## Un cambio desde tu fork

1. Creá un fork en GitHub, clonalo y abrí una rama. Un ejemplo es `git switch -c mejorar-cruce`.
2. Editá el código en `camp/`. Los medios están en `docs/audio/` y `docs/arte/`. El archivo `docs/index.html` se genera y se reemplaza al compilar.
3. Ejecutá `npm run build` con Node.js 20 o superior. La compilación utiliza módulos nativos. Podés abrir `outputs/Brochero.html` sin conexión.
4. Para probar cambios del sitio exactamente como se sirven, ejecutá `python -m http.server 8000 --directory docs` y visitá [localhost](http://localhost:8000/).
5. Subí a tu rama la fuente y el `docs/index.html` actualizado. Abrí un pull request y explicá qué cambió y qué probaste. Sumá una captura si el cambio es visual.

Conservá el español argentino del guion. Para una recreación nueva, diferenciá diálogos imaginados de testimonios e indicá sus fuentes en [CREDITOS.md](CREDITOS.md). Aportá material propio o con permisos compatibles con modificación y distribución comercial. Las contribuciones al proyecto se ofrecen bajo su [licencia MIT](LICENSE).

## Pruebas

Instalá los componentes de desarrollo con `npm install --no-save --package-lock=false playwright` y `npx playwright install chromium`. Luego de compilar podés ejecutar `npm test` para una comprobación breve o elegir un recorrido.

| Comando | Qué verifica |
| --- | --- |
| `node pruebas/oficios.cjs` | Farol, mechas, estacas y espera de la primera acción. |
| `node pruebas/secuencias.cjs` y `node pruebas/resto.cjs` | Misiones de campaña en ambos modos. |
| `node pruebas/pruebaobra.cjs` y `node pruebas/templetest.cjs` | Construcción del templo en modo guiado y manual. |
| `node pruebas/fallos.cjs` | Caídas y reinicios locales. |
| `node pruebas/ritmo.cjs`, `node pruebas/pantalla.cjs` y `node pruebas/testcamino.cjs` | Cruces, controles táctiles y aceleración. |
| `node pruebas/guardado.cjs` y `node pruebas/continuidad.cjs` | Partida, cámara y regreso de las escenas. |
| `node pruebas/estreno.cjs` y `node pruebas/playback.cjs` | Decodificación de los 215 clips y reproducción del epílogo. |
| `node pruebas/canonizacion.cjs` | Encuadre del epílogo y acceso desde el menú. |

El valor predeterminado prueba el HTML autónomo. Definí `BROCHERO_WEB=1` para simular una publicación en un subdirectorio con los recursos de `docs/`, o `BROCHERO_URL` para probar tu propio servidor. Si ya tenés Chrome instalado podés indicar la ruta del ejecutable con `BROCHERO_CHROME`.

## Recursos y publicación

- Para cambiar una voz, revisá el índice y el hablante en `camp/phrases.js` y el archivo `docs/audio/dN.mp3`. Actualizá también la duración y la envolvente en `camp/envelope.js` para conservar la sincronización.
- Para regenerar las cuatro pistas en `docs/audio/` ejecutá `python camp/partitura.py` con Python 3.11 o posterior, NumPy y FFmpeg.
- En un fork que publique su propia versión, actualizá los enlaces del README. En **Settings → Pages → Deploy from a branch**, elegí **main** y **/docs**. La carpeta incluye `.nojekyll`. La compilación no utiliza secretos ni requiere un servicio de pago.
