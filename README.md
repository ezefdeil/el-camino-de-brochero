# Brochero · Los caminos del valle

[**Jugar en el navegador**](https://ezefdeil.github.io/el-camino-de-brochero/) · [Guía de juego](GUIA.md) · [Fuentes y créditos](CREDITOS.md) · [Cómo colaborar](CONTRIBUTING.md) · [Licencia MIT](LICENSE)

[![Brochero frente al templo de Villa del Tránsito. Abrir el juego](portada.jpg)](https://ezefdeil.github.io/el-camino-de-brochero/)

**¿Cómo se levanta una iglesia entre todo un pueblo?** En esta aventura en tercera persona acompañás a José Gabriel Brochero desde su primera misa hasta sus últimos años. Cruzás las sierras a lomo de mula, guiás a un grupo de vecinos hacia Córdoba y ayudás a construir el templo de Villa del Tránsito, hoy Villa Cura Brochero.

El proyecto nació en Traslasierra, Córdoba, Argentina. Vivo en Villa Cura Brochero y quería experimentar con **OpenAI Codex**. La curiosidad por hacer un videojuego, que llegó hasta las pruebas con **Astra 6.3**, se convirtió en una forma de contar la historia de mi pueblo. El desafío que elegí fue que se sintiera el trabajo de cruzar un río, llevar luz a una familia o asentar una piedra junto a los vecinos.

| Camino a Córdoba | El farol del atrio |
| --- | --- |
| ![Los vecinos siguen a la mula de Brochero por la sierra](travesia.jpg) | ![Brochero protege la llama durante una ráfaga](farol.jpg) |
| **El arco del templo** | **La canonización en Roma** |
| ![Una piedra suspendida sobre la cimbra de madera](arco.jpg) | ![Recreación en tres dimensiones de la plaza de San Pedro](roma.jpg) |

## Cómo jugar

Abrí [el juego en GitHub Pages](https://ezefdeil.github.io/el-camino-de-brochero/) en un navegador con WebGL 2. Elegí la campaña completa o un capítulo. Hay 12 capítulos y un epílogo. Si tenés un minuto, probá **01 · Retomar desde el farol**. Cuando vuelen las hojas, cubrí la llama. Si se apaga, podés recuperar la brasa.

| Acción | Computadora | Pantalla táctil |
| --- | --- | --- |
| Desplazarte en modo manual | W, A, S, D o flechas | Palanca |
| Avanzar en una tarea guiada | Mantené W o ↑ | Mantené Avanzar o Empujar |
| Proteger el farol o regular fuerza | Espacio | Botón de la tarea |
| Apuntar a una mecha o estaca | Clic sostenido o A y D con Espacio | Mantené el dedo sobre el punto |
| Acelerar un traslado en escena | Mantené E | Mantené Acelerar |
| Omitir una escena | Enter | Omitir escena |
| Pausar | Escape | Botón de pausa |

La partida y la mezcla de sonido se guardan en el navegador cuando el dispositivo lo permite. El progreso de la web puede quedar separado del archivo local. En la pausa podés cambiar los traslados guiados por movimiento manual.

## Historia y dramatización

El recorrido reúne episodios documentados, entre ellos los viajes con ejercitantes, la colaboración de Madre Catalina y el cruce con Miguel Juárez Celman. Las conversaciones se escribieron para el juego. Las distancias y los tiempos se condensaron para que puedas intervenir en momentos clave. La [guía histórica](GUIA.md) identifica las recreaciones y enlaza las fuentes de cada episodio.

## Código fuente

El código está en [camp/](camp/), los recursos en [docs/](docs/) y las pruebas en [pruebas/](pruebas/). Para obtener una copia, cloná el repositorio:

```sh
git clone https://github.com/ezefdeil/el-camino-de-brochero.git
cd el-camino-de-brochero
```

## Cómo está hecho

| Parte | Tecnología y archivos |
| --- | --- |
| Mundo y personajes | Three.js r170 sobre WebGL 2. Geometría, materiales, iluminación y animación articulada en `sculpt.js`, `village.js` y `temple.js`. |
| Mecánicas y escenas | JavaScript, simulación a pasos fijos y cámara en tercera persona. `oficios.js`, `sierras.js`, `director.js` y `campaign.js`. |
| Interfaz y mapa | HTML, CSS, Canvas 2D, Pointer Events y almacenamiento local. `obra.html` y `frame.js`. |
| Sonido | Web Audio API y MP3. 215 pistas de voz sintética en español argentino, ambiente y efectos, cuatro temas instrumentales creados con Python, NumPy y FFmpeg. |
| Compilación y pruebas | Node.js para generar las dos ediciones y Playwright con Chromium para recorrer la campaña y simular entradas táctiles. |
| Publicación | GitHub Pages sirve el juego desde la raíz de este repositorio. La edición web con sus recursos por separado está en `docs/`. El juego se ejecuta en el dispositivo, sin cuenta ni servidor de lógica de juego. |

## Compilar y jugar sin conexión

Con Node.js 20 o posterior, desde la raíz del proyecto, ejecutá

```sh
node camp/forge.cjs
```

Abrí **`outputs/Brochero.html`** con el navegador. Contiene el motor, las imágenes, la música y las voces. No hace falta instalar dependencias para compilar. El mismo comando actualiza la edición web. Para verla localmente con Python, ejecutá `python -m http.server 8000 --directory docs` y abrí [localhost](http://localhost:8000/).

## Participar

Podés hacer un fork, adaptar la experiencia, proponer una corrección histórica o crear una versión comercial. La [licencia MIT](LICENSE) exige mantener los avisos de autoría y licencia. Los componentes de terceros conservan sus [condiciones y créditos](CREDITOS.md).

Si conocés el valle y un detalle te llamó la atención, contanos en [Issues](https://github.com/ezefdeil/el-camino-de-brochero/issues) en qué capítulo lo viste. Una foto con procedencia, una carta o una referencia de archivo pueden ayudar a reconstruir mejor esa parte de la historia.
