# Juegos de mesa en español

Ayudas no oficiales, hechas por fans, para jugar en español juegos de mesa con cartas en inglés. Cada juego y sus ilustraciones pertenecen a sus autores.

- `docs/`: la web, que GitHub Pages publica tal cual. `docs/index.html` es la portada.
- `docs/four-souls/`: *The Binding of Isaac: Four Souls*.
- `docs/dinosaur-island/`: *Dinosaur Island*.
- `herramientas/`: por juego, las traducciones y los scripts que generan sus datos.

**Probar en el PC:** `python -m http.server 8000 -d docs` y abrir `http://localhost:8000`. En el teléfono, la cámara exige https.

## Agregar otro juego

1. Crea `docs/nombre-del-juego/` con su propio `index.html`, `manifest.json` y `sw.js`. Puedes partir de una copia de Four Souls.
2. Usa nombres propios para las cachés de `sw.js` y las claves de `localStorage` (Four Souls usa `cuatro-almas-` y `fs`; Dinosaur Island, `dino-island-` y `di`), para que los juegos no se mezclen.
3. Agrega su tarjeta en `docs/index.html` y, en `docs/sw.js`, sus imágenes y un número de versión nuevo.

## Four Souls

### Corregir una traducción

1. En `herramientas/four-souls/unicos_v1.txt`, busca la frase en inglés y anota su número.
2. Cambia la línea con ese número en `herramientas/four-souls/tr/*.txt`. Una frase vale para todas las cartas que la usan.
3. Las frases simples («Gain 3¢», «Loot 2») salen de los patrones de `scripts/armar.py`.
4. Desde `herramientas/four-souls/`: `python scripts/armar.py` avisa si falta algo o si no coinciden los números. Después, `python scripts/publicar.py CARPETA_IMG` rehace `datos.json`, `idx.bin` y las miniaturas (necesita Pillow y numpy).

`CARPETA_IMG` se crea con `minis.py` a partir de la planilla de fssheet.com exportada a xlsx (unos 570 MB, no incluida). `hojas.py` y `lista.py` leen esa misma planilla.

### Escáner

`escaner.js` compara la ilustración con `idx.bin`, sin enviar nada a internet. `simular.py` y `probar_escaner.js` miden los aciertos con fotos simuladas.

### Guías

`manual.js` tiene la guía completa, un bloque por capítulo; `guia.js`, la guía rápida. En el manual, `K(número, 'pie')` muestra la carta `img/número.webp`. Al publicar cambios grandes, sube el número de versión al comienzo de `sw.js`.

## Dinosaur Island

**Corregir una traducción:** cambia el texto en `herramientas/dinosaur-island/cartas.py` y, desde esa carpeta, ejecuta `python scripts/publicar.py CARPETA`. Rehace `datos.json`, `idx.bin` e `img/` (necesita Pillow, numpy y opencv).

`CARPETA` se crea con `python scripts/extraer.py "…/Tabletop Simulator/Mods" CARPETA`, que saca las imágenes de los mods 2046639485 (inglés) y 2042665650 (español). Hay que haberlos abierto antes en Tabletop Simulator. Las 16 cartas de solitario solo están en inglés; su traducción es propia.

**Escáner:** `escaner.js` compara la carta entera y, en objetivos y solitario, además el texto y la barra de duración, porque el resto del dibujo es igual. Si cambias las cajas o las rejillas, cámbialas también en `publicar.py`. `simular.py` y `probar_escaner.js` miden los aciertos.

**Guía y ayudas:** `guia.js` tiene un bloque por capítulo; `jugar.js`, la ronda paso a paso, la fuga y la puntuación. Al publicar cambios grandes, sube la versión en `sw.js`.

Tipografías: Londrina Solid, Nunito, Bungee y Bungee Inline, de Google Fonts (licencia OFL).
