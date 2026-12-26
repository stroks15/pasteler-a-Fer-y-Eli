"use strict";
/* Fábrica de Pasteles Fer y Eli — recreación original inspirada en los
   clásicos de pastelería, memorama y adivinanza de personaje.
   Todo el arte es SVG/CSS generado por código; sin assets de terceros. */

/* ================= Datos y lógica pura (probable en Node) ================= */
var FORMAS = [
  { id: "circulo", nombre: "Círculo" },
  { id: "cuadrado", nombre: "Cuadrado" },
  { id: "corazon", nombre: "Corazón" }
];
var MASAS = [
  { id: "chocolate", nombre: "Chocolate", color: "#6b3a22", oscuro: "#4a2513" },
  { id: "fresa", nombre: "Fresa", color: "#e84a6f", oscuro: "#c22b4e" },
  { id: "vainilla", nombre: "Vainilla", color: "#f3d38a", oscuro: "#d9ae55" }
];
/* Relleno del original: rosa, amarillo o café (id históricos). */
var RELLENOS = [
  { id: "crema", nombre: "Rosa", color: "#ff8ac2", oscuro: "#d81b72" },
  { id: "mora", nombre: "Amarillo", color: "#ffd94d", oscuro: "#d9a400" },
  { id: "limon", nombre: "Café", color: "#8a5632", oscuro: "#5a2d18" }
];
/* Betún OPCIONAL en el original: también puede ir sin betún. */
var BETUNES = [
  { id: "ninguno", nombre: "Sin betún", color: "transparent", chorro: "#ffffff" },
  { id: "chocolate", nombre: "Chocolate", color: "#5a2d18", chorro: "#6b3a22" },
  { id: "fresa", nombre: "Fresa", color: "#ff4fa3", chorro: "#ff8ac2" },
  { id: "crema", nombre: "Crema", color: "#ffd94d", chorro: "#ffe9b8" }
];
/* v21 equivalencias del prompt: el cuadro 6 «Acabados» usa los
   atributos históricos chispas/vela con nombres nuevos: chispas =
   azúcar glass con partículas (y gomitas de colores), vela = soplete
   (llama que deja brillo espejo). Los id no cambian para no romper
   pedidos ni guardados. */
var CHISPAS = [
  { id: "ninguna", nombre: "Sin azúcar" },
  { id: "colores", nombre: "Azúcar" }
];
var DECORACIONES = [
  { id: "carita", nombre: "Carita" },
  { id: "dulces", nombre: "Dulces" },
  { id: "corazon", nombre: "Corazón" },
  { id: "trebol", nombre: "Trébol" }
];
var VELAS = [
  { id: "no", nombre: "Sin soplete" },
  { id: "si", nombre: "Soplete" }
];
/* v21 literal Comfy Cakes: Principiante 1 capa, banda manual, un
   pastel a la vez, meta 5. Intermedio 2 capas con relleno, varios
   pasteles del mismo pedido, temporizador de banda, meta 5.
   Avanzado 3 capas, efecto azúcar o soplete, temporizador más
   corto, meta 6. En los tres, 3 errores = fin. */
var DIFICULTADES = {
  principiante: { nombre: "Principiante", segundos: 90, pisos: 1, meta: 5, erroresMax: 3, autoSegundos: null, vistazos: 0, atributos: ["forma", "masa", "betun", "decoracion"], base: 100 },
  intermedio: { nombre: "Intermedio", segundos: 75, pisos: 2, meta: 5, erroresMax: 3, autoSegundos: 18, vistazos: 0, atributos: ["forma", "masa", "relleno", "betun", "decoracion"], base: 170 },
  avanzado: { nombre: "Avanzado", segundos: 60, pisos: 3, meta: 6, erroresMax: 3, autoSegundos: 12, vistazos: 0, atributos: ["forma", "masa", "relleno", "betun", "chispas", "decoracion", "vela"], base: 260 }
};
var CATALOGOS = { forma: FORMAS, masa: MASAS, relleno: RELLENOS, betun: BETUNES, chispas: CHISPAS, decoracion: DECORACIONES, vela: VELAS };
var NOMBRES_ATRIBUTO = { forma: "la forma", masa: "la masa", relleno: "el relleno", betun: "el betún", chispas: "el azúcar", decoracion: "la decoración", vela: "el soplete" };

function elegirAzar(lista, azar) { return lista[Math.floor((azar || Math.random)() * lista.length)]; }

/* v21: pisos fijos por nivel (1/2/3). Cada piso lleva su forma,
   masa, relleno y betún; adornos y acabados van una sola vez, sobre
   el piso superior. Los campos sueltos reflejan el piso 1. */
var ATRIBUTOS_PISO = ["forma", "masa", "relleno", "betun"];
function numeroPisosDe(pedido) {
  return pedido && pedido.pisos && pedido.pisos.length ? pedido.pisos.length : 1;
}
function crearPedido(dificultad, azar) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  var rnd = azar || Math.random;
  /* Pedido literal: una forma, una masa y un relleno para todas las
     capas; betún opcional arriba, un adorno y, solo en Avanzado, un
     efecto (azúcar O soplete, o ninguno). */
  var forma = elegirAzar(FORMAS, rnd).id;
  var masa = elegirAzar(MASAS, rnd).id;
  var relleno = cfg.atributos.indexOf("relleno") >= 0 ? elegirAzar(RELLENOS, rnd).id : "crema";
  var betun = elegirAzar(BETUNES, rnd).id;
  var pedido = { forma: forma, masa: masa, relleno: relleno, betun: betun,
    chispas: "ninguna", decoracion: elegirAzar(DECORACIONES, rnd).id, vela: "no", pisos: [] };
  for (var i = 0; i < (cfg.pisos || 1); i++)
    pedido.pisos.push({ forma: forma, masa: masa, relleno: relleno, betun: betun });
  if (dificultad === "avanzado") {
    var efecto = elegirAzar(["ninguno", "azucar", "soplete"], rnd);
    if (efecto === "azucar") pedido.chispas = "colores";
    if (efecto === "soplete") pedido.vela = "si";
  }
  return pedido;
}
function pisosDe(pastel) {
  if (pastel && pastel.pisos && pastel.pisos.length) return pastel.pisos;
  return [{ forma: pastel.forma, masa: pastel.masa, relleno: pastel.relleno, betun: pastel.betun }];
}
function compararPedido(pedido, pastel, dificultad) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  var pisosPedido = pisosDe(pedido), pisosPastel = pisosDe(pastel);
  var mal = [], malPisos = [];
  if (pisosPedido.length !== pisosPastel.length) mal.push("pisos");
  pisosPedido.forEach(function (pisoPedido, i) {
    var pisoPastel = pisosPastel[i] || {};
    ["forma", "masa"].forEach(function (a) {
      if (pisoPedido[a] !== pisoPastel[a]) {
        malPisos.push({ piso: i + 1, atributo: a });
        mal.push(pisosPedido.length > 1 ? "piso" + (i + 1) + "-" + a : a);
      }
    });
    /* relleno solo entre capas: no en el piso superior */
    if (cfg.atributos.indexOf("relleno") >= 0 && i < pisosPedido.length - 1 &&
        pisoPedido.relleno !== pisoPastel.relleno) {
      malPisos.push({ piso: i + 1, atributo: "relleno" });
      mal.push("piso" + (i + 1) + "-relleno");
    }
  });
  var betunPedido = pedido.betun || pisosPedido[pisosPedido.length - 1].betun;
  var betunPastel = pastel.betun || (pisosPastel[pisosPastel.length - 1] || {}).betun;
  if (betunPedido !== betunPastel) mal.push("betun");
  ["chispas", "decoracion", "vela"].forEach(function (a) {
    if (cfg.atributos.indexOf(a) >= 0 && pedido[a] !== pastel[a]) mal.push(a);
  });
  return { correcto: mal.length === 0, mal: mal, malPisos: malPisos };
}
/* Más pisos, más tiempo: Avanzado 60 s de base + 30 s por piso extra
   (2 pisos = 90 s, 3 pisos = 120 s). */
function segundosPedido(dificultad, pisos) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  return cfg.segundos + Math.max(0, (pisos || 1) - 1) * 30;
}
function desglosePuntos(dificultad, segundosRestantes, racha, pisos) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  var d = { base: cfg.base,
    pisos: Math.max(0, (pisos || 1) - 1) * 140,
    tiempo: Math.max(0, Math.round(segundosRestantes)) * 2,
    racha: Math.min(Math.max(racha, 0), 5) * 20 };
  d.total = d.base + d.pisos + d.tiempo + d.racha;
  return d;
}
function puntosPedido(dificultad, segundosRestantes, racha, pisos) {
  return desglosePuntos(dificultad, segundosRestantes, racha, pisos).total;
}
/* Partida v21 literal: meta 5/5/6, 3 errores = fin. */
function crearPartida(dificultad) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  return { dificultad: dificultad, aciertos: 0, errores: 0,
    meta: cfg.meta, erroresMax: cfg.erroresMax || 3,
    vistazos: cfg.vistazos || 0, terminada: false, gano: false };
}
function registrarResultado(partida, correcto) {
  if (!partida || partida.terminada) return partida;
  if (correcto) partida.aciertos++; else partida.errores++;
  if (partida.meta && partida.aciertos >= partida.meta) {
    partida.terminada = true; partida.gano = true;
  } else if (partida.errores >= partida.erroresMax) {
    partida.terminada = true; partida.gano = false;
  }
  return partida;
}
function barajar(lista, azar) {
  var copia = lista.slice(), rnd = azar || Math.random;
  for (var i = copia.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1)), t = copia[i]; copia[i] = copia[j]; copia[j] = t;
  }
  return copia;
}
var SIMBOLOS_MEMORAMA = ["🎂", "🍒", "🍓", "🍋", "🍇", "❤️", "⭐", "☘️", "😊", "🕯️", "🌸", "🦋", "☀️", "🌙", "🔔", "🧁"];
/* v12, como Purble Pairs: los comodines son CARTAS del tablero, no
   botones. Ojo = vistazo a todas, reloj = +20 s, bufón = mezcla las
   que faltan. Cada nivel lleva las 3 cartas comodín (sin pareja) más
   las parejas; por eso el total de cartas es impar. */
var COMODINES_MEMORAMA = [
  { id: "vistazo", nombre: "Vistazo", simbolo: "👁️", efecto: "Mira todas 2 s" },
  { id: "reloj", nombre: "Reloj", simbolo: "⏰", efecto: "+20 segundos" },
  { id: "bufon", nombre: "Bufón", simbolo: "🃏", efecto: "Mezcla las que faltan" }
];
var NIVELES_MEMORAMA = [
  { columnas: 5, filas: 3, parejas: 6, segundos: 90 },
  { columnas: 7, filas: 3, parejas: 9, segundos: 120 },
  { columnas: 5, filas: 5, parejas: 11, segundos: 150 },
  { columnas: 7, filas: 5, parejas: 16, segundos: 180 }
];
function crearMazo(nivel, azar) {
  var cfg = NIVELES_MEMORAMA[Math.min(Math.max(nivel, 1), NIVELES_MEMORAMA.length) - 1];
  var simbolos = barajar(SIMBOLOS_MEMORAMA, azar).slice(0, cfg.parejas);
  var cartas = simbolos.concat(simbolos).map(function (s) {
    return { tipo: "pareja", comodin: null, simbolo: s, volteada: false, emparejada: false, usada: false };
  });
  COMODINES_MEMORAMA.forEach(function (c) {
    cartas.push({ tipo: "comodin", comodin: c.id, simbolo: c.simbolo,
      volteada: false, emparejada: false, usada: false });
  });
  return barajar(cartas, azar).map(function (carta, i) { carta.id = i; return carta; });
}
var RASGOS = {
  ojos: [{ id: "alegres", nombre: "Alegres" }, { id: "guino", nombre: "Guiño" },
         { id: "dormidos", nombre: "Dormidos" }, { id: "estrella", nombre: "Estrella" }],
  nariz: [{ id: "redonda", nombre: "Redonda" }, { id: "puntiaguda", nombre: "Puntiaguda" },
          { id: "corazon", nombre: "Corazón" }, { id: "boton", nombre: "Botón" }],
  boca: [{ id: "sonrisa", nombre: "Sonrisa" }, { id: "risa", nombre: "Risa" },
         { id: "sorpresa", nombre: "Sorpresa" }, { id: "bigote", nombre: "Bigote" }],
  sombrero: [{ id: "gorra", nombre: "Gorra" }, { id: "corona", nombre: "Corona" },
             { id: "mono", nombre: "Moño" }, { id: "chef", nombre: "De chef" }]
};
function crearPersonaje(azar) {
  var p = {};
  Object.keys(RASGOS).forEach(function (r) { p[r] = elegirAzar(RASGOS[r], azar).id; });
  return p;
}
function coincidenciasPersonaje(secreto, intento) {
  return Object.keys(RASGOS).filter(function (r) { return secreto[r] === intento[r]; }).length;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { crearPedido: crearPedido, compararPedido: compararPedido,
    puntosPedido: puntosPedido, desglosePuntos: desglosePuntos,
    segundosPedido: segundosPedido, numeroPisosDe: numeroPisosDe,
    crearPartida: crearPartida, registrarResultado: registrarResultado,
    barajar: barajar, crearMazo: crearMazo,
    crearPersonaje: crearPersonaje, coincidenciasPersonaje: coincidenciasPersonaje,
    pastelSVG: pastelSVG, etapaDePiso: etapaDePiso, DIFICULTADES: DIFICULTADES, CATALOGOS: CATALOGOS,
    DIFICULTADES: DIFICULTADES, NIVELES_MEMORAMA: NIVELES_MEMORAMA,
    COMODINES_MEMORAMA: COMODINES_MEMORAMA, CATALOGOS: CATALOGOS };
}

/* ================= Arte SVG original ================= */
function buscar(lista, id) { return lista.filter(function (x) { return x.id === id; })[0] || lista[0]; }
function rutaForma(forma, cx, cy, r) {
  if (forma === "circulo") return "M " + (cx - r) + " " + cy + " a " + r + " " + (r * 0.82) + " 0 1 0 " + (2 * r) + " 0 a " + r + " " + (r * 0.82) + " 0 1 0 " + (-2 * r) + " 0 Z";
  if (forma === "cuadrado") {
    var w = r * 1.7, h = r * 1.35, x = cx - w / 2, y = cy - h / 2, q = 16;
    return "M " + (x + q) + " " + y + " h " + (w - 2 * q) + " q " + q + " 0 " + q + " " + q +
      " v " + (h - 2 * q) + " q 0 " + q + " " + (-q) + " " + q + " h " + (-(w - 2 * q)) +
      " q " + (-q) + " 0 " + (-q) + " " + (-q) + " v " + (-(h - 2 * q)) + " q 0 " + (-q) + " " + q + " " + (-q) + " Z";
  }
  /* corazón */
  return "M " + cx + " " + (cy + r * 0.95) +
    " C " + (cx - r * 1.5) + " " + (cy + r * 0.1) + " " + (cx - r * 1.05) + " " + (cy - r * 0.95) + " " + (cx - r * 0.45) + " " + (cy - r * 0.95) +
    " C " + (cx - r * 0.15) + " " + (cy - r * 0.95) + " " + cx + " " + (cy - r * 0.62) + " " + cx + " " + (cy - r * 0.45) +
    " C " + cx + " " + (cy - r * 0.62) + " " + (cx + r * 0.15) + " " + (cy - r * 0.95) + " " + (cx + r * 0.45) + " " + (cy - r * 0.95) +
    " C " + (cx + r * 1.05) + " " + (cy - r * 0.95) + " " + (cx + r * 1.5) + " " + (cy + r * 0.1) + " " + cx + " " + (cy + r * 0.95) + " Z";
}
function chispasSVG(tipo, cx, cy, r) {
  if (tipo === "ninguna") return "";
  var colores = tipo === "colores" ? ["#ff5f6d", "#4dc3ff", "#ffe14d", "#7dff6a", "#ff8ac2"]
    : tipo === "chocolate" ? ["#3d1d0d", "#5a2d18"] : ["#ffffff", "#ffd7ec", "#cfe9ff"];
  var puntos = [[-.55,-.3],[-.2,-.5],[.25,-.45],[.6,-.2],[-.7,.05],[-.35,-.05],[.05,-.18],[.45,.05],[.75,.2],[-.5,.3],[-.1,.22],[.3,.35],[0,.5],[-.75,-.35],[.15,-.62]];
  var azucar = tipo === "colores" ? puntos.map(function (p, i) {
    var x = cx + (p[0] * 0.82 + 0.08) * r, y = cy + (p[1] * 0.82 - 0.1) * r * 0.62;
    return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="rgba(255,255,255,.95)"/>';
  }).join("") : "";
  return azucar + puntos.map(function (p, i) {
    var x = cx + p[0] * r, y = cy + p[1] * r * 0.62, c = colores[i % colores.length];
    if (tipo === "perlas") return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + c + '" stroke="rgba(0,0,0,.18)"/>';
    return '<rect x="' + (x - 8) + '" y="' + (y - 3) + '" width="16" height="6" rx="3" fill="' + c +
      '" transform="rotate(' + ((i * 47) % 160 - 80) + " " + x + " " + y + ')"/>';
  }).join("");
}
function decoracionSVG(tipo, cx, cy) {
  if (tipo === "vela") return '<g><rect x="' + (cx - 9) + '" y="' + (cy - 52) + '" width="18" height="54" rx="5" fill="#ff8ac2" stroke="#d81b72" stroke-width="2"/>' +
    '<path d="M ' + (cx - 9) + " " + (cy - 38) + " l 18 -10 M " + (cx - 9) + " " + (cy - 22) + " l 18 -10" + '" stroke="#fff" stroke-width="5"/>' +
    '<ellipse cx="' + cx + '" cy="' + (cy - 66) + '" rx="9" ry="15" fill="#ffb020"/><ellipse cx="' + cx + '" cy="' + (cy - 62) + '" rx="4.5" ry="8" fill="#fff3b0"/></g>';
  if (tipo === "corazon") return '<path d="' + rutaCara("corazon", cx, cy - 26, 34, 30) + '" fill="#e81b4d" stroke="#a30f36" stroke-width="3"/>' +
    '<ellipse cx="' + (cx - 14) + '" cy="' + (cy - 42) + '" rx="9" ry="5" fill="rgba(255,255,255,.75)" transform="rotate(-18 ' + (cx - 14) + " " + (cy - 42) + ')"/>';
  if (tipo === "trebol") return '<g fill="#2fae4e" stroke="#1d7a35" stroke-width="2.5">' +
    '<circle cx="' + cx + '" cy="' + (cy - 44) + '" r="17"/><circle cx="' + (cx - 19) + '" cy="' + (cy - 24) + '" r="17"/>' +
    '<circle cx="' + (cx + 19) + '" cy="' + (cy - 24) + '" r="17"/></g>' +
    '<path d="M ' + cx + " " + (cy - 18) + " q 4 16 -6 26" + '" stroke="#1d7a35" stroke-width="6" fill="none" stroke-linecap="round"/>';
  if (tipo === "dulces") return '<g stroke="rgba(0,0,0,.25)" stroke-width="2">' +
    '<circle cx="' + (cx - 20) + '" cy="' + (cy - 18) + '" r="15" fill="#ff5f6d"/>' +
    '<circle cx="' + (cx + 18) + '" cy="' + (cy - 24) + '" r="15" fill="#4dc3ff"/>' +
    '<circle cx="' + cx + '" cy="' + (cy - 40) + '" r="15" fill="#7dff6a"/></g>' +
    '<circle cx="' + (cx - 25) + '" cy="' + (cy - 24) + '" r="4.5" fill="rgba(255,255,255,.85)"/>' +
    '<circle cx="' + (cx + 13) + '" cy="' + (cy - 30) + '" r="4.5" fill="rgba(255,255,255,.85)"/>' +
    '<circle cx="' + (cx - 5) + '" cy="' + (cy - 46) + '" r="4.5" fill="rgba(255,255,255,.85)"/>';
  if (tipo === "carita") return '<g><circle cx="' + cx + '" cy="' + (cy - 28) + '" r="27" fill="#ffd94d" stroke="#d9a400" stroke-width="3"/>' +
    '<circle cx="' + (cx - 10) + '" cy="' + (cy - 36) + '" r="3.6" fill="#4a3200"/><circle cx="' + (cx + 10) + '" cy="' + (cy - 36) + '" r="3.6" fill="#4a3200"/>' +
    '<path d="M ' + (cx - 13) + " " + (cy - 22) + " q 13 13 26 0" + '" stroke="#4a3200" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  return "";
}
var contadorSVG = 0;
/* ===== Pastel ACOSTADO con efecto 3D (como el original) =====
   v7.3: el corazón va tendido en el plano de la banda, lóbulos hacia
   la pared y punta hacia el jugador; grosor lateral moderado.
   v7.1: perspectiva SUAVE para que la forma se lea al instante
   (ry/rx = 0,60; antes 0,41 y el pastel se veía aplastado, sin
   forma) y altura lateral generosa (grosor 58, crece por estación)
   con capas separadas por líneas: masa, relleno y betún chorreando.
   El molde vacío sigue siendo charola baja. Nada va levantado. */
function rutaCara(forma, cx, cy, rx, ry) {
  if (forma === "circulo")
    return "M " + (cx - rx) + " " + cy + " a " + rx + " " + ry + " 0 1 0 " + (2 * rx) + " 0 a " + rx + " " + ry + " 0 1 0 " + (-2 * rx) + " 0 Z";
  if (forma === "cuadrado") {
    var q = 14;
    return "M " + cx + " " + (cy - ry) +
      " L " + (cx + rx - q) + " " + (cy - q * 0.45) + " q " + q + " " + (q * 0.45) + " " + (q * 0.4) + " " + (q * 0.9) +
      " L " + (cx + q * 0.4) + " " + (cy + ry - q * 0.45) + " q " + (-q * 0.4) + " " + (q * 0.45) + " " + (-q * 0.8) + " 0" +
      " L " + (cx - rx + q * 0.4) + " " + (cy + q * 0.45) + " q " + (-q * 0.4) + " " + (-q * 0.45) + " " + (q * 0.6) + " " + (-q * 0.9) +
      " Z";
  }
  /* Corazón ACOSTADO en el plano de la banda (v7.3): la silueta va
     tendida sobre la superficie, vista en perspectiva desde arriba.
     Los dos lóbulos/círculos quedan hacia ATRÁS, pegados hacia la
     pared y los dispensadores (arriba en pantalla), y la punta larga
     apunta HACIA EL JUGADOR (abajo en pantalla, al borde frontal de
     la banda), como el corazón rosa del original. La profundidad en
     pantalla es ~0,55 del ancho (antes ~1,3 y se leía parado, de
     frente): cara superior amplia y tendida, forma inconfundible. */
  return "M " + cx + " " + (cy + ry * 0.92) +
    " C " + (cx - rx * 0.36) + " " + (cy + ry * 0.5) + " " + (cx - rx * 0.9) + " " + (cy + ry * 0.2) + " " + (cx - rx) + " " + (cy - ry * 0.2) +
    " C " + (cx - rx) + " " + (cy - ry * 0.68) + " " + (cx - rx * 0.68) + " " + (cy - ry * 0.96) + " " + (cx - rx * 0.36) + " " + (cy - ry * 0.9) +
    " C " + (cx - rx * 0.13) + " " + (cy - ry * 0.86) + " " + cx + " " + (cy - ry * 0.66) + " " + cx + " " + (cy - ry * 0.44) +
    " C " + cx + " " + (cy - ry * 0.66) + " " + (cx + rx * 0.13) + " " + (cy - ry * 0.86) + " " + (cx + rx * 0.36) + " " + (cy - ry * 0.9) +
    " C " + (cx + rx * 0.68) + " " + (cy - ry * 0.96) + " " + (cx + rx) + " " + (cy - ry * 0.68) + " " + (cx + rx) + " " + (cy - ry * 0.2) +
    " C " + (cx + rx * 0.9) + " " + (cy + ry * 0.2) + " " + (cx + rx * 0.36) + " " + (cy + ry * 0.5) + " " + cx + " " + (cy + ry * 0.92) + " Z";
}
/* Extrusión: copias de la cara desplazadas hacia abajo, por bandas de color.
   bandas: [{hasta: fracción desde arriba, color}] de arriba a abajo. */
function extrusionSVG(forma, cx, cy, rx, ry, grosor, bandas) {
  var s = "", paso = 3;
  for (var d = grosor; d > 0; d -= paso) {
    var frac = d / grosor, color = bandas[bandas.length - 1].color;
    for (var i = 0; i < bandas.length; i++) if (frac <= bandas[i].hasta) { color = bandas[i].color; break; }
    s += '<path d="' + rutaCara(forma, cx, cy + d, rx, ry) + '" fill="' + color + '"/>';
  }
  return s;
}
/* Charola/molde de hornear con VOLUMEN 3D real (v18): paredes altas
   metálicas con extrusión gruesa, borde grueso brillante, pared
   interior con sombra que marca el hueco, fondo en perspectiva,
   brillo frontal y sombra de contacto. La masa lo llena a ras,
   abombada y brillante. Círculo, cuadrado y corazón (punta hacia el
   jugador) comparten la misma construcción en cada etapa. */
function charolaSVG(forma, cx, cy, rx, ry, uid, masa, pared, relleno) {
  pared = pared || 58;
  var borde = rutaCara(forma, cx, cy, rx, ry);
  var s = /* sombra de contacto sobre el papel */
    '<ellipse cx="' + cx + '" cy="' + (cy + ry + pared + 6) + '" rx="' + (rx * 1.02) +
      '" ry="13" fill="rgba(40,22,6,.42)"/>' +
    /* pared exterior alta: extrusión metálica gruesa por bandas */
    /* v22: sin masa el molde es metálico; SOLO al agregar la masa
       el molde cambia al color de esa masa, en todos los pisos. */
    extrusionSVG(forma, cx, cy, rx, ry, pared, masa
      ? [{ hasta: 0.22, color: masa.color }, { hasta: 0.55, color: masa.oscuro },
         { hasta: 1, color: masa.oscuro }]
      : [{ hasta: 0.22, color: "#e8eef6" }, { hasta: 0.5, color: "#aeb9ca" },
         { hasta: 0.78, color: "#778294" }, { hasta: 1, color: "#454e5c" }]) +
    '<path d="' + rutaCara(forma, cx, cy + pared, rx, ry) +
      '" fill="none" stroke="rgba(30,36,46,.65)" stroke-width="4"/>' +
    /* luz a la izquierda y sombra a la derecha de la pared frontal */
    '<ellipse cx="' + (cx - rx * 0.48) + '" cy="' + (cy + ry * 0.72 + pared * 0.42) +
      '" rx="' + (rx * 0.34) + '" ry="' + (pared * 0.3) + '" fill="rgba(255,255,255,.55)" transform="rotate(-14 ' +
      (cx - rx * 0.48) + " " + (cy + ry * 0.72 + pared * 0.42) + ')"/>' +
    '<ellipse cx="' + (cx + rx * 0.55) + '" cy="' + (cy + ry * 0.66 + pared * 0.45) +
      '" rx="' + (rx * 0.3) + '" ry="' + (pared * 0.32) + '" fill="rgba(24,30,40,.34)" transform="rotate(14 ' +
      (cx + rx * 0.55) + " " + (cy + ry * 0.66 + pared * 0.45) + ')"/>' +
    /* borde grueso brillante en perspectiva */
    '<path d="' + borde + '" fill="' + (masa ? masa.color : "url(#" + uid + "metal)") +
      '" stroke="' + (masa ? masa.oscuro : "#59636f") + '" stroke-width="4"/>' +
    '<path d="' + rutaCara(forma, cx, cy - 2, rx * 0.97, ry * 0.95) +
      '" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="3"/>' +
    /* pared interior: anillo en sombra que da la profundidad del hueco */
    '<path d="' + rutaCara(forma, cx, cy + ry * 0.06, rx * 0.93, ry * 0.9) +
      '" fill="' + (masa ? masa.oscuro : "#6d7787") + '"/>' +
    '<path d="' + rutaCara(forma, cx, cy + ry * 0.1, rx * 0.9, ry * 0.86) +
      '" fill="' + (masa ? masa.color : "#98a3b4") + '"/>';
  if (masa) {
    /* masa a ras del borde, abombada, con su propio grosor y brillo */
    s += extrusionSVG(forma, cx, cy - 12, rx * 0.9, ry * 0.85, 24, [{ hasta: 1, color: masa.oscuro }]) +
      '<path d="' + rutaCara(forma, cx, cy - 12 + ry * 0.07, rx * 0.885, ry * 0.83) +
      '" fill="url(#' + uid + 'm)" stroke="' + masa.oscuro + '" stroke-width="3"/>' +
      '<ellipse cx="' + (cx - rx * 0.32) + '" cy="' + (cy - ry * 0.34) + '" rx="' + (rx * 0.44) +
      '" ry="' + (ry * 0.26) + '" fill="rgba(255,255,255,.45)" transform="rotate(-9 ' +
      (cx - rx * 0.32) + " " + (cy - ry * 0.34) + ')"/>' +
      '<ellipse cx="' + (cx + rx * 0.3) + '" cy="' + (cy + ry * 0.34) + '" rx="' + (rx * 0.36) +
      '" ry="' + (ry * 0.2) + '" fill="rgba(70,35,10,.18)" transform="rotate(-9 ' +
      (cx + rx * 0.3) + " " + (cy + ry * 0.34) + ')"/>';
    if (relleno) /* línea de relleno SOLO si el jugador ya lo eligió */
      s += '<path d="' + rutaCara(forma, cx, cy - 4, rx * 0.9, ry * 0.85) +
        '" fill="none" stroke="' + relleno.color + '" stroke-width="13"/>' +
        '<path d="' + rutaCara(forma, cx, cy - 10, rx * 0.86, ry * 0.8) +
        '" fill="' + relleno.color + '" stroke="' + relleno.oscuro + '" stroke-width="2.5"/>';
  } else {
    /* fondo hueco claro, hundido, con sombra interior trasera */
    s += '<path d="' + rutaCara(forma, cx, cy + ry * 0.16, rx * 0.86, ry * 0.8) +
      '" fill="url(#' + uid + 'fondo)" stroke="rgba(80,90,105,.55)" stroke-width="2"/>' +
      '<path d="' + rutaCara(forma, cx, cy + ry * 0.17, rx * 0.83, ry * 0.76) +
      '" fill="none" stroke="rgba(70,80,96,.55)" stroke-width="9"/>' +
      '<ellipse cx="' + (cx - rx * 0.34) + '" cy="' + (cy + ry * 0.34) + '" rx="' + (rx * 0.4) +
      '" ry="' + (ry * 0.2) + '" fill="rgba(255,255,255,.8)" transform="rotate(-8 ' +
      (cx - rx * 0.34) + " " + (cy + ry * 0.34) + ')"/>';
  }
  /* brillo del borde frontal */
  s += '<ellipse cx="' + (cx - rx * 0.5) + '" cy="' + (cy + ry * 0.8) + '" rx="' + (rx * 0.32) +
    '" ry="5.5" fill="rgba(255,255,255,.9)" transform="rotate(-12 ' + (cx - rx * 0.5) +
    " " + (cy + ry * 0.8) + ')"/>';
  return s;
}
/* Un piso con volumen 3D real (v18): extrusión lateral gruesa por
   capas (betún chorreando, masa, relleno, masa) con separadores,
   cara superior en perspectiva con brillo, luz/sombra laterales y
   sombra de contacto. etapa: "molde" | "masa" | "cuerpo". */
function dibujarPiso(piso, cx, cy, rx, ry, grosor, uid, opciones) {
  opciones = opciones || {};
  /* v22: nada se pinta por defecto; sin elección no hay masa,
     relleno ni betún visibles. */
  var masa = piso.masa ? buscar(MASAS, piso.masa) : { color: "#dfe5ee", oscuro: "#8a93a5" };
  var betun = piso.betun && piso.betun !== "ninguno" ? buscar(BETUNES, piso.betun)
    : { color: masa.color, chorro: masa.color };
  var relleno = piso.relleno ? buscar(RELLENOS, piso.relleno) : null;
  var cara = rutaCara(piso.forma, cx, cy, rx, ry);
  var defs = '<defs><linearGradient id="' + uid + 'm" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + masa.color + '"/><stop offset="1" stop-color="' + masa.oscuro + '"/></linearGradient>' +
    '<radialGradient id="' + uid + 'b" cx=".4" cy=".3" r=".9">' +
    '<stop offset="0" stop-color="' + betun.chorro + '"/><stop offset=".6" stop-color="' + betun.color + '"/><stop offset="1" stop-color="' + betun.color + '"/></radialGradient>' +
    '<linearGradient id="' + uid + 'metal" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#c9d3e2"/><stop offset=".72" stop-color="#8d99aa"/><stop offset="1" stop-color="#eef2f8"/></linearGradient>' +
    '<linearGradient id="' + uid + 'fondo" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#8595ab"/><stop offset=".55" stop-color="#bcc8da"/><stop offset="1" stop-color="#eef2f8"/></linearGradient>' +
    '<clipPath id="' + uid + 'c"><path d="' + cara + '"/></clipPath></defs>';
  var cuerpo;
  if (opciones.etapa === "molde" || opciones.etapa === "masa") {
    cuerpo = charolaSVG(piso.forma, cx, cy + 28, rx + 5, ry * 0.94, uid,
      opciones.etapa === "masa" && piso.masa ? masa : null,
      Math.round(grosor * 0.82), opciones.etapa === "masa" ? relleno : null);
    return defs + cuerpo;
  }
  var bandas = relleno
    ? [{ hasta: 0.38, color: masa.oscuro }, { hasta: 0.7, color: relleno.oscuro }, { hasta: 1, color: masa.oscuro }]
    : [{ hasta: 1, color: masa.oscuro }];
  if (piso.betun && piso.betun !== "ninguno") bandas = [{ hasta: 0.3, color: betun.color }].concat(bandas.map(function (b) {
    return { hasta: 0.3 + b.hasta * 0.7, color: b.color };
  }));
  var separadores = bandas.slice(0, -1).map(function (b) {
    return '<path d="' + rutaCara(piso.forma, cx, cy + grosor * b.hasta, rx, ry) +
      '" fill="none" stroke="rgba(60,28,6,.55)" stroke-width="3.5"/>';
  }).join("");
  /* betún chorreando por el frente: gotas sobre la banda superior */
  var chorros = "";
  if (piso.betun && piso.betun !== "ninguno") {
    chorros = [-0.62, -0.34, -0.05, 0.26, 0.55].map(function (f, i) {
      var x = cx + f * rx, y = cy + ry * Math.sqrt(Math.max(0, 1 - f * f)) * 0.88 + grosor * 0.3;
      var largo = grosor * (0.16 + (i % 3) * 0.07);
      return '<path d="M ' + (x - rx * 0.07) + " " + (y - largo) + " q " + (rx * 0.07) + " " + (largo * 1.5) +
        " " + (rx * 0.14) + " 0 q " + (-rx * 0.07) + " " + (largo * 0.55) + " " + (-rx * 0.14) + " 0 Z" +
        '" fill="' + betun.color + '"/>';
    }).join("");
  }
  cuerpo = '<ellipse cx="' + cx + '" cy="' + (cy + ry + grosor + 5) + '" rx="' + (rx * 1.03) +
      '" ry="14" fill="rgba(50,26,6,.4)"/>' +
    extrusionSVG(piso.forma, cx, cy, rx, ry, grosor, bandas) + separadores + chorros +
    /* luz lateral izquierda y sombra derecha sobre el frente */
    '<ellipse cx="' + (cx - rx * 0.52) + '" cy="' + (cy + ry * 0.62 + grosor * 0.4) +
      '" rx="' + (rx * 0.3) + '" ry="' + (grosor * 0.34) + '" fill="rgba(255,255,255,.34)" transform="rotate(-16 ' +
      (cx - rx * 0.52) + " " + (cy + ry * 0.62 + grosor * 0.4) + ')"/>' +
    '<ellipse cx="' + (cx + rx * 0.58) + '" cy="' + (cy + ry * 0.58 + grosor * 0.42) +
      '" rx="' + (rx * 0.28) + '" ry="' + (grosor * 0.36) + '" fill="rgba(45,20,4,.3)" transform="rotate(16 ' +
      (cx + rx * 0.58) + " " + (cy + ry * 0.58 + grosor * 0.42) + ')"/>' +
    '<path d="' + rutaCara(piso.forma, cx, cy + grosor, rx, ry) +
      '" fill="none" stroke="rgba(55,26,6,.6)" stroke-width="4"/>' +
    /* cara superior en perspectiva, con filo interior y brillo */
    '<path d="' + cara + '" fill="' + (piso.betun && piso.betun !== "ninguno" ? "url(#" + uid + "b)" : "url(#" + uid + "m)") + '"/>' +
    '<g clip-path="url(#' + uid + 'c)">' +
    '<ellipse cx="' + (cx - rx * 0.36) + '" cy="' + (cy - ry * 0.42) + '" rx="' + (rx * 0.62) +
      '" ry="' + (ry * 0.5) + '" fill="rgba(255,255,255,.38)" transform="rotate(-10 ' +
      (cx - rx * 0.36) + " " + (cy - ry * 0.42) + ')"/>' +
    '<ellipse cx="' + (cx + rx * 0.42) + '" cy="' + (cy + ry * 0.4) + '" rx="' + (rx * 0.5) +
      '" ry="' + (ry * 0.42) + '" fill="rgba(60,28,6,.16)" transform="rotate(-10 ' +
      (cx + rx * 0.42) + " " + (cy + ry * 0.4) + ')"/>' +
    (opciones.chispas ? chispasSVG(opciones.chispas, cx, cy, rx * 0.82) : "") +
    '</g>' +
    '<path d="' + rutaCara(piso.forma, cx, cy, rx * 0.93, ry * 0.88) +
      '" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>' +
    '<path d="' + cara + '" fill="none" stroke="rgba(55,26,6,.5)" stroke-width="4"/>';
  /* Decoración acostada sobre la cara superior; la vela sí va vertical */
  var conVela = opciones.vela === "si";
  if (opciones.decoracion)
    cuerpo += '<g transform="translate(' + (conVela ? cx - rx * 0.34 : cx) + " " + (cy + ry * 0.3) +
      ') scale(.82 .66) translate(' + (-(conVela ? cx - rx * 0.34 : cx)) + " " + (-(cy + ry * 0.3)) + ')">' +
      decoracionSVG(opciones.decoracion, conVela ? cx - rx * 0.34 : cx, cy + ry * 0.3) + "</g>";
  if (conVela) /* v21 soplete: llama azul/naranja + brillo espejo */
    cuerpo += '<g clip-path="url(#' + uid + 'c)"><ellipse cx="' + (cx - rx * 0.18) +
      '" cy="' + (cy - ry * 0.3) + '" rx="' + (rx * 0.78) + '" ry="' + (ry * 0.52) +
      '" fill="rgba(255,255,255,.5)" transform="rotate(-12 ' + cx + " " + cy + ')"/></g>' +
      '<g><path d="M ' + (cx + rx * 0.42) + " " + (cy - ry * 1.15) + " q 16 24 0 42 q -16 -18 0 -42 Z" +
      '" fill="#4dc3ff" opacity=".92"/><path d="M ' + (cx + rx * 0.42) + " " + (cy - ry * 0.92) +
      " q 9 15 0 26 q -9 -11 0 -26 Z" + '" fill="#ffb020"/>' +
      '<path d="M ' + (cx + rx * 0.42) + " " + (cy - ry * 0.8) + " q 4.5 8 0 14 q -4.5 -6 0 -14 Z" +
      '" fill="#fff3b0"/></g>';
  return defs + cuerpo;
}
function papelSVG(cx, y, ancho) {
  var x0 = cx - ancho / 2, x1 = cx + ancho / 2;
  return '<ellipse cx="' + cx + '" cy="' + (y + 56) + '" rx="' + (ancho * 0.54) + '" ry="13" fill="rgba(35,22,8,.42)"/>' +
    '<polygon points="' + (x0 + 14) + "," + (y + 52) + " " + (x1 + 14) + "," + (y + 52) + " " +
      (x1 + 26) + "," + (y + 62) + " " + (x0 + 26) + "," + (y + 62) + '" fill="#c9d2e0"/>' +
    '<polygon points="' + x0 + "," + y + " " + x1 + "," + y + " " + (x1 + 28) + "," + (y + 50) +
      " " + (x0 + 28) + "," + (y + 50) + '" fill="#ffffff" stroke="#aeb7c6" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<polygon points="' + (x0 + 16) + "," + (y + 8) + " " + (x1 - 8) + "," + (y + 8) + " " +
      (x1 + 14) + "," + (y + 44) + " " + (x0 + 36) + "," + (y + 44) + '" fill="#eef1f6"/>' +
    '<path d="M' + (x0 + 24) + " " + (y + 26) + " h" + (ancho - 30) + '" stroke="rgba(120,130,150,.28)" stroke-width="2"/>';
}
function etapaDePiso(piso, enConstruccion) {
  if (!enConstruccion) return "cuerpo";
  if (!piso.masa) return "molde";
  /* v22: hasta que el jugador elige betún (o Sin betún) el piso
     sigue en su molde teñido de masa; el betún no aparece solo. */
  if (!piso.betun) return "masa";
  return "cuerpo";
}
/* Torre de pisos apilados con volumen (v18): cada piso más chico que
   el de abajo, sombra de contacto entre pisos y la decoración,
   chispas y vela sobre el piso superior. */
function torreSVG(pisos, pastel, cx, baseCy, escala, uid) {
  var radios = pisos.length >= 3 ? [90, 74, 58] : [92, 72];
  var grosor = Math.round(54 * escala), paso = Math.round(66 * escala);
  var s = "";
  pisos.forEach(function (piso, i) {
    var rx = radios[Math.min(i, radios.length - 1)] * escala, ry = rx * 0.6;
    var cy = baseCy - i * paso;
    if (i > 0) /* sombra que el piso de arriba deja sobre el de abajo */
      s += '<ellipse cx="' + cx + '" cy="' + (cy + ry + grosor + 4) + '" rx="' + (rx * 1.04) +
        '" ry="11" fill="rgba(50,26,6,.38)"/>';
    var esSuperior = i === pisos.length - 1;
    var pisoVisible = esSuperior ? piso
      : Object.assign({}, piso, { betun: null });
    s += dibujarPiso(pisoVisible, cx, cy, rx, ry, grosor, uid + "t" + i, {
      etapa: "cuerpo",
      chispas: esSuperior ? pastel.chispas : null,
      decoracion: esSuperior ? pastel.decoracion : null,
      vela: esSuperior ? pastel.vela : null
    });
  });
  return s;
}
function pastelSVG(pastel, enConstruccion, pisoActual) {
  var uid = "p" + (++contadorSVG);
  var pisos = pisosDe(pastel);
  var papel = papelSVG(150, 182, 176);
  if (enConstruccion && !pisos[0].forma && pisos.length === 1)
    return '<svg viewBox="0 0 300 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Papel vacío">' + papel + "</svg>";
  if (pisos.length > 1) {
    var enCurso = enConstruccion && pisoActual != null && pisoActual < pisos.length;
    if (!enCurso) {
      /* Torre terminada (pedido o fase de decoración/empaque) */
      var tres = pisos.length >= 3;
      return '<svg viewBox="0 ' + (tres ? 0 : 58) + ' 300 ' + (tres ? 332 : 262) +
        '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pastel de ' +
        pisos.length + ' pisos">' + papelSVG(150, tres ? 262 : 248, 188) +
        torreSVG(pisos, pastel, 150, tres ? 210 : 198, 1, uid) + "</svg>";
    }
    if (pisoActual === 0) {
      /* Primer piso en curso: grande al centro, como el de 1 piso */
      var p0 = pisos[0];
      if (!p0.forma)
        return '<svg viewBox="0 0 300 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Papel vacío">' + papel + "</svg>";
      return '<svg viewBox="0 0 300 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piso 1 en curso">' +
        papel + dibujarPiso(p0, 150, 94, 90, 54, p0.betun ? 80 : 70, uid, { etapa: etapaDePiso(p0, true) }) + "</svg>";
    }
    /* Pisos terminados apilados a la izquierda, sobre la banda, y el
       piso en curso grande a la derecha, en su molde/papel. */
    var terminados = pisos.slice(0, pisoActual), actual = pisos[pisoActual];
    var s = papelSVG(90, 194, 122) + papelSVG(202, 188, 134) +
      torreSVG(terminados, { chispas: "ninguna", decoracion: null, vela: "no" }, 90, 172, 0.62, uid);
    if (actual.forma)
      s += dibujarPiso(actual, 202, 92, 74, 45, actual.betun && actual.betun !== "ninguno" ? 68 : 60, uid + "a",
        { etapa: etapaDePiso(actual, true) });
    return '<svg viewBox="0 0 300 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piso ' +
      (pisoActual + 1) + ' en curso">' + s + "</svg>";
  }
  var piso = pisos[0];
  var conBetun = piso.betun && piso.betun !== "ninguno";
  var grosor = conBetun ? 80 : 70;
  if (piso.forma === "corazon") grosor = conBetun ? 72 : 62;
  return '<svg viewBox="0 0 300 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pastel acostado">' +
    papel + dibujarPiso(piso, 150, 94, 90, 54, grosor, uid, {
      etapa: etapaDePiso(piso, enConstruccion),
      chispas: piso.masa ? pastel.chispas : null,
      decoracion: piso.masa ? pastel.decoracion : null,
      vela: piso.masa ? pastel.vela : null
    }) + "</svg>";
}
function iconoOpcion(atributo, opcion) {
  if (atributo === "forma")
    return '<svg viewBox="0 0 60 48">' + extrusionSVG(opcion.id, 30, 18, 24, 15, 7, [{ hasta: 1, color: "#79838f" }]) +
      '<path d="' + rutaCara(opcion.id, 30, 18, 24, 15) + '" fill="#dfe5ee" stroke="#646d7a" stroke-width="2.5"/>' +
      '<path d="' + rutaCara(opcion.id, 30, 19, 19, 11) + '" fill="#f6f8fc" stroke="rgba(100,109,122,.5)" stroke-width="1.5"/></svg>';
  if (atributo === "masa")
    return '<svg viewBox="0 0 60 48"><path d="M6 16 h48 q-2 22-24 22 q-22 0-24-22 Z" fill="#f4f7fb" stroke="#8a93a5" stroke-width="3"/>' +
      '<ellipse cx="30" cy="16" rx="24" ry="7" fill="' + opcion.color + '" stroke="' + opcion.oscuro + '" stroke-width="2.5"/>' +
      '<ellipse cx="22" cy="14" rx="8" ry="3" fill="rgba(255,255,255,.6)"/></svg>';
  if (atributo === "relleno")
    return '<svg viewBox="0 0 60 48"><path d="M8 8 h44 v9 h-44 Z" fill="#f3d38a" stroke="#c99a3d" stroke-width="2.5"/>' +
      '<path d="M8 17 q7 9 14 1 q7 9 14 1 q7 8 16-2 Z" fill="' + opcion.color + '" stroke="' + opcion.oscuro + '" stroke-width="2"/>' +
      '<path d="M8 27 h44 v12 h-44 Z" fill="#e8b96a" stroke="#c99a3d" stroke-width="2.5"/></svg>';
  if (atributo === "betun")
    return '<svg viewBox="0 0 60 48"><ellipse cx="30" cy="30" rx="24" ry="12" fill="#f3d38a"/>' +
      '<path d="M7 26 q6 15 13 4 q6 14 12 4 q6 13 21-8 q-23-13-46 0 Z" fill="' + opcion.color + '" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/></svg>';
  if (atributo === "chispas") {
    if (opcion.id === "ninguna") return '<svg viewBox="0 0 60 48"><circle cx="30" cy="24" r="16" fill="none" stroke="#8a93a5" stroke-width="5"/><path d="M18 36 L42 12" stroke="#e04a12" stroke-width="5" stroke-linecap="round"/></svg>';
    /* salero que espolvorea, como el original */
    return '<svg viewBox="0 0 60 48"><g transform="rotate(38 30 20)"><rect x="18" y="4" width="24" height="26" rx="7" fill="#bfe3f5" stroke="#6fa8c9" stroke-width="3"/>' +
      '<rect x="22" y="0" width="16" height="8" rx="3" fill="#8a93a5"/>' +
      '<circle cx="25" cy="14" r="3" fill="#ff5f6d"/><circle cx="34" cy="20" r="3" fill="#4dc3ff"/><circle cx="27" cy="24" r="3" fill="#ffe14d"/></g>' +
      '<circle cx="42" cy="36" r="2.6" fill="#ff5f6d"/><circle cx="50" cy="42" r="2.6" fill="#4dc3ff"/><circle cx="36" cy="44" r="2.6" fill="#7dff6a"/></svg>';
  }
  if (atributo === "vela") {
    if (opcion.id === "no") return '<svg viewBox="0 0 60 48"><circle cx="30" cy="24" r="16" fill="none" stroke="#8a93a5" stroke-width="5"/><path d="M18 36 L42 12" stroke="#e04a12" stroke-width="5" stroke-linecap="round"/></svg>';
    return '<svg viewBox="0 0 60 48"><path d="M14 8 l16 12 -6 8 -14 -8 Z" fill="#8a93a5" stroke="#59636f" stroke-width="2.5"/>' +
      '<path d="M34 20 q18 2 20 12 q-12 8-24 0 q2-8 4-12 Z" fill="#4dc3ff"/>' +
      '<path d="M38 24 q10 1 11 6 q-7 4-13 0 q1-4 2-6 Z" fill="#ffb020"/>' +
      '<path d="M42 27 q5 0 6 3 q-4 2-7 0 q0-2 1-3 Z" fill="#fff3b0"/></svg>';
  }
  return '<svg viewBox="0 0 60 64">' + decoracionSVG(opcion.id, 30, 58) + "</svg>";
}
function personajeSVG(p) {
  var ojos = "", nariz = "", boca = "", sombrero = "";
  if (p.ojos === "alegres") ojos = '<circle cx="72" cy="96" r="9" fill="#33231a"/><circle cx="128" cy="96" r="9" fill="#33231a"/><circle cx="75" cy="93" r="3" fill="#fff"/><circle cx="131" cy="93" r="3" fill="#fff"/>';
  else if (p.ojos === "guino") ojos = '<path d="M58 96 q14-11 28 0" stroke="#33231a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="128" cy="96" r="9" fill="#33231a"/><circle cx="131" cy="93" r="3" fill="#fff"/>';
  else if (p.ojos === "dormidos") ojos = '<path d="M58 94 q14 10 28 0 M114 94 q14 10 28 0" stroke="#33231a" stroke-width="6" fill="none" stroke-linecap="round"/>';
  else ojos = '<text x="72" y="108" font-size="34" text-anchor="middle" fill="#f5a623">★</text><text x="128" y="108" font-size="34" text-anchor="middle" fill="#f5a623">★</text>';
  if (p.nariz === "redonda") nariz = '<circle cx="100" cy="122" r="13" fill="#ff9d76" stroke="#d96f45" stroke-width="3"/>';
  else if (p.nariz === "puntiaguda") nariz = '<path d="M100 108 L122 130 L96 132 Z" fill="#ffb38a" stroke="#d96f45" stroke-width="3" stroke-linejoin="round"/>';
  else if (p.nariz === "corazon") nariz = '<path d="' + rutaForma("corazon", 100, 122, 14) + '" fill="#e81b4d"/>';
  else nariz = '<circle cx="100" cy="122" r="8" fill="#8b4fe8" stroke="#5f27b8" stroke-width="3"/><circle cx="97" cy="119" r="1.8" fill="#fff"/><circle cx="103" cy="125" r="1.8" fill="#fff"/>';
  if (p.boca === "sonrisa") boca = '<path d="M72 150 q28 24 56 0" stroke="#a33b2e" stroke-width="7" fill="none" stroke-linecap="round"/>';
  else if (p.boca === "risa") boca = '<path d="M68 146 q32 40 64 0 q-32 12-64 0 Z" fill="#7c2418"/><path d="M74 149 q26 8 52 0 l-4 9 q-22 6-44 0 Z" fill="#fff"/><ellipse cx="100" cy="168" rx="15" ry="7" fill="#ff8a9a"/>';
  else if (p.boca === "sorpresa") boca = '<ellipse cx="100" cy="158" rx="14" ry="18" fill="#7c2418"/><ellipse cx="100" cy="166" rx="9" ry="8" fill="#ff8a9a"/>';
  else boca = '<path d="M100 148 q-30-16-44 4 q20 14 44 2 q24 12 44-2 q-14-20-44-4 Z" fill="#4a2c17"/><path d="M84 164 q16 10 32 0" stroke="#a33b2e" stroke-width="6" fill="none" stroke-linecap="round"/>';
  if (p.sombrero === "gorra") sombrero = '<path d="M48 62 a52 40 0 0 1 104 0 Z" fill="#2f9be8" stroke="#1668b8" stroke-width="3"/><ellipse cx="152" cy="64" rx="34" ry="10" fill="#1668b8"/><circle cx="100" cy="24" r="8" fill="#ffd94d"/>';
  else if (p.sombrero === "corona") sombrero = '<path d="M58 58 L48 14 L82 38 L100 6 L118 38 L152 14 L142 58 Z" fill="#ffd94d" stroke="#d9a400" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="44" r="7" fill="#e81b4d"/><circle cx="70" cy="46" r="5" fill="#2f9be8"/><circle cx="130" cy="46" r="5" fill="#2fae4e"/>';
  else if (p.sombrero === "mono") sombrero = '<path d="M100 34 L58 12 q-14 26 4 42 Z M100 34 L142 12 q14 26-4 42 Z" fill="#ff5fa2" stroke="#d81b72" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="34" r="11" fill="#d81b72"/>';
  else sombrero = '<g fill="#ffffff" stroke="#c9ced8" stroke-width="3"><circle cx="70" cy="34" r="24"/><circle cx="100" cy="22" r="28"/><circle cx="130" cy="34" r="24"/><rect x="56" y="42" width="88" height="22" rx="8"/></g>';
  return '<svg viewBox="0 0 200 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Personaje">' +
    '<ellipse cx="100" cy="196" rx="58" ry="8" fill="rgba(0,0,0,.18)"/>' +
    '<circle cx="100" cy="112" r="72" fill="#ffd9b3" stroke="#e0a878" stroke-width="3"/>' +
    '<circle cx="52" cy="132" r="13" fill="rgba(255,130,150,.55)"/><circle cx="148" cy="132" r="13" fill="rgba(255,130,150,.55)"/>' +
    ojos + nariz + boca + sombrero + "</svg>";
}


/* Dispensadores colgando con volumen 3D brillante (v8), como la
   Imagen 2: torre de moldes con lucecitas, batidoras con masa de
   colores, manga/cono de betún con rayas de caramelo, frascos de
   decoración y salero+vela, alineados sobre su panel/segmento. */
function dispensadorSVG(tipo) {
  var defs = '<defs><linearGradient id="metal-' + tipo + '" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#7e8898"/><stop offset=".38" stop-color="#f4f7fb"/>' +
    '<stop offset=".68" stop-color="#aeb7c6"/><stop offset="1" stop-color="#6d7684"/></linearGradient>' +
    '<radialGradient id="brillo-' + tipo + '" cx=".35" cy=".3" r=".9">' +
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#dfe8f4"/>' +
    '<stop offset="1" stop-color="#98a2b2"/></radialGradient></defs>';
  var luces = function (puntos) {
    return puntos.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#e81bd8" stroke="#a30f9e" stroke-width="1.6"/>' +
        '<circle cx="' + (p[0] - 1.6) + '" cy="' + (p[1] - 1.6) + '" r="1.7" fill="#ffd7fb"/>';
    }).join("");
  };
  var caramelo = function (x, alto) {
    return '<rect x="' + x + '" y="0" width="13" height="' + alto + '" rx="5" fill="#e81b4d"/>' +
      '<path d="M' + x + ' 8 l13 -6 M' + x + ' 22 l13 -6 M' + x + ' 36 l13 -6" stroke="#fff" stroke-width="5"/>';
  };
  if (tipo === "molde") return '<svg viewBox="0 0 160 150">' + defs +
    '<rect x="71" y="0" width="18" height="20" fill="url(#metal-molde)"/>' +
    '<path d="M80 16 l30 24 h-60 Z" fill="url(#brillo-molde)" stroke="#8a93a5" stroke-width="2.5"/>' +
    '<path d="M52 44 q28-12 56 0 l-8 18 h-40 Z" fill="#38b6e8" stroke="#1668b8" stroke-width="2.5"/>' +
    '<ellipse cx="80" cy="68" rx="40" ry="13" fill="#ffd94d" stroke="#d9a400" stroke-width="2.5"/>' +
    '<ellipse cx="66" cy="64" rx="16" ry="5" fill="rgba(255,255,255,.75)"/>' +
    '<path d="M30 82 q50-18 100 0 q4 30-24 42 h-52 q-28-12-24-42 Z" fill="url(#brillo-molde)" stroke="#8a93a5" stroke-width="2.5"/>' +
    '<ellipse cx="56" cy="92" rx="18" ry="22" fill="rgba(255,255,255,.65)" transform="rotate(14 56 92)"/>' +
    luces([[46, 104], [66, 114], [88, 116], [110, 108]]) +
    '<path d="M44 126 q36 12 72 0 l-6 12 q-30 9-60 0 Z" fill="#38b6e8" stroke="#1668b8" stroke-width="2.5"/>' +
    '<ellipse cx="80" cy="142" rx="30" ry="7" fill="#9b4de8"/>' +
    luces([[62, 141], [80, 144], [98, 141]]) + '</svg>';
  if (tipo === "relleno") return '<svg viewBox="0 0 160 150">' + defs +
    '<path d="M64 0 q16 24 32 0 l-5 34 h-22 Z" fill="#38b6e8" stroke="#1668b8" stroke-width="2.5"/>' +
    '<path d="M80 28 q42 10 46 46 q2 30-24 44 q-6 18-22 30 q-16-12-22-30 q-26-14-24-44 q4-36 46-46 Z" fill="#7fd4f2" stroke="#2f8fc9" stroke-width="3"/>' +
    '<ellipse cx="58" cy="66" rx="13" ry="30" fill="rgba(255,255,255,.6)" transform="rotate(12 58 66)"/>' +
    '<path d="M38 68 q42-15 84 0 l-4 17 q-38-13-76 0 Z" fill="#9b4de8"/>' +
    luces([[56, 102], [82, 110], [106, 98]]) +
    '<path d="M70 144 h20 l-5 6 h-10 Z" fill="#2f8fc9"/></svg>';
  if (tipo === "extras") return '<svg viewBox="0 0 160 150">' + defs + caramelo(30, 30) +
    '<g transform="rotate(24 52 64)"><rect x="28" y="28" width="48" height="62" rx="14" fill="rgba(190,230,250,.9)" stroke="#6fa8c9" stroke-width="3"/>' +
    '<rect x="37" y="19" width="30" height="15" rx="5" fill="url(#metal-extras)"/>' +
    '<ellipse cx="42" cy="52" rx="7" ry="20" fill="rgba(255,255,255,.7)"/>' +
    '<circle cx="44" cy="50" r="5.5" fill="#ff5f6d"/><circle cx="62" cy="62" r="5.5" fill="#4dc3ff"/><circle cx="46" cy="74" r="5.5" fill="#ffe14d"/></g>' +
    '<rect x="104" y="60" width="25" height="64" rx="7" fill="#ff8ac2" stroke="#d81b72" stroke-width="3"/>' +
    '<path d="M104 80 l25 -12 M104 102 l25 -12" stroke="#fff" stroke-width="6"/>' +
    '<ellipse cx="111" cy="86" rx="4" ry="26" fill="rgba(255,255,255,.55)"/>' +
    '<ellipse cx="116" cy="43" rx="11" ry="17" fill="#ffb020"/><ellipse cx="116" cy="48" rx="5" ry="9" fill="#fff3b0"/>' +
    '<circle cx="52" cy="116" r="4" fill="#ff5f6d"/><circle cx="72" cy="130" r="4" fill="#4dc3ff"/><circle cx="40" cy="134" r="4" fill="#7dff6a"/></svg>';
  if (tipo === "empaque") return '<svg viewBox="0 0 160 150">' + defs +
    '<rect x="71" y="0" width="18" height="26" fill="url(#metal-empaque)"/>' +
    '<path d="M32 44 h96 l-13 21 h-70 Z" fill="#ff8ac2" stroke="#d81b72" stroke-width="3"/>' +
    '<rect x="40" y="63" width="80" height="58" rx="8" fill="#f2c184" stroke="#b97a3d" stroke-width="3"/>' +
    '<path d="M40 85 h80 M80 63 v58" stroke="#b97a3d" stroke-width="4"/>' +
    '<ellipse cx="56" cy="92" rx="9" ry="24" fill="rgba(255,255,255,.45)"/>' +
    '<path d="M80 63 q-26-24-38-8 q-8 16 20 14 M80 63 q26-24 38-8 q8 16-20 14" fill="none" stroke="#e81b4d" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="80" cy="65" r="8" fill="#e81b4d"/></svg>';
  if (tipo === "masa") return '<svg viewBox="0 0 160 150">' + defs +
    '<rect x="69" y="0" width="22" height="24" fill="url(#metal-masa)"/>' +
    '<ellipse cx="80" cy="28" rx="48" ry="17" fill="url(#brillo-masa)" stroke="#8a93a5" stroke-width="2"/>' +
    '<ellipse cx="80" cy="22" rx="34" ry="11" fill="#ffd94d"/>' +
    luces([[50, 30], [80, 37], [110, 30]]) +
    '<path d="M4 58 q4 36 32 36 q28 0 32-36 Z" fill="#f4f7fb" stroke="#aeb7c6" stroke-width="3"/><ellipse cx="36" cy="58" rx="32" ry="10" fill="#ff5fd2"/>' +
    '<ellipse cx="24" cy="55" rx="11" ry="3.5" fill="rgba(255,255,255,.8)"/>' +
    '<path d="M92 58 q4 36 32 36 q28 0 32-36 Z" fill="#f4f7fb" stroke="#aeb7c6" stroke-width="3"/><ellipse cx="124" cy="58" rx="32" ry="10" fill="#ffd94d"/>' +
    '<ellipse cx="112" cy="55" rx="11" ry="3.5" fill="rgba(255,255,255,.8)"/>' +
    '<path d="M42 86 q4 42 38 42 q34 0 38-42 Z" fill="#ffffff" stroke="#aeb7c6" stroke-width="3"/><ellipse cx="80" cy="86" rx="38" ry="12" fill="#5a2d18"/>' +
    '<ellipse cx="64" cy="82" rx="13" ry="4" fill="rgba(255,255,255,.45)"/>' +
    '<path d="M80 42 v36 M67 60 q13 19 26 0 M69 76 q11 15 22 0" stroke="#6d7686" stroke-width="4" fill="none"/>' +
    '<path d="M28 94 q6 28 26 32 l-4 15 q-28-7-32-36 Z M132 94 q-6 28-26 32 l4 15 q28-7 32-36 Z" fill="#38b6e8"/>' +
    '<path d="M67 132 h26 l-8 16 h-10 Z" fill="url(#metal-masa)"/></svg>';
  if (tipo === "betun" || tipo === "decor") {
    var c1 = tipo === "betun" ? "#e81bd8" : "#9b4de8", c2 = tipo === "betun" ? "#ffd94d" : "#38b6e8";
    return '<svg viewBox="0 0 160 150">' + defs +
      caramelo(38, 40) + caramelo(74, 44) + caramelo(110, 40) +
      '<ellipse cx="80" cy="42" rx="20" ry="10" fill="#e81bd8"/>' +
      '<clipPath id="cono-' + tipo + '"><path d="M14 54 q66-28 132 0 q-8 24-32 28 q7 21-15 30 q3 19-19 38 q-22-19-19-38 q-22-9-15-30 q-24-4-32-28 Z"/></clipPath>' +
      '<g clip-path="url(#cono-' + tipo + ')">' +
      '<rect x="10" y="38" width="140" height="116" fill="#ffffff"/>' +
      '<path d="M4 66 q76-26 152 0 l-4 17 q-72-24-144 0 Z" fill="' + c1 + '"/>' +
      '<path d="M22 94 q58-18 116 0 l-4 16 q-54-16-108 0 Z" fill="' + c2 + '"/>' +
      '<path d="M44 120 q36-11 72 0 l-4 15 q-32-9-64 0 Z" fill="' + c1 + '"/>' +
      '<ellipse cx="52" cy="86" rx="15" ry="42" fill="rgba(255,255,255,.55)" transform="rotate(13 52 86)"/>' +
      '<path d="M112 52 q22 44-6 92 l16 4 q34-52 8-96 Z" fill="rgba(90,60,120,.16)"/></g>' +
      '<path d="M14 54 q66-28 132 0 q-8 24-32 28 q7 21-15 30 q3 19-19 38 q-22-19-19-38 q-22-9-15-30 q-24-4-32-28 Z" fill="none" stroke="#c9ced8" stroke-width="3"/>' +
      '<path d="M72 146 h16 l-4 4 h-8 Z" fill="#38b6e8"/></svg>';
  }
  /* decoración: frascos de cristal con dulces, como la Imagen 2 */
  return '<svg viewBox="0 0 160 150">' + defs + caramelo(74, 34) +
    [[34, "#4dc3ff", "#ff5f6d"], [80, "#ffe14d", "#ff8ac2"], [126, "#7dff6a", "#4dc3ff"]].map(function (f) {
      return '<circle cx="' + f[0] + '" cy="60" r="28" fill="rgba(220,245,255,.8)" stroke="#b388ff" stroke-width="4"/>' +
        '<circle cx="' + (f[0] - 10) + '" cy="52" r="8" fill="' + f[1] + '"/><circle cx="' + (f[0] + 9) + '" cy="64" r="8" fill="' + f[2] + '"/>' +
        '<circle cx="' + (f[0] - 2) + '" cy="73" r="7" fill="#ffffff"/>' +
        '<ellipse cx="' + (f[0] - 13) + '" cy="46" rx="7" ry="13" fill="rgba(255,255,255,.85)" transform="rotate(-18 ' + (f[0] - 13) + ' 46)"/>' +
        '<path d="M' + (f[0] - 18) + ' 84 h36 l-5 34 q-13 9-26 0 Z" fill="url(#metal-chispas)" stroke="#8a8f98" stroke-width="2"/>';
    }).join("") +
    '<path d="M22 120 q58 28 116 0 l-9 17 q-49 21-98 0 Z" fill="#c218c2"/>' +
    '<path d="M71 142 h18 l-5 8 h-8 Z" fill="#e81bd8"/></svg>';
}

/* ================= Audio sintetizado (Web Audio API) ================= */
var AudioJuego = (function () {
  var ctx = null, maestro = null, busMusica = null, silenciado = false, musicaTimer = null, paso = 0;
  function iniciar() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    maestro = ctx.createGain(); maestro.gain.value = silenciado ? 0 : 0.9;
    maestro.connect(ctx.destination);
    busMusica = ctx.createGain(); busMusica.gain.value = 1; busMusica.connect(maestro);
    arrancarMusica();
  }
  function tono(freq, dur, tipo, vol, cuando, deslizaA, destino) {
    if (!ctx || silenciado) return;
    var t = ctx.currentTime + (cuando || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo || "sine"; o.frequency.setValueAtTime(freq, t);
    if (deslizaA) o.frequency.exponentialRampToValueAtTime(deslizaA, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(destino || maestro); o.start(t); o.stop(t + dur + 0.05);
  }
  function ruido(dur, vol, filtroFreq, cuando) {
    if (!ctx || silenciado) return;
    var t = ctx.currentTime + (cuando || 0);
    var n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = filtroFreq || 900;
    var g = ctx.createGain(); g.gain.value = vol || 0.15;
    src.connect(f); f.connect(g); g.connect(maestro); src.start(t);
  }
  /* Melodía alegre tipo MIDI clásico: do mayor, bucle de 16 pasos */
  var MELODIA = [523, 659, 784, 659, 880, 784, 659, 587, 523, 659, 784, 1047, 880, 784, 659, 587];
  var BAJO = [131, 0, 196, 0, 175, 0, 196, 0, 131, 0, 196, 0, 147, 0, 196, 0];
  function arrancarMusica() {
    if (musicaTimer) return;
    musicaTimer = setInterval(function () {
      if (!ctx || silenciado || document.hidden) return;
      tono(MELODIA[paso % 16], 0.24, "triangle", 0.055, 0, null, busMusica);
      if (BAJO[paso % 16]) tono(BAJO[paso % 16], 0.3, "sine", 0.09, 0, null, busMusica);
      paso++;
    }, 265);
  }
  function bajarMusica(segundos) {
    if (!ctx || !busMusica) return;
    var ahora = ctx.currentTime;
    busMusica.gain.cancelScheduledValues(ahora);
    busMusica.gain.setValueAtTime(busMusica.gain.value, ahora);
    busMusica.gain.linearRampToValueAtTime(0.25, ahora + 0.06);
    busMusica.gain.linearRampToValueAtTime(1, ahora + (segundos || 0.9));
  }
  return {
    iniciar: iniciar,
    bajarMusica: bajarMusica,
    alternarSilencio: function () {
      silenciado = !silenciado;
      if (maestro) maestro.gain.value = silenciado ? 0 : 0.9;
      return silenciado;
    },
    estaSilenciado: function () { return silenciado; },
    toque: function () { var v = 0.94 + Math.random() * 0.12; tono(740 * v, 0.09, "triangle", 0.14, 0, 980 * v); },
    dispensador: function () { ruido(0.4, 0.16, 700); tono(210, 0.38, "sine", 0.1, 0, 130); },
    cinta: function () { ruido(0.8, 0.1, 420); tono(88, 0.8, "sawtooth", 0.045, 0, 74); },
    campana: function () { bajarMusica(1.1); [1047, 1319, 1568, 2093].forEach(function (f, i) { tono(f, 0.55, "sine", 0.16, i * 0.11); }); },
    error: function () { bajarMusica(0.8); tono(220, 0.22, "square", 0.07); tono(175, 0.32, "square", 0.07, 0.16); },
    basura: function () { bajarMusica(1); ruido(0.25, 0.2, 500); tono(160, 0.3, "sine", 0.16, 0.12, 70); ruido(0.35, 0.14, 900, 0.3); },
    volteo: function () { ruido(0.12, 0.12, 2400); tono(520, 0.1, "triangle", 0.08, 0, 760); },
    pareja: function () { tono(880, 0.16, "triangle", 0.15); tono(1175, 0.26, "triangle", 0.15, 0.1); },
    fanfarria: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tono(f, 0.34, "triangle", 0.16, i * 0.14); }); }
  };
})();

/* ================= Navegación, escala y récords ================= */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
var pantallaActual = "selector";
/* Guardado versionado: un solo JSON con versión, respaldo .bak y
   migración de los récords sueltos de la v1 (skill save-systems). */
var CLAVE_GUARDADO = "feryeli-guardado";
var guardadoCache = null;
function cargarGuardado() {
  if (guardadoCache) return guardadoCache;
  var datos = { version: 2, records: {}, demoVista: false, silenciado: false };
  try {
    var crudo = localStorage.getItem(CLAVE_GUARDADO) || localStorage.getItem(CLAVE_GUARDADO + "-bak");
    if (crudo) {
      var leido = JSON.parse(crudo);
      if (leido && leido.version === 2 && leido.records) datos = leido;
    } else {
      ["pasteleria", "memorama", "personaje"].forEach(function (j) {
        var viejo = parseInt(localStorage.getItem("feryeli-record-" + j) || "0", 10);
        if (viejo > 0) datos.records[j] = viejo;
      });
    }
  } catch (e) { /* almacenamiento no disponible: se juega sin guardar */ }
  guardadoCache = datos;
  return datos;
}
function persistirGuardado() {
  try {
    var anterior = localStorage.getItem(CLAVE_GUARDADO);
    if (anterior) localStorage.setItem(CLAVE_GUARDADO + "-bak", anterior);
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(guardadoCache));
  } catch (e) { /* sin almacenamiento */ }
}
function guardarRecord(juego, puntos) {
  var datos = cargarGuardado();
  datos.records[juego] = Math.max(datos.records[juego] || 0, puntos);
  persistirGuardado();
  return datos.records[juego];
}
function leerRecord(juego) { return cargarGuardado().records[juego] || 0; }
function pintarRecords() {
  [["pasteleria", "#record-pasteleria"], ["memorama", "#record-memorama"], ["personaje", "#record-personaje"]]
    .forEach(function (par) {
      var r = leerRecord(par[0]);
      $(par[1]).textContent = r > 0 ? "⭐ Récord: " + r : "";
    });
}
function mostrarPantalla(nombre, empujar) {
  pantallaActual = nombre;
  $$(".pantalla").forEach(function (p) { p.classList.remove("activa"); });
  $("#pantalla-" + nombre).classList.add("activa");
  if (nombre === "menu" || nombre === "selector") { detenerTemporizadores(); pintarRecords(); }
  if (empujar !== false && nombre !== "menu" && nombre !== "selector") {
    try { history.pushState({ pantalla: nombre }, "", "#" + nombre); } catch (e) { /* archivo local */ }
  }
}
function detenerTemporizadores() {
  if (Pasteleria.timer) { clearInterval(Pasteleria.timer); Pasteleria.timer = null; }
  if (Memorama.timer) { clearInterval(Memorama.timer); Memorama.timer = null; }
}
var ANCHO_ESCENA = 1280;
function factorX() { return ANCHO_ESCENA / 1280; }
function ajustarEscala() {
  var marco = $("#marco");
  var estilo = getComputedStyle(marco);
  var ancho = marco.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
  var alto = marco.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
  /* Pantalla completa sin barras ni deformar: la altura de diseño es 720 y
     el ancho de diseño sigue la proporción real de la pantalla. */
  ANCHO_ESCENA = Math.max(1024, Math.min(1680, Math.round(720 * ancho / alto)));
  var escenario = $("#escenario");
  escenario.style.width = ANCHO_ESCENA + "px";
  escenario.style.setProperty("--fx", factorX());
  var escala = Math.min(ancho / ANCHO_ESCENA, alto / 720);
  escenario.style.transform = "scale(" + escala + ")";
  if (typeof Memorama !== "undefined" && Memorama.cartas && Memorama.cartas.length &&
      pantallaActual === "memorama") Memorama.pintar();
}
function pintarSonido() {
  var icono = AudioJuego.estaSilenciado() ? "✕" : "♪";
  $$(".btn-sonido").forEach(function (b) { b.textContent = icono; });
}

/* ================= LA PASTELERÍA ================= */
var Pasteleria = {
  dificultad: "principiante", pedido: null, pastel: null, puntos: 0, racha: 0,
  segundos: 0, segundosTotal: 90, timer: null, jugando: false, entregando: false, demoPaso: -1, reglas: false, dispVistos: 0,
  partida: null, autoRestante: null, modo: "feryeli",
  /* v21: banda de 6 cuadros siempre visibles bajo sus estaciones;
     en niveles bajos los cuadros que aún no tocan se ven bloqueados. */
  paneles: [
    { atributo: "forma", titulo: "1 · Moldes", dispensador: "molde" },
    { atributo: "masa", titulo: "2 · Masa", dispensador: "masa" },
    { atributo: "relleno", titulo: "3 · Relleno", dispensador: "relleno" },
    { atributo: "betun", titulo: "4 · Betún", dispensador: "betun" },
    { atributo: "decoracion", titulo: "5 · Adornos", dispensador: "chispas", rejilla: true },
    { atributo: "extras", titulo: "6 · Acabados", dispensador: "extras", extras: true }
  ],
  estacion: 0,
  /* Columnas alineadas: cada panel va centrado bajo el dispensador
     (manga) que hace esa función, y el pastel se detiene en ese centro.
     Principiante: 4 columnas anchas. Intermedio/Avanzado: 6 columnas.
     Empaque siempre a la derecha, sobre la plataforma de estrella. */
  columnas: function () {
    var paneles = ["forma", "masa", "relleno", "betun", "decoracion", "extras"];
    var centros = [300, 430, 565, 705, 860, 1010];
    var mapa = {};
    paneles.forEach(function (pn, i) { mapa[pn] = centros[i]; });
    mapa.empaque = 1028;
    mapa.anchoPanel = 116;
    mapa.paneles = paneles;
    return mapa;
  },
  totalPisos: function () { return numeroPisosDe(this.pedido); },
  /* v18: recorrido por piso. En Avanzado cada piso pasa por
     Molde → Masa → Relleno → Betún; al terminar un piso se apila y
     empieza el siguiente. Decoración, chispas y vela van al final,
     sobre el piso superior, y luego Empaque. */
  estaciones: function () {
    var a = DIFICULTADES[this.dificultad].atributos, col = this.columnas();
    var lista = [], total = this.totalPisos();
    /* Flujo literal: molde una vez; masa y relleno entre capas;
       betún opcional arriba; adornos; efecto; salida/empaque. */
    lista.push({ id: "forma", nombre: "Moldes", piso: 0, x: col.forma, disp: "molde", paneles: ["forma"] });
    for (var p = 0; p < total; p++) {
      lista.push({ id: "masa", nombre: "Masa", piso: p, x: col.masa, disp: "masa", paneles: ["masa"] });
      if (a.indexOf("relleno") >= 0 && p < total - 1)
        lista.push({ id: "relleno", nombre: "Relleno", piso: p, x: col.relleno, disp: "relleno", paneles: ["relleno"] });
    }
    lista.push({ id: "betun", nombre: "Betún", piso: total, x: col.betun, disp: "betun", paneles: ["betun"] });
    lista.push({ id: "decoracion", nombre: "Adornos", piso: total, x: col.decoracion, disp: "chispas", paneles: ["decoracion"] });
    if (a.indexOf("chispas") >= 0 || a.indexOf("vela") >= 0)
      lista.push({ id: "extras", nombre: "Acabados", piso: total, x: col.extras, disp: "extras", paneles: ["extras"] });
    lista.push({ id: "empaque", nombre: "Salida", piso: total, x: col.empaque, disp: "empaque", paneles: [] });
    return lista;
  },
  /* Piso en curso según la estación (total = torre armada, decorando) */
  pisoActual: function () {
    var lista = this.estaciones();
    var est = lista[Math.max(0, Math.min(this.estacion, lista.length - 1))];
    return est ? est.piso : 0;
  },
  /* Sin selección por defecto: forma/masa/relleno/betún/decoración
     empiezan en null y hay que elegirlos en orden, como el original.
     Chispas y vela son opcionales (encender/apagar). */
  requeridos: function () {
    return DIFICULTADES[this.dificultad].atributos.filter(function (a) {
      return a !== "chispas" && a !== "vela";
    });
  },
  requeridosPiso: function () {
    return this.requeridos().filter(function (a) { return a !== "decoracion"; });
  },
  faltante: function () {
    var total = this.totalPisos(), a = DIFICULTADES[this.dificultad].atributos;
    if (!this.pastel.pisos[0].forma) return { atributo: "forma", piso: 0 };
    for (var p = 0; p < total; p++) {
      if (!this.pastel.pisos[p].masa) return { atributo: "masa", piso: p };
      if (a.indexOf("relleno") >= 0 && p < total - 1 && !this.pastel.pisos[p].relleno)
        return { atributo: "relleno", piso: p };
    }
    if (!this.pastel.betun) return { atributo: "betun", piso: total };
    if (!this.pastel.decoracion) return { atributo: "decoracion", piso: total };
    return null;
  },
  avisarFalta: function (atributo, piso) {
    AudioJuego.toque();
    this.mensaje("Elige primero " + NOMBRES_ATRIBUTO[atributo] +
      (this.totalPisos() > 1 && piso != null && piso < this.totalPisos()
        ? " del piso " + (piso + 1) : ""), "mal");
    var panel = document.querySelector('#pas-paneles .panel[data-panel="' + atributo + '"]');
    if (panel) {
      panel.classList.remove("sacudida"); void panel.offsetWidth;
      panel.classList.add("sacudida");
      setTimeout(function () { panel.classList.remove("sacudida"); }, 500);
    }
  },
  alinearColumnas: function () {
    var col = this.columnas(), fx = factorX();
    var dispPorPanel = { forma: "molde", masa: "masa", relleno: "relleno",
      betun: "betun", decoracion: "chispas", extras: "extras", empaque: "empaque" };
    $$("#pas-paneles .panel").forEach(function (panel) {
      var centro = col[panel.dataset.panel];
      if (centro) {
        panel.style.left = (centro * fx) + "px";
        panel.style.width = (col.anchoPanel * fx) + "px";
      }
    });
    $$("#pas-dispensadores .dispensador").forEach(function (d) {
      var panel = Object.keys(dispPorPanel).filter(function (k) {
        return dispPorPanel[k] === d.dataset.disp;
      })[0];
      var centro = panel ? col[panel] : null;
      var idxEst = Pasteleria.estaciones().findIndex(function (e) { return e.disp === d.dataset.disp; });
      var visible = false; /* v13: máquinas integradas en la escena original */
      d.style.display = visible ? "" : "none";
      d.classList.toggle("disp-aparece", !!visible && idxEst === Pasteleria.dispVistos && Pasteleria.dispVistos > 0);
      if (centro) d.style.left = (centro * fx) + "px";
    });
  },
  construir: function () {
    var disp = $("#pas-dispensadores");
    disp.innerHTML = [["molde", "Moldes"], ["masa", "Masa"], ["relleno", "Relleno"],
      ["betun", "Betún"], ["chispas", "Adornos"], ["extras", "Acabados"],
      ["empaque", "Empaque"]]
      .map(function (d) {
        return '<div class="dispensador disp-' + d[0] + '" data-disp="' + d[0] + '">' +
          dispensadorSVG(d[0]) + '<div class="disp-nombre">' + d[1] + '</div></div>';
      }).join("");
    var cont = $("#pas-paneles");
    cont.innerHTML = this.paneles.map(function (panel) {
      var atributos = panel.extras ? ["chispas", "vela"] : [panel.atributo];
      var botones = atributos.map(function (atributo) {
        return CATALOGOS[atributo].filter(function (op) {
          return !panel.extras || op.id !== "ninguna" && op.id !== "no";
        }).map(function (op) {
          return '<button class="opcion" data-atributo="' + atributo + '" data-valor="' + op.id + '">' +
            '<span class="op-icono">' + iconoOpcion(atributo, op) + "</span><span>" + op.nombre + "</span></button>";
        }).join("");
      }).join("");
      return '<div class="panel" data-panel="' + panel.atributo + '"><h3>' + panel.titulo + "</h3>" +
        '<div class="panel-opciones' + (panel.rejilla ? " rejilla" : "") + '">' + botones +
        '</div><div class="panel-nota" hidden></div></div>';
    }).join("");
    var self = this;
    $$("#pas-paneles .opcion").forEach(function (btn) {
      btn.addEventListener("click", function () { self.elegir(btn.dataset.atributo, btn.dataset.valor); });
    });
    $$("#pas-dificultades button").forEach(function (btn) {
      btn.addEventListener("click", function () { self.empezar(btn.dataset.dificultad); });
    });
    $$("#pas-velo [data-empezar]").forEach(function (btn) {
      btn.addEventListener("click", function () { self.empezar(btn.dataset.empezar); });
    });
    $("#pas-atras").addEventListener("click", function () { self.moverEstacion(-1); });
    $("#pas-adelante").addEventListener("click", function () { self.moverEstacion(1); });
    $("#pas-reglas-empezar").addEventListener("click", function () { self.reglasTerminar(); });
    $("#pas-fin-reintentar").addEventListener("click", function () {
      AudioJuego.toque(); $("#pas-fin").classList.add("oculto"); self.empezar(self.dificultad);
    });
    $("#pas-demo-siguiente").addEventListener("click", function () { AudioJuego.toque(); self.demoAvanzar(); });
    $("#pas-demo-saltar").addEventListener("click", function () { AudioJuego.toque(); self.demoTerminar(); });
    $("#pas-reiniciar").addEventListener("click", function () {
      if (!self.jugando || self.entregando) return;
      AudioJuego.toque(); self.pastel = self.pastelBase(self.totalPisos()); self.estacion = 0;
      self.pintarPastel(); self.marcarElegidas(); self.pintarEstacion();
      self.mensaje("Papel vacío: elige el molde", "bien");
    });
  },
  pastelBase: function (pisos) {
    var lista = [];
    for (var i = 0; i < (pisos || 1); i++)
      lista.push({ forma: null, masa: null, relleno: null, betun: null });
    return { pisos: lista, betun: null, chispas: "ninguna", decoracion: null, vela: "no" };
  },
  empezar: function (dificultad) {
    this.dificultad = dificultad; this.puntos = 0; this.racha = 0;
    this.partida = crearPartida(dificultad);
    $("#pas-velo").classList.add("oculto");
    $("#pas-fin").classList.add("oculto");
    $$("#pas-dificultades button").forEach(function (b) {
      b.classList.toggle("elegida", b.dataset.dificultad === dificultad);
    });
    this.dispVistos = 0;
    this.pedido = null;
    this.nuevoPedido();
  },
  demoPasos: [
    { texto: "1 de 3 · Mira el pedido de la izquierda: así debe quedar tu pastel. El papel empieza vacío.", resalta: "#pas-pedido" },
    { texto: "2 de 3 · Nada viene elegido: toca primero la base/forma para que aparezca la charola, luego la masa y sigue en cada panel bajo su dispensador; mueve el pastel con las flechas verdes. En Intermedio y Avanzado armas las capas con relleno entre ellas.", resalta: "#pas-pedal" },
    { texto: "3 de 3 · En Empaque, la flecha verde derecha entrega el pastel. Si no quedó igualito, va a la basura y cuenta como error.", resalta: "#pas-adelante" }
  ],
  demoEmpezar: function () { this.demoPaso = 0; this.demoPintar(); },
  demoPintar: function () {
    $$(".resaltado-demo").forEach(function (e) { e.classList.remove("resaltado-demo"); });
    if (this.demoPaso < 0) { $("#pas-demo").classList.add("oculto"); return; }
    var paso = this.demoPasos[this.demoPaso];
    $("#pas-demo-texto").textContent = paso.texto;
    $("#pas-demo-siguiente").textContent = this.demoPaso === 2 ? "¡A hornear! ➜" : "Siguiente ➜";
    $("#pas-demo").classList.remove("oculto");
    var el = $(paso.resalta); if (el) el.classList.add("resaltado-demo");
  },
  demoAvanzar: function () {
    this.demoPaso++;
    if (this.demoPaso >= this.demoPasos.length) this.demoTerminar();
    else this.demoPintar();
  },
  demoTerminar: function () {
    this.demoPaso = -1; this.demoPintar();
    var datos = cargarGuardado(); datos.demoVista = true; persistirGuardado();
  },
  reglasEmpezar: function () {
    if (this.modo === "clasica") return; /* clásica sin personajes */
    this.reglas = true;
    var r = $("#pas-reglas"); r.classList.remove("oculto", "saliendo");
    AudioJuego.toque();
  },
  reglasTerminar: function () {
    if (!this.reglas) return;
    AudioJuego.toque();
    var r = $("#pas-reglas"); r.classList.add("saliendo");
    var self = this;
    setTimeout(function () { r.classList.add("oculto"); r.classList.remove("saliendo"); self.reglas = false; }, 750);
    var datos = cargarGuardado(); datos.demoVista = true; persistirGuardado();
  },
  nuevoPedido: function () {
    if (!(this.dificultad !== "principiante" && this.pedido))
      this.pedido = crearPedido(this.dificultad);
    this.pastel = this.pastelBase(this.totalPisos());
    this.segundosTotal = 0; this.segundos = 0; /* sin cuenta atrás */
    this.jugando = true; this.entregando = false;
    this.autoRestante = DIFICULTADES[this.dificultad].autoSegundos;
    $("#pas-caja").classList.add("oculto");
    var pastelEl = $("#pas-pastel");
    this._secuencia = (this._secuencia || 0) + 1;
    pastelEl.classList.remove("a-la-basura", "en-manos", "viajando-estrella",
      "en-estrella", "rechazado", "aprobado", "volando");
    pastelEl.style.opacity = ""; pastelEl.style.transform = "";
    pastelEl.getAnimations && pastelEl.getAnimations().forEach(function (a) { a.cancel(); });
    var sombra = $("#pas-sombra-pastel");
    if (sombra) { sombra.className = ""; sombra.style.opacity = "0"; }
    var salpica = $("#pas-bote-salpica");
    if (salpica) salpica.className = "";
    this.estacion = 0;
    pastelEl.style.transition = "none"; pastelEl.style.left = (270 * factorX()) + "px"; pastelEl.style.bottom = "14px";
    void pastelEl.offsetWidth;
    pastelEl.style.transition = ""; pastelEl.style.left = (this.estaciones()[0].x * factorX()) + "px";
    AudioJuego.cinta();
    this.pintarTodo();
    if (this.timer) clearInterval(this.timer);
    var self = this;
    this.timer = setInterval(function () {
      if (pantallaActual !== "pasteleria" || !self.jugando || self.entregando || self.demoPaso >= 0 || self.reglas) return;
      self.segundos++; /* eficiencia para puntuación final */
      if (self.autoRestante != null) {
        self.autoRestante--;
        self.pintarAuto(); self.pintarTiempo();
        if (self.autoRestante <= 0) {
          self.autoRestante = DIFICULTADES[self.dificultad].autoSegundos;
          self.moverEstacion(1, true);
        }
      }
    }, 1000);
  },
  textoPedido: function () {
    var p = this.pedido, a = DIFICULTADES[this.dificultad].atributos;
    var partes = [p.pisos.length + (p.pisos.length > 1 ? " pisos" : " piso"),
      buscar(FORMAS, p.forma).nombre.toLowerCase(),
      "masa de " + buscar(MASAS, p.masa).nombre.toLowerCase()];
    if (a.indexOf("relleno") >= 0)
      partes.push("relleno " + buscar(RELLENOS, p.relleno).nombre.toLowerCase());
    partes.push(p.betun === "ninguno" ? "sin betún"
      : "betún de " + buscar(BETUNES, p.betun).nombre.toLowerCase());
    partes.push("con " + buscar(DECORACIONES, p.decoracion).nombre.toLowerCase());
    if (p.chispas === "colores") partes.push("con azúcar");
    if (p.vela === "si") partes.push("con soplete");
    return partes.join(" · ");
  },
  pintarTodo: function () {
    var escena = DIFICULTADES[this.dificultad].atributos.indexOf("relleno") >= 0
      ? window.ESCENA_AVANZADA : window.ESCENA_PASTELERIA;
    if (escena) $("#pantalla-pasteleria").style.backgroundImage = "url(" + escena + ")";
    var attrsTV = DIFICULTADES[this.dificultad].atributos;
    var pedidoVisible = Object.assign({}, this.pedido, {
      pisos: this.pedido.pisos.map(function (piso) {
        return Object.assign({}, piso, {
          relleno: attrsTV.indexOf("relleno") >= 0 ? piso.relleno : null });
      }),
      chispas: attrsTV.indexOf("chispas") >= 0 ? this.pedido.chispas : "ninguna",
      vela: attrsTV.indexOf("vela") >= 0 ? this.pedido.vela : "no" });
    $("#pas-pedido").classList.toggle("torre", this.totalPisos() > 1);
    $("#pas-pedido-mini").innerHTML = pastelSVG(pedidoVisible);
    $("#pas-pedido-texto").textContent = this.textoPedido();
    var cola = $("#pas-cola");
    if (cola && this.partida) {
      var enCola = this.dificultad === "principiante" ? 0
        : Math.min(2, Math.max(0, this.partida.meta - this.partida.aciertos - 1));
      cola.innerHTML = "";
      for (var ci = 0; ci < enCola; ci++) {
        var mini = document.createElement("div");
        mini.className = "pas-cola-mini";
        mini.innerHTML = pastelSVG(this.pedido, true);
        cola.appendChild(mini);
      }
    }
    $("#pas-puntos").textContent = this.puntos;
    $("#pas-racha").textContent = this.racha;
    $("#pas-puntos-pantalla").textContent = this.puntos;
    $("#pas-racha-pantalla").textContent = this.racha;
    this.pintarPartida();
    var activos = DIFICULTADES[this.dificultad].atributos;
    $$("#pas-paneles .panel").forEach(function (panel) {
      var atributos = panel.dataset.panel === "extras" ? ["chispas", "vela"] : [panel.dataset.panel];
      var bloqueado = atributos.every(function (at) { return activos.indexOf(at) < 0; });
      panel.style.display = ""; /* 6 cuadros siempre; bloqueado = atenuado */
      panel.classList.toggle("bloqueado", bloqueado);
      panel.classList.remove("mal", "bien");
      panel.querySelectorAll(".opcion").forEach(function (btn) {
        btn.classList.toggle("op-bloqueada", activos.indexOf(btn.dataset.atributo) < 0);
      });
      var nota = panel.querySelector(".panel-nota");
      nota.hidden = !bloqueado;
      nota.textContent = bloqueado ? "En niveles más altos" : ""; panel.classList.toggle("panel-bloqueado", bloqueado);
    });
    this.alinearColumnas();
    this.pintarEstacion();
    this.pintarPastel(); this.marcarElegidas(); this.pintarTiempo();
  },
  pintarPastel: function () {
    var el = $("#pas-pastel");
    el.classList.toggle("torre", this.totalPisos() > 1 && this.pisoActual() >= this.totalPisos());
    el.innerHTML = pastelSVG(this.pastel, true, this.pisoActual());
    el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  },
  marcarElegidas: function () {
    var self = this;
    var piso = this.pastel.pisos[Math.min(this.pisoActual(), this.totalPisos() - 1)];
    $$("#pas-paneles .opcion").forEach(function (btn) {
      var at = btn.dataset.atributo;
      var valor = at === "betun" ? self.pastel.betun
        : ATRIBUTOS_PISO.indexOf(at) >= 0 ? piso[at] : self.pastel[at];
      btn.classList.toggle("elegida", valor === btn.dataset.valor);
    });
  },
  pintarTiempo: function () {
    var total = DIFICULTADES[this.dificultad].autoSegundos;
    var relleno = $("#pas-tiempo-relleno"), anillo = $("#pas-tiempo-anillo");
    if (total == null) {
      relleno.style.width = "0%";
      if (anillo) { var c0 = 2 * Math.PI * 34; anillo.style.strokeDasharray = c0.toFixed(1); anillo.style.strokeDashoffset = c0.toFixed(1); }
      $("#pas-tiempo").classList.remove("poco");
      $("#pas-tiempo-texto").textContent = "—";
      return;
    }
    var restante = Math.max(0, this.autoRestante == null ? total : this.autoRestante);
    var fraccion = restante / total;
    relleno.style.width = (fraccion * 100) + "%";
    relleno.classList.toggle("poco", restante <= 4);
    if (anillo) {
      var circ = 2 * Math.PI * 34;
      anillo.style.strokeDasharray = circ.toFixed(1);
      anillo.style.strokeDashoffset = (circ * (1 - fraccion)).toFixed(1);
      anillo.classList.toggle("poco", restante <= 4);
    }
    $("#pas-tiempo").classList.toggle("poco", restante <= 4);
    $("#pas-tiempo-texto").textContent = restante + " s";
  },
  pintarPartida: function () {
    var partida = this.partida || crearPartida(this.dificultad);
    $("#pas-meta-pantalla").textContent = partida.meta
      ? partida.aciertos + "/" + partida.meta : partida.aciertos + " · libre";
    var marcas = "";
    for (var i = 0; i < partida.erroresMax; i++) marcas += i < partida.errores ? "●" : "○";
    $("#pas-errores-pantalla").textContent = marcas;
    this.pintarAuto();
  },
  pintarAuto: function () {
    var sub = document.querySelector(".pas-ayuda-sub");
    if (!sub) return;
    sub.textContent = this.autoRestante != null && this.jugando && !this.entregando
      ? "⏩ Avanza sola en " + Math.max(0, this.autoRestante) + " s"
      : "Banda manual · flecha verde";
  },
  finDelJuego: function () {
    this.jugando = false;
    if (this.timer) clearInterval(this.timer);
    var partida = this.partida;
    $("#pas-fin-titulo").textContent = partida.gano
      ? "🏆 ¡Pedidos completados!" : "💔 Fin del juego";
    $("#pas-fin-texto").textContent = (partida.gano
      ? "Entregaste los " + partida.meta + " pasteles correctos en " +
        DIFICULTADES[this.dificultad].nombre + ". "
      : "Tres pasteles incorrectos y se acabó la partida. ") +
      "Pasteles correctos: " + partida.aciertos +
      (partida.meta ? " de " + partida.meta : "") +
      " · Errores: " + partida.errores + " · Puntos: " + this.puntos + " ⭐";
    $("#pas-fin").classList.remove("oculto");
    if (partida.gano) AudioJuego.fanfarria();
  },
  mensaje: function (texto, clase) {
    var el = $("#pas-mensaje");
    el.textContent = texto; el.className = "visible " + clase;
    clearTimeout(this._msgTimer);
    this._msgTimer = setTimeout(function () { el.className = ""; }, 2400);
  },
  pintarEstacion: function () {
    var lista = this.estaciones();
    if (this.estacion > this.dispVistos) { this.dispVistos = this.estacion; this.alinearColumnas(); }
    var banda = $("#pas-banda-movimiento");
    banda.classList.remove("moviendo"); void banda.offsetWidth; banda.classList.add("moviendo");
    this.estacion = Math.max(0, Math.min(this.estacion, lista.length - 1));
    var est = lista[this.estacion];
    $("#pas-pastel").style.left = (est.x * factorX()) + "px";
    $("#pas-estacion").textContent = "Estación: " + est.nombre + " (" + (this.estacion + 1) + " de " + lista.length + ")" +
      (this.totalPisos() > 1
        ? (est.piso < this.totalPisos()
          ? " · Piso " + (est.piso + 1) + " de " + this.totalPisos()
          : " · Torre de " + this.totalPisos() + " pisos")
        : "") +
      (est.id === "empaque" ? " · flecha derecha entrega" : "");
    $$("#pas-paneles .panel").forEach(function (panel) {
      panel.classList.toggle("estacion-actual", est.paneles.indexOf(panel.dataset.panel) >= 0);
    });
    $$("#pas-dispensadores .dispensador").forEach(function (d) {
      d.classList.toggle("estacion-actual", d.dataset.disp === est.disp);
    });
    $("#pas-atras").disabled = this.estacion === 0;
    $("#pas-adelante").setAttribute("aria-label",
      est.id === "empaque" ? "Entregar pastel" : "Avanzar a la siguiente estación");
  },
  moverEstacion: function (direccion, automatico) {
    if (!this.jugando || this.entregando || this.demoPaso >= 0 || this.reglas) return;
    var lista = this.estaciones(), actual = lista[this.estacion];
    if (direccion > 0 && actual.id === "empaque") {
      if (!automatico) this.entregar();
      return;
    }
    if (!automatico && this.autoRestante != null)
      this.autoRestante = DIFICULTADES[this.dificultad].autoSegundos;
    /* Manual: no se avanza sin elegir. Automático: la banda empuja
       igual y regresas con la flecha izquierda a corregir/apilar. */
    if (!automatico && direccion > 0 && this.requeridos().indexOf(actual.id) >= 0) {
      var elegido = actual.id === "betun" ? this.pastel.betun
        : actual.piso < this.totalPisos()
        ? this.pastel.pisos[actual.piso][actual.id] : this.pastel[actual.id];
      if (!elegido) { this.avisarFalta(actual.id, actual.piso); return; }
    }
    var nueva = Math.max(0, Math.min(this.estacion + direccion, lista.length - 1));
    if (nueva === this.estacion) { if (!automatico) AudioJuego.toque(); return; }
    if (automatico) this.mensaje("⏩ La banda avanzó sola al cuadro " + (nueva + 1), "mal");
    var pisoAntes = actual.piso;
    this.estacion = nueva;
    AudioJuego.cinta(); AudioJuego.toque();
    this.pintarEstacion();
    var est = lista[this.estacion];
    if (est.piso !== pisoAntes) {
      /* Cambió el piso: se repinta la torre apilada / el piso en curso */
      this.pintarPastel(); this.marcarElegidas();
      if (direccion > 0 && est.piso < this.totalPisos())
        this.mensaje("¡Piso " + est.piso + " listo y apilado! Ahora el piso " +
          (est.piso + 1) + " de " + this.totalPisos(), "bien");
      else if (direccion > 0 && est.piso >= this.totalPisos() && this.totalPisos() > 1)
        this.mensaje("¡Torre armada! Decora el piso superior", "bien");
    }
    var disp = document.querySelector('[data-disp="' + est.disp + '"]');
    if (disp) {
      disp.classList.add("activo");
      setTimeout(function () { disp.classList.remove("activo"); }, 520);
    }
  },
  elegir: function (atributo, valor) {
    if (!this.jugando || this.entregando || this.reglas) return;
    if (DIFICULTADES[this.dificultad].atributos.indexOf(atributo) < 0) return;
    var total = this.totalPisos(), piso = this.pisoActual();
    var esDePiso = atributo === "forma" || atributo === "masa" || atributo === "relleno";
    if (atributo === "forma") {
      this.pastel.pisos.forEach(function (pp) { pp.forma = valor; });
    } else if (atributo === "masa" || atributo === "relleno") {
      if (piso >= total) { this.mensaje("Las capas ya están armadas", "mal"); AudioJuego.toque(); return; }
      if (!this.pastel.pisos[piso].forma) { this.avisarFalta("forma", 0); return; }
      if (atributo === "relleno" && !this.pastel.pisos[piso].masa) {
        this.avisarFalta("masa", piso); return;
      }
      this.pastel.pisos[piso][atributo] = valor;
    } else if (atributo === "betun") {
      var faltaB = this.faltante();
      if (faltaB && faltaB.atributo !== "betun" && faltaB.atributo !== "decoracion") {
        this.avisarFalta(faltaB.atributo, faltaB.piso); return;
      }
      this.pastel.betun = valor;
      this.pastel.pisos[total - 1].betun = valor;
    } else {
      var falta = this.faltante();
      if (falta && falta.atributo !== "decoracion") {
        this.avisarFalta(falta.atributo, falta.piso); return;
      }
      /* Efecto único en Avanzado: azúcar O soplete, o ninguno */
      if (atributo === "chispas") {
        valor = this.pastel.chispas === "colores" ? "ninguna" : "colores";
        if (valor === "colores") this.pastel.vela = "no";
      }
      if (atributo === "vela") {
        valor = this.pastel.vela === "si" ? "no" : "si";
        if (valor === "si") this.pastel.chispas = "ninguna";
      }
      this.pastel[atributo] = valor;
    }
    this.marcarElegidas(); this.pintarPastel();
    var lista = this.estaciones();
    var idx = lista.findIndex(function (e) {
      return (e.id === atributo && e.piso === (atributo === "forma" ? 0 : esDePiso ? piso : total)) ||
        (e.id === "extras" && (atributo === "chispas" || atributo === "vela"));
    });
    if (idx >= 0 && idx !== this.estacion) { this.estacion = idx; this.pintarEstacion(); }
    var panel = this.paneles.filter(function (pn) {
      return pn.atributo === atributo || (pn.extras && (atributo === "chispas" || atributo === "vela"));
    })[0];
    if (panel && panel.dispensador) this.verter(panel.dispensador, atributo, valor);
    else AudioJuego.toque();
  },
  verter: function (dispId, atributo, valor) {
    AudioJuego.dispensador();
    var disp = document.querySelector('[data-disp="' + dispId + '"]');
    var est = this.estaciones()[this.estacion];
    var x = est ? est.x : 640;
    /* v21 efectos por cuadro: pistón de masa, partículas de azúcar,
       llama de soplete, sobre el pastel en su cuadro. */
    var efecto = $("#pas-efecto");
    if (efecto) {
      var tipo = atributo === "masa" ? "piston"
        : atributo === "chispas" && valor === "colores" ? "azucar"
        : atributo === "vela" && valor === "si" ? "soplete" : "";
      efecto.className = tipo ? "efecto-" + tipo : "";
      efecto.style.left = (x * factorX()) + "px";
      efecto.innerHTML = tipo === "piston" ? '<div class="piston-vastago"></div><div class="piston-cabeza"></div>'
        : tipo === "azucar" ? "✦ ✧ ✦<br>✧ ✦ ✧" : tipo === "soplete" ? "🔥" : "";
      if (tipo) setTimeout(function () { efecto.className = ""; efecto.innerHTML = ""; }, 900);
    }
    var chorro = $("#pas-chorro");
    var color = atributo === "masa" ? buscar(MASAS, valor).color
      : atributo === "relleno" ? buscar(RELLENOS, valor).color
      : atributo === "betun" ? buscar(BETUNES, valor).chorro
      : atributo === "chispas" ? "#ff8ac2" : "#b388ff";
    chorro.style.left = (x * factorX()) + "px"; chorro.style.background = color;
    chorro.style.height = "0px"; chorro.classList.add("fluyendo");
    disp.classList.add("activo");
    requestAnimationFrame(function () { chorro.style.height = "46px"; });
    setTimeout(function () {
      chorro.classList.remove("fluyendo"); chorro.style.height = "0px";
      disp.classList.remove("activo");
    }, 520);
  },
  /* Salida literal: el pastel viaja al final de la banda; si coincide
     se empaca en caja con lazo y se envía; si no, va a la basura y
     cuenta como error. Sin personaje chef ni estrella. */
  salidaX: 1028,
  entregar: function () {
    if (!this.jugando || this.entregando) return;
    var falta = this.faltante();
    if (falta) {
      var lista0 = this.estaciones();
      var idx0 = lista0.findIndex(function (e) {
        return e.id === falta.atributo && e.piso === falta.piso; });
      if (idx0 >= 0) { this.estacion = idx0; this.pintarEstacion(); this.pintarPastel(); this.marcarElegidas(); }
      this.avisarFalta(falta.atributo, falta.piso);
      return;
    }
    var self = this, pastelEl = $("#pas-pastel"), sec = this._secuencia;
    this.entregando = true;
    this.mensaje("🚚 Al final de la banda…", "");
    AudioJuego.cinta();
    var banda = $("#pas-banda-movimiento");
    banda.classList.remove("moviendo"); void banda.offsetWidth; banda.classList.add("moviendo");
    pastelEl.style.left = (this.salidaX * factorX()) + "px";
    pastelEl.style.bottom = "36px";
    setTimeout(function () {
      if (sec === self._secuencia) self.decidirSalida();
    }, 1100);
  },
  decidirSalida: function () {
    var resultado = compararPedido(this.pedido, this.pastel, this.dificultad);
    var self = this, pastelEl = $("#pas-pastel"), sec = this._secuencia;
    if (resultado.correcto) {
      registrarResultado(this.partida, true);
      pastelEl.classList.add("aprobado");
      var caja = $("#pas-caja");
      caja.style.left = (this.salidaX * factorX()) + "px";
      caja.classList.remove("oculto");
      pastelEl.style.opacity = "0";
      this.pintarPartida();
      var desglose = desglosePuntos(this.dificultad, 0, this.racha, this.totalPisos());
      this.puntos += desglose.total; this.racha++;
      guardarRecord("pasteleria", this.puntos);
      $("#pas-puntos").textContent = this.puntos;
      $("#pas-racha").textContent = this.racha;
      $("#pas-puntos-pantalla").textContent = this.puntos;
      $("#pas-racha-pantalla").textContent = this.racha;
      AudioJuego.campana();
      this.mensaje("🎉 ¡Pastel correcto! Se empacó en su caja y se envió. +" +
        desglose.total + " ⭐ (" + this.partida.aciertos + "/" + this.partida.meta + ")", "bien");
      var cel = $("#pas-celebracion");
      cel.textContent = "✨ 🎉 ✨"; cel.classList.remove("visible"); void cel.offsetWidth; cel.classList.add("visible");
      setTimeout(function () {
        if (sec !== self._secuencia) return;
        self.entregando = false;
        if (self.partida.terminada) self.finDelJuego(); else self.nuevoPedido();
      }, 1700);
    } else {
      registrarResultado(this.partida, false);
      this.pintarPartida();
      pastelEl.classList.add("rechazado");
      this.racha = 0; $("#pas-racha").textContent = "0"; $("#pas-racha-pantalla").textContent = "0";
      AudioJuego.error();
      $$("#pas-paneles .panel").forEach(function (panel) {
        var atributos = panel.dataset.panel === "extras" ? ["chispas", "vela"] : [panel.dataset.panel];
        var esMal = atributos.some(function (at) {
          return resultado.mal.some(function (m) { return m === at || m.slice(-(at.length + 1)) === "-" + at; });
        });
        var activo = atributos.some(function (at) {
          return DIFICULTADES[self.dificultad].atributos.indexOf(at) >= 0; });
        panel.classList.toggle("mal", esMal);
        panel.classList.toggle("bien", !esMal && activo);
      });
      var lista = resultado.mal.map(function (m) {
        var corte = m.indexOf("-");
        if (corte > 0 && m.slice(0, 4) === "piso")
          return NOMBRES_ATRIBUTO[m.slice(corte + 1)] + " de la capa " + m.slice(4, corte);
        return NOMBRES_ATRIBUTO[m];
      }).join(", ");
      this.mensaje("💔 Pastel incorrecto: revisa " + lista + ". Va a la basura (" +
        this.partida.errores + "/3 errores).", "mal");
      pastelEl.style.transition = "transform .8s ease-in, opacity .8s";
      pastelEl.style.transform = "translate(90px, 150px) scale(.3) rotate(28deg)";
      pastelEl.style.opacity = "0";
      setTimeout(function () {
        if (sec !== self._secuencia) return;
        AudioJuego.basura();
        self.entregando = false;
        if (self.partida.terminada) self.finDelJuego(); else self.nuevoPedido();
      }, 1500);
    }
  }
};

/* ================= MEMORAMA ================= */
var Memorama = {
  nivel: 1, cartas: [], abiertas: [], puntos: 0, parejas: 0, segundos: 0,
  timer: null, bloqueado: false,
  totalParejas: function () { return NIVELES_MEMORAMA[this.nivel - 1].parejas; },
  construir: function () {
    var self = this;
    $("#mem-reiniciar").addEventListener("click", function () { AudioJuego.toque(); self.empezarNivel(self.nivel); });
    $("#mem-siguiente").addEventListener("click", function () {
      AudioJuego.toque();
      self.empezarNivel(self.nivel >= NIVELES_MEMORAMA.length ? 1 : self.nivel + 1);
    });
  },
  empezar: function () { this.puntos = 0; this.empezarNivel(1); },
  empezarNivel: function (nivel) {
    this.nivel = nivel; this.cartas = crearMazo(nivel); this.abiertas = [];
    this.parejas = 0; this.bloqueado = false;
    this.segundos = NIVELES_MEMORAMA[nivel - 1].segundos;
    $("#mem-velo").classList.add("oculto");
    this.pintar();
    this.mensaje("Nivel " + nivel + ": encuentra las " + this.totalParejas() +
      " parejas. En el tablero hay 3 cartas comodín escondidas: 👁️ vistazo, ⏰ reloj y 🃏 bufón.");
    if (this.timer) clearInterval(this.timer);
    var self = this;
    this.timer = setInterval(function () {
      if (pantallaActual !== "memorama") return;
      self.segundos--; self.pintarMarcador();
      if (self.segundos <= 0) self.sinTiempo();
    }, 1000);
  },
  pintar: function () {
    var cfg = NIVELES_MEMORAMA[this.nivel - 1];
    var tablero = $("#mem-tablero");
    var ancho = Math.floor((tablero.clientWidth || 880) / cfg.columnas) - 14;
    var alto = Math.floor(610 / cfg.filas) - 14;
    var lado = Math.min(ancho, alto);
    tablero.style.gridTemplateColumns = "repeat(" + cfg.columnas + ", " + lado + "px)";
    tablero.style.gridAutoRows = lado + "px";
    var self = this;
    tablero.innerHTML = this.cartas.map(function (carta, i) {
      var esComodin = carta.tipo === "comodin";
      var dato = esComodin ? buscar(COMODINES_MEMORAMA, carta.comodin) : null;
      var frente = esComodin
        ? '<span class="carta-simbolo">' + carta.simbolo + '</span>' +
          '<span class="carta-comodin-nombre">' + dato.nombre + "</span>" +
          '<span class="carta-comodin-efecto">' + dato.efecto + "</span>"
        : '<span class="carta-simbolo">' + carta.simbolo + "</span>";
      return '<button class="carta' + (carta.volteada || carta.emparejada ? " volteada" : "") +
        (carta.emparejada ? " emparejada" : "") + (esComodin ? " carta-comodin" : "") +
        (carta.usada ? " usada" : "") + '" data-carta="' + i + '" aria-label="Carta ' + (i + 1) + '">' +
        '<span class="carta-interior" style="display:block">' +
        '<span class="carta-cara carta-dorso"></span>' +
        '<span class="carta-cara carta-frente">' + frente + "</span>" +
        "</span></button>";
    }).join("");
    $$("#mem-tablero .carta").forEach(function (btn) {
      btn.addEventListener("click", function () { self.tocarCarta(parseInt(btn.dataset.carta, 10)); });
    });
    this.pintarMarcador();
  },
  pintarMarcador: function () {
    $("#mem-nivel").textContent = this.nivel;
    $("#mem-puntos").textContent = this.puntos;
    $("#mem-parejas").textContent = this.parejas + "/" + this.totalParejas();
    $("#mem-tiempo").textContent = Math.max(0, this.segundos);
  },
  mensaje: function (texto) { $("#mem-mensaje").textContent = texto; },
  tocarCarta: function (i) {
    var carta = this.cartas[i];
    if (this.bloqueado || carta.volteada || carta.emparejada || carta.usada || this.segundos <= 0) return;
    /* Carta comodín del tablero (como el original): se voltea, hace su
       efecto y queda usada; no cuenta como carta de pareja ni tapa la
       que ya estuviera abierta (salvo el bufón, que mezcla todo). */
    if (carta.tipo === "comodin") {
      carta.volteada = true; carta.usada = true;
      AudioJuego.volteo(); this.pintar();
      if (carta.comodin === "vistazo") this.usarVistazo();
      else if (carta.comodin === "reloj") this.usarReloj();
      else this.usarBufon();
      return;
    }
    carta.volteada = true; this.abiertas.push(i);
    AudioJuego.volteo(); this.pintar();
    if (this.abiertas.length < 2) return;
    var a = this.cartas[this.abiertas[0]], b = this.cartas[this.abiertas[1]];
    var self = this;
    if (a.simbolo === b.simbolo) {
      a.emparejada = b.emparejada = true; this.abiertas = []; this.parejas++;
      this.puntos += 50; guardarRecord("memorama", this.puntos);
      AudioJuego.pareja(); this.pintar();
      this.mensaje("¡Pareja encontrada! +50 ⭐");
      if (this.parejas === this.totalParejas()) this.ganarNivel();
    } else {
      this.bloqueado = true;
      this.mensaje("No es pareja… ¡recuerda dónde estaban!");
      setTimeout(function () {
        a.volteada = b.volteada = false; self.abiertas = []; self.bloqueado = false;
        self.pintar();
      }, 850);
    }
  },
  ganarNivel: function () {
    var bono = Math.max(0, this.segundos) * 3;
    this.puntos += bono; guardarRecord("memorama", this.puntos);
    if (this.timer) clearInterval(this.timer);
    AudioJuego.fanfarria();
    var ultimo = this.nivel >= NIVELES_MEMORAMA.length;
    $("#mem-velo-titulo").textContent = ultimo ? "🏆 ¡Completaste todos los niveles!" : "🎉 ¡Nivel " + this.nivel + " completado!";
    $("#mem-velo-texto").textContent = "Bono por tiempo: +" + bono + " ⭐ · Puntos totales: " + this.puntos;
    $("#mem-siguiente").querySelector("strong").textContent = ultimo ? "Jugar otra vez desde el nivel 1" : "Siguiente nivel ➜";
    $("#mem-velo").classList.remove("oculto");
    this.pintarMarcador();
  },
  sinTiempo: function () {
    if (this.timer) clearInterval(this.timer);
    AudioJuego.error();
    $("#mem-velo-titulo").textContent = "⏰ ¡Se acabó el tiempo!";
    $("#mem-velo-texto").textContent = "Encontraste " + this.parejas + " de " + this.totalParejas() +
      " parejas. Puntos: " + this.puntos + ". ¡Inténtalo otra vez!";
    $("#mem-siguiente").querySelector("strong").textContent = "Reintentar el nivel " + this.nivel;
    this.nivel = this.nivel - 1; /* «siguiente» reintenta este nivel */
    $("#mem-velo").classList.remove("oculto");
  },
  usarVistazo: function () {
    this.bloqueado = true;
    AudioJuego.volteo();
    this.cartas.forEach(function (c) { if (!c.emparejada) c.volteada = true; });
    this.pintar(); this.mensaje("👁️ ¡Carta ojo! Memoriza rápido: todas se voltean 2 segundos.");
    var self = this;
    setTimeout(function () {
      self.cartas.forEach(function (c, i) {
        if (!c.emparejada && !c.usada && self.abiertas.indexOf(i) < 0) c.volteada = false;
      });
      self.bloqueado = false; self.pintar();
    }, 2000);
  },
  usarReloj: function () {
    this.segundos += 20;
    AudioJuego.campana(); this.pintarMarcador();
    this.mensaje("⏰ ¡Carta reloj! 20 segundos extra.");
  },
  usarBufon: function () {
    /* Solo se mezclan los símbolos de las parejas que faltan; las
       cartas comodín (usadas o no) se quedan en su sitio. */
    var libres = this.cartas.filter(function (c) { return c.tipo === "pareja" && !c.emparejada; });
    var simbolos = barajar(libres.map(function (c) { return c.simbolo; }));
    libres.forEach(function (c, i) { c.simbolo = simbolos[i]; c.volteada = false; });
    this.abiertas = [];
    AudioJuego.volteo(); this.pintar();
    this.mensaje("🃏 ¡Carta bufón! Mezcló las cartas que faltan.");
  }
};

/* ================= ADIVINA EL PERSONAJE ================= */
var Personaje = {
  secreto: null, intento: null, intentosRestantes: 6, puntos: 0, terminado: false,
  construir: function () {
    var self = this;
    var cont = $("#per-opciones");
    var titulos = { ojos: "Ojos", nariz: "Nariz", boca: "Boca", sombrero: "Sombrero" };
    cont.innerHTML = Object.keys(RASGOS).map(function (rasgo) {
      var botones = RASGOS[rasgo].map(function (op) {
        return '<button class="rasgo-btn" data-rasgo="' + rasgo + '" data-valor="' + op.id + '">' + op.nombre + "</button>";
      }).join("");
      return '<div class="rasgo-fila"><h3>' + titulos[rasgo] + '</h3><div class="rasgo-opciones">' + botones + "</div></div>";
    }).join("");
    $$("#per-opciones .rasgo-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (self.terminado) return;
        self.intento[btn.dataset.rasgo] = btn.dataset.valor;
        AudioJuego.toque(); self.pintar();
      });
    });
    $("#per-adivinar").addEventListener("click", function () { self.adivinar(); });
    $("#per-nuevo").addEventListener("click", function () { AudioJuego.toque(); self.nuevo(); });
  },
  empezar: function () { this.puntos = 0; this.nuevo(); },
  nuevo: function () {
    this.secreto = crearPersonaje();
    this.intento = { ojos: "alegres", nariz: "redonda", boca: "sonrisa", sombrero: "gorra" };
    this.intentosRestantes = 6; this.terminado = false;
    $("#per-cortina").classList.remove("abierta");
    $("#per-historial").innerHTML = "";
    $("#per-mensaje").textContent = "Elige ojos, nariz, boca y sombrero. Cada intento dice cuántos rasgos coinciden, no cuáles.";
    $("#per-adivinar").textContent = "¡Ese es! ➜";
    this.pintar();
  },
  pintar: function () {
    $("#per-vista").innerHTML = personajeSVG(this.intento) +
      '<div id="per-vista-texto">Así se ve tu personaje.<br>¿Coincide con el de la cortina?</div>';
    $("#per-oculto").innerHTML = personajeSVG(this.secreto);
    $("#per-puntos").textContent = this.puntos;
    $("#per-intentos").textContent = this.intentosRestantes;
    var self = this;
    $$("#per-opciones .rasgo-btn").forEach(function (btn) {
      btn.classList.toggle("elegida", self.intento[btn.dataset.rasgo] === btn.dataset.valor);
    });
  },
  adivinar: function () {
    if (this.terminado) { this.nuevo(); return; }
    /* Pista del original (Purble Shop): solo CUÁNTOS rasgos coinciden,
       nunca cuáles. El historial guarda cada intento con su número. */
    var aciertos = coincidenciasPersonaje(this.secreto, this.intento);
    this.intentosRestantes--;
    var numeroIntento = 6 - this.intentosRestantes;
    var fila = document.createElement("div");
    fila.className = "intento";
    var puntos = "";
    for (var i = 0; i < 4; i++) puntos += i < aciertos ? "🟢" : "⚪";
    fila.innerHTML = '<span class="intento-cara">' + personajeSVG(this.intento) + "</span>" +
      "<span>Intento " + numeroIntento + ": " +
      (aciertos === 4 ? "¡es ese personaje!" : aciertos + " de 4 coinciden") + "</span>" +
      '<span class="intento-puntos">' + puntos + "</span>";
    var historial = $("#per-historial");
    historial.insertBefore(fila, historial.firstChild);
    while (historial.children.length > 6) historial.removeChild(historial.lastChild);
    if (aciertos === 4) {
      var ganados = 100 + this.intentosRestantes * 40;
      this.puntos += ganados; guardarRecord("personaje", this.puntos);
      this.terminado = true;
      $("#per-cortina").classList.add("abierta");
      $("#per-mensaje").textContent = "🎉 ¡Lo adivinaste! +" + ganados + " ⭐";
      $("#per-adivinar").textContent = "Otro personaje ➜";
      AudioJuego.fanfarria();
    } else if (this.intentosRestantes <= 0) {
      this.terminado = true;
      $("#per-cortina").classList.add("abierta");
      $("#per-mensaje").textContent = "Era este personaje. ¡La próxima lo logras!";
      $("#per-adivinar").textContent = "Otro personaje ➜";
      AudioJuego.error();
    } else {
      $("#per-mensaje").textContent = "Coinciden " + aciertos + " de 4 rasgos… " +
        "pero no te digo cuáles. Te quedan " + this.intentosRestantes +
        (this.intentosRestantes === 1 ? " intento." : " intentos.");
      AudioJuego.toque();
    }
    this.pintar();
  }
};

/* ================= Arranque ================= */
function iniciarJuego() {
  $("#logo-menu").src = window.LOGO_FER_Y_ELI || "";
  $("#selector-icono").src = window.LOGO_FER_Y_ELI || "";
  $("#pas-eli-foto").src = window.ELI_RETRATO || "";
  if (window.ESCENA_PASTELERIA) $("#pantalla-pasteleria").style.backgroundImage = "url(" + window.ESCENA_PASTELERIA + ")";
  $("#pas-fer-foto").src = window.FER_RETRATO || "";
  if (window.LOGO_FER_Y_ELI) $("#pas-reglas-arte").src = window.LOGO_FER_Y_ELI;
  if (cargarGuardado().silenciado && !AudioJuego.estaSilenciado()) AudioJuego.alternarSilencio();
  Pasteleria.construir(); Memorama.construir(); Personaje.construir();
  pintarRecords(); ajustarEscala(); pintarSonido();
  requestAnimationFrame(ajustarEscala);
  window.addEventListener("load", ajustarEscala);
  window.addEventListener("resize", ajustarEscala);
  window.addEventListener("orientationchange", ajustarEscala);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", ajustarEscala);
  document.addEventListener("pointerdown", function () { AudioJuego.iniciar(); }, { once: false });
  $$("[data-ir]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AudioJuego.iniciar(); AudioJuego.toque();
      var destino = btn.dataset.ir;
      mostrarPantalla(destino);
      if (destino === "pasteleria") { Pasteleria.modo = "feryeli"; $("#pantalla-pasteleria").classList.remove("modo-clasica"); $("#pas-velo").classList.remove("oculto"); $("#pas-fin").classList.add("oculto"); }
      if (destino === "memorama") Memorama.empezar();
      if (destino === "personaje") Personaje.empezar();
    });
  });
  $$("[data-volver]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AudioJuego.toque();
      if (pantallaActual === "pasteleria" && Pasteleria.modo === "clasica")
        mostrarPantalla("selector", false);
      else mostrarPantalla("menu", false);
    });
  });
  /* v22 selector: Juego 1 Fer y Eli / Juego 2 Pastelería clásica */
  $("#selector-juego1").addEventListener("click", function () {
    AudioJuego.iniciar(); AudioJuego.toque();
    Pasteleria.modo = "feryeli";
    $("#pantalla-pasteleria").classList.remove("modo-clasica");
    mostrarPantalla("menu", false);
  });
  /* v23 Juego 2: pantalla nativa WebView (rama agregar-purble-place).
     En Android el plugin Capacitor Juego2 abre Juego2Activity; en navegador
     solo aviso en español, sin iframe. */
  function pluginJuego2() {
    var cap = window.Capacitor;
    if (cap && cap.Plugins && cap.Plugins.Juego2) return cap.Plugins.Juego2;
    if (window.Juego2Nativo && typeof window.Juego2Nativo.abrir === "function")
      return window.Juego2Nativo;
    return null;
  }
  // Precarga en segundo plano al ver el selector (solo app Android).
  setTimeout(function () {
    var plugin = pluginJuego2();
    if (plugin && typeof plugin.precargar === "function") {
      try { plugin.precargar(); } catch (e) { /* sin precarga, carga al tocar */ }
    }
  }, 600);
  $("#selector-juego2").addEventListener("click", function () {
    AudioJuego.iniciar(); AudioJuego.toque();
    var plugin = pluginJuego2();
    if (plugin) {
      plugin.abrir();
    } else {
      $("#juego2-aviso").classList.remove("oculto");
      $("#juego2-aviso-cerrar").focus();
    }
  });
  $("#juego2-aviso-cerrar").addEventListener("click", function () {
    AudioJuego.toque(); $("#juego2-aviso").classList.add("oculto");
    $("#selector-juego2").focus();
  });
  $$("[data-selector]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AudioJuego.toque(); mostrarPantalla("selector", false);
    });
  });
  $$(".btn-sonido").forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation(); AudioJuego.iniciar(); AudioJuego.alternarSilencio(); pintarSonido();
    });
  });
  window.addEventListener("popstate", function () { mostrarPantalla("selector", false); });
  /* Cómo jugar: modal con foco al abrir y regreso al cerrar (game-ui-ux) */
  var btnAyuda = $("#btn-como-jugar");
  btnAyuda.addEventListener("click", function () {
    AudioJuego.iniciar(); AudioJuego.toque();
    $("#menu-ayuda").classList.remove("oculto");
    $("#btn-cerrar-ayuda").focus();
  });
  $("#btn-cerrar-ayuda").addEventListener("click", function () {
    AudioJuego.toque(); $("#menu-ayuda").classList.add("oculto"); btnAyuda.focus();
  });
  /* Acciones con nombre también por teclado (input-systems): sin repetición */
  document.addEventListener("keydown", function (ev) {
    if (ev.repeat) return;
    if (ev.key === "Escape") {
      if (!$("#menu-ayuda").classList.contains("oculto")) {
        $("#menu-ayuda").classList.add("oculto"); btnAyuda.focus();
      } else if (pantallaActual !== "selector") mostrarPantalla("selector", false);
    }
    if (ev.key === "Enter" && pantallaActual === "pasteleria" &&
        document.activeElement === document.body) Pasteleria.moverEstacion(1);
    if ((ev.key === "ArrowRight" || ev.key === "ArrowLeft") && pantallaActual === "pasteleria" &&
        document.activeElement === document.body)
      Pasteleria.moverEstacion(ev.key === "ArrowRight" ? 1 : -1);
  });
  /* Rendimiento: pausar animaciones decorativas con la pestaña oculta */
  document.addEventListener("visibilitychange", function () {
    document.body.classList.toggle("oculta", document.hidden);
  });
  /* Enlaces directos para pruebas: #pasteleria, #memorama, #personaje */
  var hash = (location.hash || "").replace("#", "");
  if (hash === "clasica") {
    Pasteleria.modo = "clasica";
    $("#pantalla-pasteleria").classList.add("modo-clasica");
    mostrarPantalla("pasteleria", false); Pasteleria.empezar("principiante");
  } else if (hash === "pasteleria" || hash === "memorama" || hash === "personaje" || hash === "menu") {
    mostrarPantalla(hash, false);
    if (hash === "pasteleria") Pasteleria.empezar("intermedio");
    if (hash === "memorama") Memorama.empezar();
    if (hash === "personaje") Personaje.empezar();
  }
}
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarJuego);
  else iniciarJuego();
}
