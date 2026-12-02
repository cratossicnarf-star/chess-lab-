# Chess Lab

Plataforma en español de entrenamiento de ajedrez: Stockfish WASM 19.0.1 (lite, un hilo), chess.js 1.4.0, 15 variantes guiadas, tres mejores líneas, barra de evaluación, flechas, historial PGN, FEN, inversión del tablero, promoción, deshacer y dificultad Elo UCI. El Elo se ajusta al rango anunciado por el motor y es aproximado; máxima fuerza elimina el límite, pero sigue siendo la compilación lite y una búsqueda breve. Las aperturas son líneas fijas, no árboles completos; una alternativa legal puede quedar fuera de la variante. Las pistas de apertura muestran la línea elegida, no necesariamente la mejor jugada del motor. El análisis usa el motor sin límite de fuerza y profundidad configurable. En entrenamiento el rival reproduce la línea elegida; al acabar puede continuarse contra Stockfish.

## Publicar en GitHub Pages
1. Crea un repositorio público vacío, por ejemplo `chess-lab`.
2. Descomprime este ZIP y sube **todo** el contenido de la carpeta del proyecto (incluida `.github/workflows/pages.yml`). Si usas la interfaz web, comprueba que la carpeta oculta `.github` también se subió. Alternativamente usa Git:
   ```bash
   git init
   git add .
   git commit -m "Chess Lab inicial"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/chess-lab.git
   git push -u origin main
   ```
3. En Settings > Pages > Build and deployment, selecciona GitHub Actions.
4. En Actions ejecuta «Publicar Chess Lab» si no arrancó automáticamente. Revisa el resultado del test y el build. Cuando termine, Pages mostrará la URL del sitio.

## Ejecutar localmente
Con Node.js 22 y acceso a npm: `npm install`, `npm test`, `npm start`. Abre http://127.0.0.1:8080. No abrir directamente index.html: los módulos y el worker necesitan HTTP. El build genera `dist/` con dependencias locales; no requiere CDN en ejecución.

## Verificación y límites
Se comprobó la sintaxis JavaScript de los archivos fuente. Este entorno no pudo acceder al registro npm (EAI_AGAIN), así que no se pudieron instalar las dependencias, ejecutar las pruebas de apertura ni verificar el motor/navegador. El workflow ejecuta las pruebas antes de publicar. No se ha creado ni publicado un repositorio remoto. No incluye cuentas, multijugador, clasificación en línea ni persistencia de estadísticas.

## Licencias
Código propio bajo GPL-3.0; conserva la licencia y atribuciones. Stockfish.js: https://github.com/nmrugg/stockfish.js ; paquete fijado https://www.npmjs.com/package/stockfish/v/19.0.1 ; Stockfish original https://github.com/official-stockfish/Stockfish . Al distribuir el WASM, proporciona su código fuente correspondiente (incluidas instrucciones y archivos de compilación) conforme a GPLv3. chess.js BSD-2-Clause, https://github.com/jhlywa/chess.js/tree/v1.4.0 . El build copia licencias de dependencias y la página de atribuciones.
