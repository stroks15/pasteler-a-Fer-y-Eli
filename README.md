# Fábrica de Pasteles Fer y Eli 🎂

Juego para Android (horizontal) inspirado en los clásicos de pastelería,
memorama y adivinanza de personaje de la era Windows Vista/7, con arte
original en SVG/CSS (estética skeuomórfica tipo Frutiger Aero) y audio
sintetizado con Web Audio API. Todo en español.

**v9:** pantalla de inicio e icono nuevos con Fer y Eli pasteleras 3D
integradas en la fábrica (Eli cabello largo suelto, solo poquito más
llenita, presenta el pastel corazón; Fer moño alto, delineado cat eye,
más delgada, con manga pastelera), y retratos de ambas en La Pastelería
junto al pedido y los puntos, sin tapar banda ni paneles.

## Los tres minijuegos

1. **La Pastelería** (el principal), con los mismos botones y funciones
   del clásico de las capturas de referencia: pared durazno con silueta
   de pastel, dispensadores colgando, televisión de pedido lavanda
   arriba a la izquierda, pantalla negra de puntos arriba a la derecha,
   banda gris segmentada ancha con plataforma de estrella, bote metálico
   a la derecha, máquina plateada con botones lavanda y pedal blanco con
   flechas verdes y cable sobre piso de ajedrez blanco/negro. Cada
   pedido empieza con el papel vacío: eliges el molde vacío, viertes la
   masa y el pastel se va haciendo paso a paso. El pastel avanza por estaciones con las flechas
   (Molde → Masa → Relleno → Betún → Decoración → Empaque; en Empaque la
   flecha derecha entrega y la izquierda regresa a corregir):
   - **Forma**: círculo, cuadrado, corazón.
   - **Masa**: chocolate, fresa, vainilla.
   - **Relleno** entre capas: crema, mora, limón.
   - **Betún**: chocolate, fresa, crema.
   - **Decoración** 2×2: carita, dulces, corazón, trébol.
   - **Chispas** (salero) y **vela**: botones de encender/apagar.
   - **Principiante**: molde, masa, betún y decoración · 90 s por pedido.
   - **Intermedio**: + relleno y chispas · 75 s.
   - **Avanzado**: + vela · 60 s.
   El pastel se ve por capas (masa, franja de relleno, betún
   chorreando, chispas, decoración y vela). Puntuación con bono por
   tiempo y racha; **Liam solo aparece cuando el pastel está mal** (o se
   acaba el tiempo), grande junto al bote, con el cuadro «Pastel
   incorrecto» del original, tira el pastel a la basura y desaparece.
   Al acertar no aparece: el pastel va a la plataforma de estrella.
   La primera vez hay una demo guiada de 3 pasos.
2. **Memorama**: cartas con volteo animado, 4 niveles progresivos
   (6 a 15 parejas) y tres comodines por nivel: **Vistazo** (voltea todas
   2 s), **Reloj** (+20 s) y **Bufón** (mezcla las cartas sin emparejar).
3. **Adivina el personaje**: personaje oculto tras la cortina; elige ojos,
   nariz, boca y sombrero. Tienes 6 intentos y cada uno dice qué rasgos
   ya coinciden (ojos, nariz, boca o sombrero). Al ganar o perder se abre la cortina.

Los récords, la demo vista y el silencio se guardan en el teléfono en un
JSON versionado con respaldo (`localStorage`), migrando los récords de la v1.
El botón 🔊 silencia la música y los efectos. El botón atrás del teléfono
vuelve al menú.

## Tecnología

- HTML5 + Vanilla JS, sin dependencias de runtime (`www/`).
- Empaquetado con **Capacitor 7** (`com.feryeli.purbleplace`).
- **Pastel acostado con efecto 3D (v6)**: el molde y el pastel van
  acostados sobre el papel de la banda, vistos en perspectiva inclinada
  desde arriba con grosor lateral sombreado (círculo en elipse, cuadrado
  en rombo en perspectiva y corazón achatado), igual en la banda, en el
  ejemplo de la TV de pedido y al volar a la basura. El molde vacío es
  una **charola de hornear como la del original (v6.1)**: baja y plana
  sobre el papel, borde metálico delgado brillante, interior hueco claro
  con sombra interior suave y poca altura lateral; al verter la masa,
  ésta llena la charola a ras del borde y de ahí crece el pastel.
- **Charola pegada a la banda y botones grandes (v6.2)**: el conjunto
  papel + charola + pastel se apoya sobre la superficie de la banda (el
  borde trasero del papel coincide con el borde superior de la banda y
  el frente queda sobre ella, con sombra de contacto), sin flotar sobre
  la pared, en todas las estaciones. Botones más grandes en paneles,
  pedal con flechas verdes, menú, dificultad, sonido y De nuevo,
  aplicando las skills gamedev instaladas: game-ui-ux (objetivos
  táctiles grandes, foco visible, verificado en 915×412, 960×432 y
  800×360 sin cortes), input-systems (toque directo sin retardo) y
  game-feel (squash al presionar con regreso a reposo).
- **Escena con las proporciones del original (v7)**: la banda ya no es
  una tira, es una superficie superior ancha gris oscuro en perspectiva
  (trapecio con segmentos y costuras diagonales que convergen, laterales
  que se pierden hacia atrás y borde frontal con rodillos). El papel
  blanco va acostado en perspectiva sobre esa superficie y el pastel,
  grande, se apoya en él con sombra de contacto y se mueve por
  estaciones sobre la banda; la plataforma lavanda con estrella amarilla
  queda a la derecha al nivel de la banda, saliendo hacia el frente.
  Pared durazno con dispensadores grandes al centro, TV de pedido arriba
  a la izquierda, pantalla negra arriba a la derecha, máquina plateada
  con botones lavanda grandes de ícono protagonista y etiqueta pequeña,
  piso de ajedrez blanco/negro en perspectiva, pedal blanco con dos
  botones verdes redondos grandes y cable negro a la izquierda, y bote
  metálico grande en primer plano a la derecha.
- **Pastel con forma y altura, sin defecto y columnas alineadas
  (v7.1)**: la cara superior va en perspectiva suave (ry/rx = 0,60) para
  que corazón, círculo y cuadrado se lean al instante, con altura
  lateral generosa que crece por estación y líneas entre capas (masa,
  relleno, betún); la charola vacía sigue baja. Nada viene
  preseleccionado: el papel empieza vacío, hay que tocar primero la
  base/forma y elegir en orden; la flecha no avanza sin elegir
  («Elige primero…» con sacudida del panel) y no se entrega incompleto.
  Cada panel de opciones va centrado bajo el dispensador/manga que hace
  esa función (forma, masa, relleno, betún/cobertura, decoración,
  chispas y vela), con la estación activa resaltada en ambos.
- **Punta del corazón hacia el jugador (v7.2)**: los dos lóbulos del
  corazón quedan hacia atrás (hacia los dispensadores) y la punta,
  larga y afilada, apunta hacia el frente de la banda, centrada sobre
  el papel, como el corazón rosa del original. Aplica en la charola
  vacía, la masa en charola, el pastel completo, el ejemplo de la TV
  de pedido y el pastel que Liam tira a la basura.
- **Corazón acostado en el plano de la banda (v7.3)**: la silueta del
  corazón va tendida sobre la superficie de la banda, vista en
  perspectiva desde arriba: los dos lóbulos/círculos hacia atrás,
  pegados hacia la pared y los dispensadores, y la punta larga hacia
  el frente, apuntando al jugador, como el corazón rosa del original.
  Cara superior amplia y acostada (profundidad ~0,55 del ancho) con
  grosor lateral moderado y capas visibles: ni parado de frente ni
  aplastado sin forma. Aplica en la charola vacía, la masa, el pastel
  completo, el ejemplo de la TV y el pastel que Liam tira; la
  decoración de corazón también va acostada sobre la cara superior.
- **Rediseño isométrico 3/4 (v8)**: La Pastelería se rediseñó como la
  referencia clásica sin tocar la lógica (menú, dificultades, puntos/
  racha, De nuevo, 7 estaciones, sin selección por defecto, paneles
  centrados bajo su manga y Liam solo al fallar). Banda transportadora
  en perspectiva isométrica con segmentos oscuros divididos por
  costuras diagonales que convergen, bordes metálicos, rodillos al
  frente, entrada desde la izquierda y plataforma morada con estrella
  amarilla al final derecho en la misma perspectiva. El pastel es más
  chico y proporcional al ancho de la banda, asentado sobre una
  servilleta/base cuadrada blanca inclinada al ángulo de la banda, con
  sombra de contacto suave bajo la base y el pastel, sin flotar; el
  corazón sigue acostado con la punta hacia el jugador y los lóbulos
  hacia la pared, y el movimiento entre estaciones sigue el eje de la
  banda. Dispensadores superiores con volumen 3D brillante, lucecitas
  de colores, batidoras y boquillas con rayas de caramelo, alineados
  sobre su panel. Paneles metálicos frontales integrados en la
  estructura, con botones morados en relieve, ícono protagonista y
  etiqueta mínima en español. Pedal con dos botones físicos 3D redondos
  verdes sobre base blanca inclinada y cable negro al lateral. Pared
  salmón/durazno con silueta sutil de pastel gigante y marcos laterales
  azul brillante como parte de la escena, pedido arriba a la izquierda
  con vista previa isométrica y marcador de puntos retro digital arriba
  a la derecha. Arte SVG/CSS original inspirado, sin copiar assets de
  Microsoft.
- **Pantalla completa real (v5)**: sin barras ni marco oscuro. La altura de
  diseño es 720 y el ancho sigue la proporción real de la pantalla, así la
  fábrica, la banda, los paneles y el piso ocupan todo el ancho (también en
  20:9 y 21:9) sin deformar caras ni texto; respeta las zonas seguras del
  notch. En Android el APK oculta las barras de estado y navegación con
  modo inmersivo pegajoso (reaparecen al deslizar desde el borde) y la
  orientación sigue bloqueada en horizontal.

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
  styles.css   estética del clásico (pared durazno, máquina plateada, botones lavanda, pedal verde)
  game.js      lógica, arte SVG, audio sintetizado y navegación
  logo.js      portada madre e hija incrustada (data URI JPEG)
  liam.js      Liam pastelero incrustado (data URI JPEG)
icono.b64      icono de la app en base64 (lo decodifica Actions)
tests/
  logica.test.js
capacitor.config.json
.github/workflows/build-apk.yml
```

> Icono: el workflow decodifica `icono.b64` (icono cuadrado de la
> portada madre e hija) y genera los mipmaps de todas las densidades,
> el icono redondo y el adaptable con fondo rosa, reemplazando el
> predeterminado de Capacitor antes de compilar.

## Ideas tomadas de kaloclip-skill y de gamedev-skills

De **kaloclip-skill** (skill para videos publicitarios con API de pago;
no se ejecutó su CLI ni se gastaron créditos/claves) se tomaron solo
ideas gratuitas de presentación: gancho visual en los primeros
segundos (portada madre e hija + «¡Toca un juego y a hornear!»),
demo guiada de 3 pasos la primera vez y momentos de recompensa
celebrados (campana y puntos al acertar; Liam solo al fallar). No se tomó la
generación de video/guion con IA porque cuesta créditos y el juego
no la necesita.

De **awesome-gamedev-agent-skills** (skills ya auditadas en local):
game-ui-ux (foco visible, modal con foco, pantalla completa), game-feel
(pop del pastel, celebraciones, respeto a `prefers-reduced-motion`),
audio-design (la música baja bajo campana/error, variación de tono),
input-systems (Enter entrega, Esc vuelve, sin repetición de tecla),
save-systems (guardado versionado con respaldo y migración),
performance-optimization (animaciones pausadas con la pestaña oculta),
level-design (enseñar antes de presionar: demo y dificultades
progresivas) y web-game-playtest (playtest con clics reales y
capturas). No aplican platformer ni physics-tuning: no hay saltos
ni física de cuerpos en este juego.

## v10 (local, sin subir)
La Pastelería con el diseño de la propuesta 3D glossy: escena generada con Fer y Eli de cuerpo completo integradas (Eli izquierda presentando el pedido, Fer derecha junto al bote), dispensadores brillantes, banda isométrica, plataforma con estrella, piso ajedrez; encima los elementos reales (pedido rosa con moño, pastel, paneles morados en relieve, pedal, PUNTOS/RACHA). «Corazón» bien escrito. Inicio e icono v9 se conservan.
