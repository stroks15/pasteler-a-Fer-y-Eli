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
2. **Memorama**: cartas con volteo animado y 4 niveles progresivos
   (6, 9, 11 y 16 parejas). Los comodines son **cartas del tablero**,
   como en el original: el **ojo** voltea todas 2 s, el **reloj** da
   +20 s y el **bufón** mezcla las parejas que faltan.
3. **Adivina el personaje**: personaje oculto tras la cortina; elige ojos,
   nariz, boca y sombrero. Tienes 6 intentos y cada uno dice **cuántos**
   rasgos coinciden, pero no cuáles (la pista del original), con el
   historial de intentos a la vista. Al ganar o perder se abre la cortina.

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

## v11
Sin título en La Pastelería, pedido arriba, Fer y Eli solo explican reglas al inicio y se retiran, Liam niño pastelero animado por poses tira el pastel al bote, banda con movimiento, molde/pastel con volumen desde la primera capa y dispensadores que aparecen solo cuando su estación se ocupa.

## v12 (local, sin subir ni compilar)

Réplica fiel de **Purble Place** (Comfy Cakes / Purble Pairs / Purble
Shop) conservando solo lo aprobado: Fer, Eli y Liam, el nombre
«Fábrica de Pasteles Fer y Eli», español total y todas las correcciones
v11 (sin título en La Pastelería, pedido arriba, Fer y Eli solo explican
las reglas al inicio y se retiran, Liam animado tira el pastel al bote,
banda en movimiento, pastel con volumen, dispensadores que aparecen
solo al ocuparse su estación, sin selección por defecto, pantalla
completa, inicio e icono).

### Análisis del zip de Edgar (sin ejecutar nada)

El zip contiene un instalador Inno Setup de winaero.com, «Windows 7
Games for Windows 11, 10 and 8» v4.3 (ejecutable PE32; su sha256
coincide con el publicado). El payload va comprimido y no trae texto
«Purble» en claro. **No se ejecutó el instalador ni se copiaron assets
de Microsoft**: la réplica se hizo desde el conocimiento del juego
original y las capturas de referencia de Edgar
(`13520_1_m4q3.jpg`, `13520_0_j4ta.jpg`, `12416_10_g6qw.jpg`), con
arte SVG/CSS propio como en las versiones anteriores.

### Qué se replicó por minijuego

- **La Pastelería (Comfy Cakes)**: estaciones y orden del original
  (Molde → Masa → Relleno → Betún → Decoración → Chispas y vela →
  Empaque, con la flecha verde derecha entregando en Empaque);
  dificultades Principiante / Intermedio / Avanzado con atributos
  crecientes (forma, masa, betún y decoración → + relleno y chispas →
  + vela) y menos tiempo por pedido (90 / 75 / 60 s); pedido en la
  tarjeta/TV de arriba; puntos por acierto con desglose visible
  (pedido + bono por tiempo + bono por racha); entrega incorrecta o
  sin tiempo consume el pedido, corta la racha y Liam lo tira al bote
  antes de que entre el siguiente.
- **Memorama (Purble Pairs)**: los comodines dejaron de ser botones
  laterales y ahora son **cartas del tablero** como en el original:
  el **ojo** voltea todas las cartas 2 segundos, el **reloj** suma
  20 segundos y el **bufón** mezcla las parejas que faltan; al
  voltearse quedan usadas a la vista y no cuentan como carta de
  pareja (si ya había una abierta, sigue abierta, salvo con el
  bufón). Tableros crecientes por nivel con temporizador: nivel 1
  5×3 (6 parejas + 3 comodines, 90 s), nivel 2 7×3 (9 parejas, 120 s),
  nivel 3 5×5 (11 parejas, 150 s) y nivel 4 7×5 (16 parejas, 180 s).
  A la derecha queda solo la leyenda que explica las tres cartas.
- **Adivina el personaje (Purble Shop)**: rasgos ojos / nariz / boca /
  sombrero con 6 intentos y la pista del original: cada intento dice
  **cuántos** rasgos coinciden («Coinciden 2 de 4 rasgos… pero no te
  digo cuáles»), sin revelar cuáles; el historial muestra los 6
  intentos con su miniatura y su número de coincidencias, y al ganar
  o agotar los intentos se abre la cortina y se revela el personaje.

### Qué no se pudo verificar

- El instalador no se ejecutó, así que no se contrastó contra el
  binario original: los valores exactos del original (segundos por
  pedido/nivel, puntos por pareja y por acierto, número de intentos)
  son los ya aprobados en versiones anteriores, no cifras extraídas
  del juego de Microsoft.
- No se verificó en el teléfono de Edgar ni se compiló el APK: la v12
  quedó solo en local, esperando su sí para subir y compilar.
- Audio, botón atrás e inmersivo en Android siguen sin probar en
  dispositivo (igual que en v10/v11).

## v13 — Réplica del original (zip Windows 7 Games)

A petición de Edgar, el juego vuelve a ser tal cual el Purble Place original:
TV de pedido arriba a la izquierda, marcador negro de puntos arriba a la
derecha, máquinas dispensadoras colgantes todas presentes en su disposición
(principiante: molde, batidoras, conos de betún y frascos; intermedio/
avanzado: seis máquinas con relleno y chispas/vela), banda ancha en
perspectiva, plataforma lavanda con estrella, bote cromado, mueble metálico
con paneles lavanda bajo cada máquina, piso de ajedrez y pedal blanco con
dos botones verdes y cable. Se revierten los cambios v11 que se apartaban
del original (pedido arriba y dispensadores que aparecían al ocuparse).
Solo se conservan de lo nuestro los personajes Fer, Eli y Liam y el nombre
«Fábrica de Pasteles Fer y Eli». Arte generado propio estilo equivalente,
sin assets de Microsoft. Memorama con comodines en el tablero y Adivina el
personaje con pista por número, como el original.

## v14 — Liz, jefa supervisora, en la pantalla de inicio

A petición de Edgar, se creó a Liz como jefa supervisora (niña de cabello
largo negro, gorro de chef con moño morado, blusa blanca con botones
morados, delantal morado, libreta y lápiz, mano en la cintura) y se
incorporó a la pantalla de inicio supervisando la fábrica: Eli a la
izquierda presentando el pastel, Liz al centro-fondo junto a la banda con
su libreta mirando el trabajo, y Fer a la derecha con su manga pastelera,
con la misma luz y sombras, sin montaje. Título, botones de los 3 juegos
y el resto de la v13 quedan intactos. El mismo arte se usa en la pantalla
de reglas de La Pastelería.

## v15 — Liz más pequeña (9 años)

Corrección de Edgar: Liz tiene 9 años y es más pequeña. Se regeneró el
arte de inicio para que Liz se vea claramente niña, con estatura
infantil (su gorro llega a la altura del pecho de Fer y Eli), supervisando
al centro junto a la banda con su libreta, integrada sin montaje. Título,
botones y el resto quedan intactos.

## v16 — Yola, hermana de Eli, en la pantalla de inicio
Arte de inicio regenerado con los 4 personajes integrados sin montaje:
Eli a la izquierda con pastel de corazón, Yola junto a ella presentando
pastel blanco con fresas (cabello a los hombros balayage castaño a rubio
dorado, raya de lado), Liz pequeña de 9 años supervisando al centro
junto a la banda con su libreta y Fer a la derecha con su manga.

## v17 — Eli con cola de caballo en la pantalla de inicio
Misma imagen de inicio v16 (Eli, Yola, Liz pequeña supervisando y Fer),
con un solo cambio pedido por Edgar: Eli lleva cola de caballo alta y
recogida, cabello negro tirante hacia atrás cayendo por la espalda, con
su gorro de chef y moño rosa acomodados. Todo lo demás intacto.

## v18 — Volumen 3D, torres de 2-3 pisos y pedido en la franja azul (local, sin subir)

A partir de la captura de Edgar (franjas azules laterales, TV de pedido
arriba a la izquierda tapando la fábrica, paneles lavanda,
dispensadores arriba):

1. **Molde/charola y pastel con volumen 3D real desde la primera
   capa**: paredes altas del molde con extrusión metálica gruesa,
   borde grueso brillante, pared interior y fondo hundido en
   perspectiva, masa abombada a ras, cuerpo con extrusión lateral
   gruesa por capas (betún chorreando, masa, relleno, masa) con
   separadores, cara superior en perspectiva con filo y brillo,
   luz/sombra laterales y sombras de contacto. Círculo, cuadrado y
   corazón (punta hacia el jugador) en cada etapa: molde vacío, masa,
   relleno, betún y decoración.
2. **Avanzado con torres de 2 o 3 pisos**: cada piso se arma por
   separado (Molde → Masa → Relleno → Betún) con «Piso 1 de 3» visible
   en la UI; los pisos terminados quedan apilados con volumen junto al
   piso en curso sobre la banda y al final la decoración, las chispas
   y la vela van sobre el piso superior, antes de Empaque. El pedido
   muestra la torre y el texto por pisos. La comparación es piso por
   piso y Liam dice qué piso falló («Revisa el betún del piso 2»).
   Puntos según pisos (+140 por piso extra) y más tiempo (2 pisos =
   90 s, 3 pisos = 120 s). Principiante e Intermedio siguen de 1 piso.
3. **Pedido + cronómetro en la franja azul izquierda**, bajo el botón
   Menú y sobre «De nuevo», sin tapar la fábrica ni los dispensadores:
   imagen del pastel a crear más grande y cronómetro con anillo +
   barra + segundos. El ancho y el contenido de la tarjeta siguen la
   proporción real de la pantalla (`--fx`), así que en pantallas sin
   franja ancha (p. ej. 1280×720) se angosta y tampoco tapa el panel
   Forma ni «De nuevo». Los textos que decían «pedido de arriba» /
   «pastel de la televisión» ahora dicen «pedido de la izquierda».

Verificación: `node --check www/game.js`, `npm test` (17 pruebas,
incluye crearPedido avanzado de 2-3 pisos y comparar detectando el
piso equivocado) y playtest con clics reales en Chromium a 915×412
(principiante completo, avanzado 2 pisos correcto) y 960×432
(intermedio completo, avanzado 3 pisos correcto, avanzado incorrecto
en el piso 2 con Liam tirando la torre), más geometría del pedido a
1280×720; cero errores de consola. Capturas `v18-*.png` en
`pasteleria-fer-y-eli-capturas/`, revisadas contra la captura de Edgar.
Sin subir ni compilar; falta su prueba en el teléfono.

### Análisis del XAPK (sin ejecutar ni copiar assets)

`purble-place-original-1.9.2` (xapk), paquete
`com.noonecares.purbleplace` v1.9.2 (version_code 9): es un clon hecho
en **Unity con IL2CPP y anuncios** (Unity Ads; permisos INTERNET y
AD_ID), **no** el juego de Microsoft. De su lógica se documentaron
solo los nombres de clases como referencia de diseño —`Cake`,
`CakeGenerator`, `CakeSequence`, `CakeShape`, `CompareCakes`,
`IncorrectCake`, `possibleCakeBase{Hearts,Rounds,Squares}`,
`possibleCakeIcings*`, `possibleCakeStickers`, `pointsPerCake`,
`incorrectCakePenalty`— que confirman el modelo ya usado aquí (base
corazón/redonda/cuadrada, betunes, decoraciones, comparación contra el
pedido, puntos por pastel y penalización por pastel incorrecto). No
se ejecutó el paquete ni se copió ningún asset: todo el arte sigue
siendo SVG/CSS propio.

## v19 — Consolas laterales integradas a la máquina (local, sin subir)

A pedido de Edgar («aprovecha el espacio de azul del otro lado e
integra las indicaciones del pastel y del cronómetro con los botones
y con el juego para que no se vea tan mal integrado»), ambas franjas
azules son ahora los laterales metálicos de la fábrica, con remaches,
rieles y pantallas lavanda a juego con los paneles de estaciones:

- **Izquierda:** botón Menú, pedido grande (imagen de la torre/pastel
  e indicaciones por piso) y botón De nuevo, todo en la misma carcasa.
- **Derecha:** sonido, cronómetro grande con anillo + barra + segundos,
  pantalla negra de PUNTOS/RACHA, selector de Nivel vertical y la
  estación actual, integrados en el lateral.
- El centro queda libre para fábrica, dispensadores, banda y paneles:
  las consolas miden 196px×--fx y no tapan el primer/último panel ni
  a 1280×720 (sin franja ancha). Sin barra superior: la escena ocupa
  todo el alto (402+203+115=720). Los tamaños verticales no siguen a
  --fx para que en pantallas anchas nada se salga por abajo ni tape
  los botones de nivel.

Verificación: `node --check www/game.js`, `npm test` (17/17) y
playtest con clics reales en Chromium a 915×412, 960×432 y 1280×720
(principiante completo y avanzado torre de 3 pisos correcta en cada
tamaño, cambiando de nivel desde la consola derecha), cero errores de
consola. Capturas `v19-*.png` en `pasteleria-fer-y-eli-capturas/`.
Sin subir ni compilar; falta su prueba en el teléfono.

## v20 — Decisión en la estrella y Liam con interacción física

- Laterales integrados confirmados en Principiante, Intermedio y Avanzado.
- Al entregar (y al acabarse el tiempo), el pastel o la torre viaja por la
  banda sin detenerse y **justo cuando va pasando sobre la plataforma de la
  estrella** se decide si pasa: si pasa, sigue de largo celebrando con puntos
  al pasarla; si no pasa, ahí mismo se marca el error y Liam
  entra caminando, se agacha, toma el pastel de la estrella con ambas manos,
  gira el cuerpo y lo lanza en arco con gravedad y sombra hasta caer dentro
  del bote, con salpicadura; luego mira el bote y se retira caminando.
- Motor honesto (Prompt Master §20): animación 2.5D por poses y
  transformaciones CSS/WAAPI en el navegador, no actuación 3D real tipo Veo.
  La interacción mano-pastel-bote es continua, sin teletransporte.
- Capturas v20- en `pasteleria-fer-y-eli-capturas/`: moldes solo
  (corazón/círculo/cuadrado), primer piso, pisos apilándose, torre armada,
  llegada a la estrella, pasa/no pasa y Liam tomando/cargando/lanzando/bote.

## v21 — Comfy Cakes literal (recreación nativa offline)

Referencia analizada: la página de Comfy Cakes que compartió Edgar
(solo como referencia visual/de reglas; la app NO abre la página, no
usa WebView ni iframe, no contiene su URL ni depende de red: todo es
código propio offline con arte equivalente, sin assets del sitio).
Solo es nuestro el menú de inicio «Fábrica de Pasteles Fer y Eli»
con Fer, Eli, Yola y Liz, el icono y los otros dos minijuegos.

Elemento por elemento, como el juego de la página:

- Pedido en pantalla a la izquierda; máquinas sobre la banda y
  paneles bajo cada máquina: 1 Moldes, 2 Masa, 3 Relleno, 4 Betún,
  5 Adornos, 6 Acabados.
- Moldes cuadrado, círculo o corazón; masa fresa, chocolate o
  vainilla; relleno rosa, amarillo o café entre capas; betún
  OPCIONAL (sin betún, chocolate, fresa o crema); adorno gomitas,
  corazón, carita o trébol; en Avanzado un solo efecto: azúcar o
  soplete (nunca ambos).
- Flujo: molde una vez, masa y relleno entre capas, betún arriba,
  adorno, efecto y salida. Flechas retroceden/avanzan un cuadro;
  retroceder permite corregir antes de enviar.
- Al final de la banda: si coincide se empaca en caja con lazo y se
  envía; si no, va a la basura. Sin personaje chef (Liam eliminado
  de La Pastelería), sin estrella y sin monedas de Vistazo.
- Principiante: 1 capa, un pastel a la vez, banda manual sin
  temporizador, meta 5. Intermedio: 2 capas con relleno, varios
  pasteles del mismo pedido (cola visible en la banda),
  temporizador de banda por inactividad, meta 5. Avanzado: 3 capas,
  efecto azúcar o soplete, temporizador más corto, meta 6.
- Tres pasteles incorrectos = fin del juego, con pantalla en
  español de puntos y Reintentar / Volver al menú.
- Equivalencias internas (ids históricos, no visibles): chispas =
  azúcar, vela = soplete, rellenos crema/mora/limón = rosa/amarillo/
  café.
- Límites honestos: la cola de Intermedio/Avanzado muestra los
  siguientes pasteles del mismo pedido y se arman uno a uno en la
  banda (no se decoran varios a la vez en paralelo); los segundos
  exactos del temporizador de banda (18/12) son inferencia nuestra,
  la página solo dice que en Avanzado avanza antes; la puntuación
  final es aproximada (pasteles, errores y racha), no la fórmula
  interna del original.

## v22 — Selector de dos juegos y correcciones de molde/betún
- Al abrir la app aparece un selector con 2 juegos: (1) Fábrica de
  Pasteles Fer y Eli con su icono/portada y menú con personajes;
  (2) Pastelería clásica, recreación propia fiel de la mecánica
  clásica (sin extraer código ni assets de ninguna página, sin
  iframe ni URL, offline), sin personajes y con presentación
  clásica diferenciada. Botón «Cambiar juego / Juegos» para volver
  al selector. Ambos comparten motor de pastelería.
- Niveles con pisos claros: Principiante 1 piso, Intermedio 2,
  Avanzado 3, en pedido, velo de niveles y estación.
- El molde es metálico vacío y cambia al color de la masa solo
  cuando se agrega la masa, en el primer piso y en todos.
- El betún no se agrega solo: ninguna capa de betún (ni relleno ni
  adorno) se pinta hasta que el jugador la elige en su estación;
  la línea amarilla solo aparece si elige relleno amarillo o betún
  crema.

## v23 — Dos juegos, dos APK

- **APK principal (una sola app con selector):** workflow «Compilar APK»
  (`.github/workflows/build-apk.yml`). Al abrir, selector: Juego 1
  «Fábrica de Pasteles Fer y Eli» (nuestro, offline) y Juego 2
  «Purble Place», que en Android abre la pantalla nativa WebView
  `nativo/Juego2Activity.java` (adaptación a Java del proyecto de la rama
  `agregar-purble-place/purble-place-android`, con su `GAME_URL` y
  `BLOCK_ADS` tal cual; necesita internet; atrás regresa al selector).
  El workflow copia la actividad al proyecto Capacitor generado, registra
  la actividad y el permiso de internet en el manifiesto y añade el
  puente JS `Juego2Nativo.abrir()` en la MainActivity. En navegador,
  Juego 2 solo muestra un aviso en español, sin iframe.
- **APK aparte de Purble Place:** carpeta `purble-place-android/` sin
  alterar, con su workflow «Compilar APK Purble Place»
  (`.github/workflows/build-purble-place.yml`, artifact
  `PurblePlace-Android-APK`). Se compila sola cuando cambia esa carpeta
  o a mano con workflow_dispatch.
- Ajuste pantalla completa Juego 2 (ambas APK): fondo cielo rosa en
  vez de azul/negro, zoom bloqueado, escala inicial 100 e inyección
  JS al cargar que centra el canvas/contenedor del juego y lo escala
  extendida a 100vw×100vh exactos sin recorte, aunque estire, con viewport-fit=cover. Aplicado en
  `nativo/Juego2Activity.java` y en la app propia
  `purble-place-android` (MainActivity.kt, layout y tema).

## v24
- Juego 2: plugin Capacitor `Juego2` registrado antes de `super.onCreate()` (el puente anterior se añadía tras cargar la página y JS no lo veía: salía el aviso de internet). Precarga al abrir el selector y WebView reutilizable.
- Rendimiento: capa hardware, caché/domStorage, audio sin gesto, inyección de pantalla completa con observador que se desconecta.
- APK sola: nombre e icono «Fábrica de Pasteles Fer y Eli» y portada de inicio sin botones mientras carga.
