# Fábrica de Pasteles Fer y Eli 🎂

Juego para Android (horizontal) inspirado en los clásicos de pastelería,
memorama y adivinanza de personaje de la era Windows Vista/7, con arte
original en SVG/CSS (estética skeuomórfica tipo Frutiger Aero) y audio
sintetizado con Web Audio API. Todo en español.

## Los tres minijuegos

1. **La Pastelería** (el principal): cinta transportadora animada,
   dispensadores que vierten, paneles metálicos con botones lavanda y
   botones verdes grandes. Arma el pastel del pedido: forma
   (corazón/círculo/cuadrado), masa (chocolate/vainilla/fresa), betún,
   chispas y decoración (vela/corazón/trébol/carita).
   - **Principiante**: forma, masa y betún · 90 s por pedido.
   - **Intermedio**: + chispas · 75 s.
   - **Avanzado**: + decoración · 60 s.
   Puntuación con bono por tiempo y racha; al entregar mal se marcan los
   paneles que hay que revisar.
2. **Memorama**: cartas con volteo animado, 4 niveles progresivos
   (6 a 15 parejas) y tres comodines por nivel: **Vistazo** (voltea todas
   2 s), **Reloj** (+20 s) y **Bufón** (mezcla las cartas sin emparejar).
3. **Adivina el personaje**: personaje oculto tras la cortina; elige ojos,
   nariz, boca y sombrero. Tienes 6 intentos y cada uno dice cuántos de
   los 4 rasgos coinciden. Al ganar o perder se abre la cortina.

Los récords de cada juego se guardan en el teléfono (`localStorage`).
El botón 🔊 silencia la música y los efectos. El botón atrás del teléfono
vuelve al menú.

## Tecnología

- HTML5 + Vanilla JS, sin dependencias de runtime (`www/`).
- Empaquetado con **Capacitor 7** (`com.feryeli.purbleplace`).
- Escenario 1280×720 con escalado *aspect-fit* (letterbox): no se deforma
  en ningún teléfono. Orientación horizontal bloqueada.

## Descargar el APK

Cada `push` a `main` compila el APK automáticamente con GitHub Actions
(Node 22 + Java 21 + Android SDK). Para descargarlo:

1. Entra a la pestaña **Actions** del repositorio.
2. Abre la corrida **«Compilar APK»** más reciente.
3. Descarga el artefacto **«Fabrica-de-Pasteles-Fer-y-Eli-APK»** y
   descomprime el `.apk` para instalarlo.

También puedes lanzarlo a mano con **Run workflow** (`workflow_dispatch`).

## Desarrollo local

```bash
npm install
npm test          # pruebas de la lógica pura (Node)
npm run servir    # sirve www/ en http://localhost:8080
npx cap add android   # solo la primera vez
npx cap sync android
```

Enlaces directos para probar cada pantalla: `#pasteleria`, `#memorama`,
`#personaje`.

## Estructura

```
www/
  index.html   pantallas: menú, pastelería, memorama, personaje
  styles.css   estética Vista/Frutiger Aero (metal, lavanda, ajedrez)
  game.js      lógica, arte SVG, audio sintetizado y navegación
  logo.js      logo de Fer y Eli incrustado (data URI JPEG)
tests/
  logica.test.js
capacitor.config.json
.github/workflows/build-apk.yml
```

> Nota: el icono de la app Android es el predeterminado de Capacitor
> (la carpeta `android/` se genera en Actions y no se versiona). Para
> poner el icono cuadrado de Fer y Eli hay que generar los mipmaps y
> versionar la carpeta `android/` o añadir un paso al workflow.
