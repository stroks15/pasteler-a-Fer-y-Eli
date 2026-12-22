"use strict";
/* Fábrica de Pasteles Fer y Eli — recreación original inspirada en los
   clásicos de pastelería, memorama y adivinanza de personaje.
   Todo el arte es SVG/CSS generado por código; sin assets de terceros. */

/* ================= Datos y lógica pura (probable en Node) ================= */
var FORMAS = [
  { id: "corazon", nombre: "Corazón" },
  { id: "circulo", nombre: "Círculo" },
  { id: "cuadrado", nombre: "Cuadrado" }
];
var MASAS = [
  { id: "chocolate", nombre: "Chocolate", color: "#6b3a22", oscuro: "#4a2513" },
  { id: "vainilla", nombre: "Vainilla", color: "#f3d38a", oscuro: "#d9ae55" },
  { id: "fresa", nombre: "Fresa", color: "#f7a8b8", oscuro: "#e07d94" }
];
var BETUNES = [
  { id: "chocolate", nombre: "Chocolate", color: "#5a2d18", chorro: "#6b3a22" },
  { id: "fresa", nombre: "Fresa", color: "#ff7fb0", chorro: "#ff8ac2" },
  { id: "crema", nombre: "Crema", color: "#fff3d6", chorro: "#ffe9b8" },
  { id: "menta", nombre: "Menta", color: "#7fe3b1", chorro: "#8ff0c0" }
];
var CHISPAS = [
  { id: "ninguna", nombre: "Sin chispas" },
  { id: "colores", nombre: "De colores" },
  { id: "chocolate", nombre: "De chocolate" },
  { id: "perlas", nombre: "Perlas" }
];
var DECORACIONES = [
  { id: "ninguna", nombre: "Ninguna" },
  { id: "vela", nombre: "Vela" },
  { id: "corazon", nombre: "Corazón" },
  { id: "trebol", nombre: "Trébol" },
  { id: "carita", nombre: "Carita" }
];
var DIFICULTADES = {
  principiante: { nombre: "Principiante", segundos: 90, atributos: ["forma", "masa", "betun"], base: 100 },
  intermedio: { nombre: "Intermedio", segundos: 75, atributos: ["forma", "masa", "betun", "chispas"], base: 150 },
  avanzado: { nombre: "Avanzado", segundos: 60, atributos: ["forma", "masa", "betun", "chispas", "decoracion"], base: 220 }
};
var CATALOGOS = { forma: FORMAS, masa: MASAS, betun: BETUNES, chispas: CHISPAS, decoracion: DECORACIONES };
var NOMBRES_ATRIBUTO = { forma: "la forma", masa: "la masa", betun: "el betún", chispas: "las chispas", decoracion: "la decoración" };

function elegirAzar(lista, azar) { return lista[Math.floor((azar || Math.random)() * lista.length)]; }

function crearPedido(dificultad, azar) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  var pedido = { forma: "circulo", masa: "vainilla", betun: "crema", chispas: "ninguna", decoracion: "ninguna" };
  cfg.atributos.forEach(function (a) { pedido[a] = elegirAzar(CATALOGOS[a], azar).id; });
  return pedido;
}
function compararPedido(pedido, pastel, dificultad) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  var mal = cfg.atributos.filter(function (a) { return pedido[a] !== pastel[a]; });
  return { correcto: mal.length === 0, mal: mal };
}
function puntosPedido(dificultad, segundosRestantes, racha) {
  var cfg = DIFICULTADES[dificultad] || DIFICULTADES.principiante;
  return cfg.base + Math.max(0, Math.round(segundosRestantes)) * 2 + Math.min(racha, 5) * 20;
}
function barajar(lista, azar) {
  var copia = lista.slice(), rnd = azar || Math.random;
  for (var i = copia.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1)), t = copia[i]; copia[i] = copia[j]; copia[j] = t;
  }
  return copia;
}
var SIMBOLOS_MEMORAMA = ["🎂", "🍒", "🍓", "🍋", "🍇", "❤️", "⭐", "☘️", "😊", "🕯️", "🌸", "🦋", "☀️", "🌙", "🔔"];
var NIVELES_MEMORAMA = [
  { columnas: 4, filas: 3, segundos: 90 },
  { columnas: 5, filas: 4, segundos: 120 },
  { columnas: 6, filas: 4, segundos: 150 },
  { columnas: 6, filas: 5, segundos: 180 }
];
function crearMazo(nivel, azar) {
  var cfg = NIVELES_MEMORAMA[Math.min(nivel, NIVELES_MEMORAMA.length) - 1];
  var parejas = (cfg.columnas * cfg.filas) / 2;
  var simbolos = barajar(SIMBOLOS_MEMORAMA, azar).slice(0, parejas);
  return barajar(simbolos.concat(simbolos), azar).map(function (s, i) {
    return { id: i, simbolo: s, volteada: false, emparejada: false };
  });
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
    puntosPedido: puntosPedido, barajar: barajar, crearMazo: crearMazo,
    crearPersonaje: crearPersonaje, coincidenciasPersonaje: coincidenciasPersonaje,
    DIFICULTADES: DIFICULTADES, NIVELES_MEMORAMA: NIVELES_MEMORAMA };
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
  return puntos.map(function (p, i) {
    var x = cx + p[0] * r, y = cy + p[1] * r, c = colores[i % colores.length];
    if (tipo === "perlas") return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + c + '" stroke="rgba(0,0,0,.18)"/>';
    return '<rect x="' + (x - 8) + '" y="' + (y - 3) + '" width="16" height="6" rx="3" fill="' + c +
      '" transform="rotate(' + ((i * 47) % 160 - 80) + " " + x + " " + y + ')"/>';
  }).join("");
}
function decoracionSVG(tipo, cx, cy) {
  if (tipo === "vela") return '<g><rect x="' + (cx - 9) + '" y="' + (cy - 52) + '" width="18" height="54" rx="5" fill="#ff8ac2" stroke="#d81b72" stroke-width="2"/>' +
    '<path d="M ' + (cx - 9) + " " + (cy - 38) + " l 18 -10 M " + (cx - 9) + " " + (cy - 22) + " l 18 -10" + '" stroke="#fff" stroke-width="5"/>' +
    '<ellipse cx="' + cx + '" cy="' + (cy - 66) + '" rx="9" ry="15" fill="#ffb020"/><ellipse cx="' + cx + '" cy="' + (cy - 62) + '" rx="4.5" ry="8" fill="#fff3b0"/></g>';
  if (tipo === "corazon") return '<path d="' + rutaForma("corazon", cx, cy - 26, 30) + '" fill="#e81b4d" stroke="#a30f36" stroke-width="3"/>' +
    '<ellipse cx="' + (cx - 13) + '" cy="' + (cy - 42) + '" rx="9" ry="6" fill="rgba(255,255,255,.75)" transform="rotate(-25 ' + (cx - 13) + " " + (cy - 42) + ')"/>';
  if (tipo === "trebol") return '<g fill="#2fae4e" stroke="#1d7a35" stroke-width="2.5">' +
    '<circle cx="' + cx + '" cy="' + (cy - 44) + '" r="17"/><circle cx="' + (cx - 19) + '" cy="' + (cy - 24) + '" r="17"/>' +
    '<circle cx="' + (cx + 19) + '" cy="' + (cy - 24) + '" r="17"/></g>' +
    '<path d="M ' + cx + " " + (cy - 18) + " q 4 16 -6 26" + '" stroke="#1d7a35" stroke-width="6" fill="none" stroke-linecap="round"/>';
  if (tipo === "carita") return '<g><circle cx="' + cx + '" cy="' + (cy - 28) + '" r="27" fill="#ffd94d" stroke="#d9a400" stroke-width="3"/>' +
    '<circle cx="' + (cx - 10) + '" cy="' + (cy - 36) + '" r="3.6" fill="#4a3200"/><circle cx="' + (cx + 10) + '" cy="' + (cy - 36) + '" r="3.6" fill="#4a3200"/>' +
    '<path d="M ' + (cx - 13) + " " + (cy - 22) + " q 13 13 26 0" + '" stroke="#4a3200" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  return "";
}
var contadorSVG = 0;
function pastelSVG(pastel) {
  var masa = buscar(MASAS, pastel.masa), betun = buscar(BETUNES, pastel.betun);
  var cx = 150, cy = 108, r = 92, uid = "p" + (++contadorSVG);
  var forma = rutaForma(pastel.forma, cx, cy, r);
  return '<svg viewBox="0 0 300 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pastel">' +
    '<defs><linearGradient id="' + uid + 'm" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + masa.color + '"/><stop offset="1" stop-color="' + masa.oscuro + '"/></linearGradient>' +
    '<linearGradient id="' + uid + 'b" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + betun.color + '"/><stop offset="1" stop-color="' + betun.color + '" stop-opacity=".82"/></linearGradient>' +
    '<clipPath id="' + uid + 'c"><path d="' + forma + '"/></clipPath></defs>' +
    '<ellipse cx="150" cy="198" rx="118" ry="13" fill="#ffffff" stroke="#c9ced8" stroke-width="3"/>' +
    '<path d="' + rutaForma(pastel.forma, cx, cy + 16, r) + '" fill="' + masa.oscuro + '"/>' +
    '<path d="' + forma + '" fill="url(#' + uid + 'm)"/>' +
    '<g clip-path="url(#' + uid + 'c)">' +
    '<path d="M 30 ' + (cy - r * 0.55) + ' q 22 30 44 4 q 20 34 42 6 q 20 32 42 5 q 20 32 42 5 q 20 30 42 4 q 16 22 28 6 L 270 0 L 30 0 Z" fill="url(#' + uid + 'b)"/>' +
    chispasSVG(pastel.chispas, cx, cy - 18, r) +
    '<ellipse cx="105" cy="52" rx="52" ry="20" fill="rgba(255,255,255,.38)" transform="rotate(-16 105 52)"/></g>' +
    '<path d="' + forma + '" fill="none" stroke="rgba(70,35,10,.35)" stroke-width="3"/>' +
    decoracionSVG(pastel.decoracion, cx, cy - r * 0.52) + "</svg>";
}
function iconoOpcion(atributo, opcion) {
  if (atributo === "forma")
    return '<svg viewBox="0 0 60 48"><path d="' + rutaForma(opcion.id, 30, 24, 19) + '" fill="#b9c0cc" stroke="#6d7686" stroke-width="3"/></svg>';
  if (atributo === "masa")
    return '<svg viewBox="0 0 60 48"><path d="M8 18 h44 v16 q0 6-6 6 h-32 q-6 0-6-6 Z" fill="' + opcion.color + '" stroke="' + opcion.oscuro + '" stroke-width="3"/><path d="M8 18 q8 10 15 2 q7 10 14 2 q7 9 15-4 Z" fill="' + opcion.oscuro + '" opacity=".55"/></svg>';
  if (atributo === "betun")
    return '<svg viewBox="0 0 60 48"><path d="M8 12 q7 16 14 4 q6 15 13 4 q6 14 17-8 Z" fill="' + opcion.color + '" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/></svg>';
  if (atributo === "chispas") {
    if (opcion.id === "ninguna") return '<svg viewBox="0 0 60 48"><circle cx="30" cy="24" r="16" fill="none" stroke="#8a93a5" stroke-width="5"/><path d="M18 36 L42 12" stroke="#e04a12" stroke-width="5" stroke-linecap="round"/></svg>';
    return '<svg viewBox="0 0 60 48">' + chispasSVG(opcion.id, 30, 24, 26) + "</svg>";
  }
  if (opcion.id === "ninguna") return '<svg viewBox="0 0 60 48"><circle cx="30" cy="24" r="16" fill="none" stroke="#8a93a5" stroke-width="5"/><path d="M18 36 L42 12" stroke="#e04a12" stroke-width="5" stroke-linecap="round"/></svg>';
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

/* ================= Audio sintetizado (Web Audio API) ================= */
var AudioJuego = (function () {
  var ctx = null, maestro = null, silenciado = false, musicaTimer = null, paso = 0;
  function iniciar() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    maestro = ctx.createGain(); maestro.gain.value = silenciado ? 0 : 0.9;
    maestro.connect(ctx.destination);
    arrancarMusica();
  }
  function tono(freq, dur, tipo, vol, cuando, deslizaA) {
    if (!ctx || silenciado) return;
    var t = ctx.currentTime + (cuando || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo || "sine"; o.frequency.setValueAtTime(freq, t);
    if (deslizaA) o.frequency.exponentialRampToValueAtTime(deslizaA, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(maestro); o.start(t); o.stop(t + dur + 0.05);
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
      tono(MELODIA[paso % 16], 0.24, "triangle", 0.055);
      if (BAJO[paso % 16]) tono(BAJO[paso % 16], 0.3, "sine", 0.09);
      paso++;
    }, 265);
  }
  return {
    iniciar: iniciar,
    alternarSilencio: function () {
      silenciado = !silenciado;
      if (maestro) maestro.gain.value = silenciado ? 0 : 0.9;
      return silenciado;
    },
    estaSilenciado: function () { return silenciado; },
    toque: function () { tono(740, 0.09, "triangle", 0.14, 0, 980); },
    dispensador: function () { ruido(0.4, 0.16, 700); tono(210, 0.38, "sine", 0.1, 0, 130); },
    cinta: function () { ruido(0.8, 0.1, 420); tono(88, 0.8, "sawtooth", 0.045, 0, 74); },
    campana: function () { [1047, 1319, 1568, 2093].forEach(function (f, i) { tono(f, 0.55, "sine", 0.16, i * 0.11); }); },
    error: function () { tono(220, 0.22, "square", 0.07); tono(175, 0.32, "square", 0.07, 0.16); },
    volteo: function () { ruido(0.12, 0.12, 2400); tono(520, 0.1, "triangle", 0.08, 0, 760); },
    pareja: function () { tono(880, 0.16, "triangle", 0.15); tono(1175, 0.26, "triangle", 0.15, 0.1); },
    fanfarria: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tono(f, 0.34, "triangle", 0.16, i * 0.14); }); }
  };
})();

/* ================= Navegación, escala y récords ================= */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
var pantallaActual = "menu";
function guardarRecord(juego, puntos) {
  try {
    var clave = "feryeli-record-" + juego;
    var antes = parseInt(localStorage.getItem(clave) || "0", 10);
    if (puntos > antes) localStorage.setItem(clave, String(puntos));
    return Math.max(antes, puntos);
  } catch (e) { return puntos; }
}
function leerRecord(juego) {
  try { return parseInt(localStorage.getItem("feryeli-record-" + juego) || "0", 10); }
  catch (e) { return 0; }
}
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
  if (nombre === "menu") { detenerTemporizadores(); pintarRecords(); }
  if (empujar !== false && nombre !== "menu") {
    try { history.pushState({ pantalla: nombre }, "", "#" + nombre); } catch (e) { /* archivo local */ }
  }
}
function detenerTemporizadores() {
  if (Pasteleria.timer) { clearInterval(Pasteleria.timer); Pasteleria.timer = null; }
  if (Memorama.timer) { clearInterval(Memorama.timer); Memorama.timer = null; }
}
function ajustarEscala() {
  var escala = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  $("#escenario").style.transform = "scale(" + escala + ")";
}
function pintarSonido() {
  var icono = AudioJuego.estaSilenciado() ? "✕" : "♪";
  $$(".btn-sonido").forEach(function (b) { b.textContent = icono; });
}

/* ================= LA PASTELERÍA ================= */
var Pasteleria = {
  dificultad: "principiante", pedido: null, pastel: null, puntos: 0, racha: 0,
  segundos: 0, timer: null, jugando: false, entregando: false,
  paneles: [
    { atributo: "forma", titulo: "1 · Forma", dispensador: null },
    { atributo: "masa", titulo: "2 · Masa", dispensador: "masa" },
    { atributo: "betun", titulo: "3 · Betún", dispensador: "betun" },
    { atributo: "chispas", titulo: "4 · Chispas", dispensador: "chispas" },
    { atributo: "decoracion", titulo: "5 · Decoración", dispensador: "decor" }
  ],
  construir: function () {
    var disp = $("#pas-dispensadores");
    disp.innerHTML = [["masa", "Masa"], ["betun", "Betún"], ["chispas", "Chispas"], ["decor", "Decoración"]]
      .map(function (d) {
        return '<div class="dispensador disp-' + d[0] + '" data-disp="' + d[0] + '">' +
          '<div class="disp-nombre">' + d[1] + '</div><div class="tubo"></div><div class="tolva"></div><div class="boquilla"></div></div>';
      }).join("");
    var cont = $("#pas-paneles");
    cont.innerHTML = this.paneles.map(function (panel) {
      var rejilla = panel.atributo === "decoracion" ? " rejilla" : "";
      var botones = CATALOGOS[panel.atributo].map(function (op) {
        return '<button class="opcion" data-atributo="' + panel.atributo + '" data-valor="' + op.id + '">' +
          '<span class="op-icono">' + iconoOpcion(panel.atributo, op) + "</span><span>" + op.nombre + "</span></button>";
      }).join("");
      return '<div class="panel" data-panel="' + panel.atributo + '"><h3>' + panel.titulo + "</h3>" +
        '<div class="panel-opciones' + rejilla + '">' + botones + '</div><div class="panel-nota" hidden></div></div>';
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
    $("#pas-entregar").addEventListener("click", function () { self.entregar(); });
    $("#pas-reiniciar").addEventListener("click", function () {
      if (!self.jugando || self.entregando) return;
      AudioJuego.toque(); self.pastel = self.pastelBase(); self.pintarPastel(); self.marcarElegidas();
      self.mensaje("Pastel nuevo en la cinta", "bien");
    });
  },
  pastelBase: function () {
    return { forma: "circulo", masa: "vainilla", betun: "crema", chispas: "ninguna", decoracion: "ninguna" };
  },
  empezar: function (dificultad) {
    this.dificultad = dificultad; this.puntos = 0; this.racha = 0;
    $("#pas-velo").classList.add("oculto");
    $$("#pas-dificultades button").forEach(function (b) {
      b.classList.toggle("elegida", b.dataset.dificultad === dificultad);
    });
    this.nuevoPedido();
  },
  nuevoPedido: function () {
    this.pedido = crearPedido(this.dificultad);
    this.pastel = this.pastelBase();
    this.segundos = DIFICULTADES[this.dificultad].segundos;
    this.jugando = true; this.entregando = false;
    var pastelEl = $("#pas-pastel");
    pastelEl.style.transition = "none"; pastelEl.style.left = "430px";
    void pastelEl.offsetWidth;
    pastelEl.style.transition = ""; pastelEl.style.left = "665px";
    AudioJuego.cinta();
    this.pintarTodo();
    if (this.timer) clearInterval(this.timer);
    var self = this;
    this.timer = setInterval(function () {
      if (pantallaActual !== "pasteleria" || !self.jugando || self.entregando) return;
      self.segundos--;
      self.pintarTiempo();
      if (self.segundos <= 0) self.sinTiempo();
    }, 1000);
  },
  textoPedido: function () {
    var p = this.pedido, partes = [
      buscar(FORMAS, p.forma).nombre, "masa de " + buscar(MASAS, p.masa).nombre.toLowerCase(),
      "betún de " + buscar(BETUNES, p.betun).nombre.toLowerCase()
    ];
    if (DIFICULTADES[this.dificultad].atributos.indexOf("chispas") >= 0)
      partes.push(p.chispas === "ninguna" ? "sin chispas" : "chispas " + buscar(CHISPAS, p.chispas).nombre.toLowerCase());
    if (DIFICULTADES[this.dificultad].atributos.indexOf("decoracion") >= 0)
      partes.push(p.decoracion === "ninguna" ? "sin decoración" : "con " + buscar(DECORACIONES, p.decoracion).nombre.toLowerCase());
    return partes.join(" · ");
  },
  pintarTodo: function () {
    $("#pas-pedido-mini").innerHTML = pastelSVG(this.pedido);
    $("#pas-pedido-texto").textContent = this.textoPedido();
    $("#pas-puntos").textContent = this.puntos;
    $("#pas-racha").textContent = this.racha;
    var activos = DIFICULTADES[this.dificultad].atributos;
    $$("#pas-paneles .panel").forEach(function (panel) {
      var bloqueado = activos.indexOf(panel.dataset.panel) < 0;
      panel.classList.toggle("bloqueado", bloqueado);
      panel.classList.remove("mal", "bien");
      var nota = panel.querySelector(".panel-nota");
      nota.hidden = !bloqueado;
      nota.textContent = bloqueado ? "En niveles más altos" : "";
    });
    this.pintarPastel(); this.marcarElegidas(); this.pintarTiempo();
  },
  pintarPastel: function () { $("#pas-pastel").innerHTML = pastelSVG(this.pastel); },
  marcarElegidas: function () {
    var self = this;
    $$("#pas-paneles .opcion").forEach(function (btn) {
      btn.classList.toggle("elegida", self.pastel[btn.dataset.atributo] === btn.dataset.valor);
    });
  },
  pintarTiempo: function () {
    var total = DIFICULTADES[this.dificultad].segundos;
    var relleno = $("#pas-tiempo-relleno");
    relleno.style.width = Math.max(0, (this.segundos / total) * 100) + "%";
    relleno.classList.toggle("poco", this.segundos <= 15);
    $("#pas-tiempo-texto").textContent = "⏱ " + Math.max(0, this.segundos) + " s";
  },
  mensaje: function (texto, clase) {
    var el = $("#pas-mensaje");
    el.textContent = texto; el.className = "visible " + clase;
    clearTimeout(this._msgTimer);
    this._msgTimer = setTimeout(function () { el.className = ""; }, 2400);
  },
  elegir: function (atributo, valor) {
    if (!this.jugando || this.entregando) return;
    if (DIFICULTADES[this.dificultad].atributos.indexOf(atributo) < 0) return;
    this.pastel[atributo] = valor;
    this.marcarElegidas(); this.pintarPastel();
    var panel = this.paneles.filter(function (p) { return p.atributo === atributo; })[0];
    if (panel.dispensador) this.verter(panel.dispensador, atributo, valor);
    else AudioJuego.toque();
  },
  verter: function (dispId, atributo, valor) {
    AudioJuego.dispensador();
    var disp = document.querySelector('[data-disp="' + dispId + '"]');
    var zona = $("#pas-zona-cinta").getBoundingClientRect();
    var escala = zona.width / 1280;
    var dRect = disp.getBoundingClientRect();
    var x = (dRect.left + dRect.width / 2 - zona.left) / escala;
    var chorro = $("#pas-chorro");
    var color = atributo === "masa" ? buscar(MASAS, valor).color
      : atributo === "betun" ? buscar(BETUNES, valor).chorro
      : atributo === "chispas" ? "#ff8ac2" : "#b388ff";
    chorro.style.left = x + "px"; chorro.style.background = color;
    chorro.style.height = "0px"; chorro.classList.add("fluyendo");
    disp.classList.add("activo");
    requestAnimationFrame(function () { chorro.style.height = "118px"; });
    setTimeout(function () {
      chorro.classList.remove("fluyendo"); chorro.style.height = "0px";
      disp.classList.remove("activo");
    }, 520);
  },
  entregar: function () {
    if (!this.jugando || this.entregando) return;
    var resultado = compararPedido(this.pedido, this.pastel, this.dificultad);
    var self = this;
    if (resultado.correcto) {
      this.entregando = true;
      var ganados = puntosPedido(this.dificultad, this.segundos, this.racha);
      this.puntos += ganados; this.racha++;
      guardarRecord("pasteleria", this.puntos);
      $("#pas-puntos").textContent = this.puntos;
      $("#pas-racha").textContent = this.racha;
      AudioJuego.campana(); AudioJuego.cinta();
      this.mensaje("¡Pedido perfecto! +" + ganados + " ⭐", "bien");
      $("#pas-pastel").style.left = "1120px";
      setTimeout(function () { self.nuevoPedido(); }, 1150);
    } else {
      this.racha = 0; $("#pas-racha").textContent = "0";
      AudioJuego.error();
      var pastelEl = $("#pas-pastel");
      pastelEl.classList.remove("temblando"); void pastelEl.offsetWidth;
      pastelEl.classList.add("temblando");
      $$("#pas-paneles .panel").forEach(function (panel) {
        var esMal = resultado.mal.indexOf(panel.dataset.panel) >= 0;
        panel.classList.toggle("mal", esMal);
        panel.classList.toggle("bien", !esMal &&
          DIFICULTADES[self.dificultad].atributos.indexOf(panel.dataset.panel) >= 0);
      });
      var lista = resultado.mal.map(function (a) { return NOMBRES_ATRIBUTO[a]; }).join(", ");
      this.mensaje("Casi… revisa " + lista, "mal");
      setTimeout(function () {
        $$("#pas-paneles .panel").forEach(function (p) { p.classList.remove("mal", "bien"); });
      }, 2200);
    }
  },
  sinTiempo: function () {
    this.racha = 0; $("#pas-racha").textContent = "0";
    AudioJuego.error();
    this.mensaje("¡Se acabó el tiempo! Va el siguiente pedido", "mal");
    this.entregando = true;
    var self = this;
    $("#pas-pastel").style.left = "1120px";
    setTimeout(function () { self.nuevoPedido(); }, 1300);
  }
};

/* ================= MEMORAMA ================= */
var Memorama = {
  nivel: 1, cartas: [], abiertas: [], puntos: 0, parejas: 0, segundos: 0,
  timer: null, bloqueado: false, comodines: {},
  construir: function () {
    var self = this;
    $("#mem-vistazo").addEventListener("click", function () { self.usarVistazo(); });
    $("#mem-reloj").addEventListener("click", function () { self.usarReloj(); });
    $("#mem-bufon").addEventListener("click", function () { self.usarBufon(); });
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
    this.comodines = { vistazo: true, reloj: true, bufon: true };
    $("#mem-velo").classList.add("oculto");
    this.pintar();
    this.mensaje("Nivel " + nivel + ": encuentra las " + (this.cartas.length / 2) + " parejas.");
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
    var ancho = Math.floor(880 / cfg.columnas) - 14;
    var alto = Math.floor(610 / cfg.filas) - 14;
    var lado = Math.min(ancho, alto);
    tablero.style.gridTemplateColumns = "repeat(" + cfg.columnas + ", " + lado + "px)";
    tablero.style.gridAutoRows = lado + "px";
    var self = this;
    tablero.innerHTML = this.cartas.map(function (carta, i) {
      return '<button class="carta' + (carta.volteada || carta.emparejada ? " volteada" : "") +
        (carta.emparejada ? " emparejada" : "") + '" data-carta="' + i + '" aria-label="Carta ' + (i + 1) + '">' +
        '<span class="carta-interior" style="display:block">' +
        '<span class="carta-cara carta-dorso"></span>' +
        '<span class="carta-cara carta-frente"><span class="carta-simbolo">' + carta.simbolo + "</span></span>" +
        "</span></button>";
    }).join("");
    $$("#mem-tablero .carta").forEach(function (btn) {
      btn.addEventListener("click", function () { self.tocarCarta(parseInt(btn.dataset.carta, 10)); });
    });
    this.pintarMarcador(); this.pintarComodines();
  },
  pintarMarcador: function () {
    $("#mem-nivel").textContent = this.nivel;
    $("#mem-puntos").textContent = this.puntos;
    $("#mem-parejas").textContent = this.parejas + "/" + (this.cartas.length / 2);
    $("#mem-tiempo").textContent = Math.max(0, this.segundos);
  },
  pintarComodines: function () {
    $("#mem-vistazo").disabled = !this.comodines.vistazo;
    $("#mem-reloj").disabled = !this.comodines.reloj;
    $("#mem-bufon").disabled = !this.comodines.bufon;
  },
  mensaje: function (texto) { $("#mem-mensaje").textContent = texto; },
  tocarCarta: function (i) {
    var carta = this.cartas[i];
    if (this.bloqueado || carta.volteada || carta.emparejada || this.segundos <= 0) return;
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
      if (this.parejas === this.cartas.length / 2) this.ganarNivel();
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
    $("#mem-velo-texto").textContent = "Encontraste " + this.parejas + " de " + (this.cartas.length / 2) +
      " parejas. Puntos: " + this.puntos + ". ¡Inténtalo otra vez!";
    $("#mem-siguiente").querySelector("strong").textContent = "Reintentar el nivel " + this.nivel;
    this.nivel = this.nivel - 1; /* «siguiente» reintenta este nivel */
    $("#mem-velo").classList.remove("oculto");
  },
  usarVistazo: function () {
    if (!this.comodines.vistazo || this.bloqueado) return;
    this.comodines.vistazo = false; this.bloqueado = true;
    AudioJuego.volteo();
    this.cartas.forEach(function (c) { if (!c.emparejada) c.volteada = true; });
    this.pintar(); this.mensaje("👀 ¡Memoriza rápido!");
    var self = this;
    setTimeout(function () {
      self.cartas.forEach(function (c) {
        if (!c.emparejada && self.abiertas.indexOf(self.cartas.indexOf(c)) < 0) c.volteada = false;
      });
      self.bloqueado = false; self.pintar();
    }, 2000);
  },
  usarReloj: function () {
    if (!this.comodines.reloj) return;
    this.comodines.reloj = false; this.segundos += 20;
    AudioJuego.campana(); this.pintarMarcador(); this.pintarComodines();
    this.mensaje("⏰ ¡20 segundos extra!");
  },
  usarBufon: function () {
    if (!this.comodines.bufon || this.bloqueado) return;
    this.comodines.bufon = false;
    var libres = this.cartas.filter(function (c) { return !c.emparejada; });
    var simbolos = barajar(libres.map(function (c) { return c.simbolo; }));
    libres.forEach(function (c, i) { c.simbolo = simbolos[i]; c.volteada = false; });
    this.abiertas = [];
    AudioJuego.volteo(); this.pintar();
    this.mensaje("🃏 El bufón mezcló las cartas que faltan.");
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
    $("#per-mensaje").textContent = "Elige los rasgos y toca «¡Ese es!»";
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
    var aciertos = coincidenciasPersonaje(this.secreto, this.intento);
    this.intentosRestantes--;
    var fila = document.createElement("div");
    fila.className = "intento";
    var puntos = "";
    for (var i = 0; i < 4; i++) puntos += i < aciertos ? "🟢" : "⚪";
    fila.innerHTML = '<span class="intento-cara">' + personajeSVG(this.intento) + "</span>" +
      "<span>" + (aciertos === 4 ? "¡Es ese personaje!" : aciertos + " de 4 rasgos coinciden") + "</span>" +
      '<span class="intento-puntos">' + puntos + "</span>";
    var historial = $("#per-historial");
    historial.insertBefore(fila, historial.firstChild);
    while (historial.children.length > 3) historial.removeChild(historial.lastChild);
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
      $("#per-mensaje").textContent = aciertos === 0
        ? "Ningún rasgo coincide. ¡Cambia todo!"
        : "Van " + aciertos + " de 4. Te quedan " + this.intentosRestantes + " intentos.";
      AudioJuego.toque();
    }
    this.pintar();
  }
};

/* ================= Arranque ================= */
function iniciarJuego() {
  $("#logo-menu").src = window.LOGO_FER_Y_ELI || "";
  Pasteleria.construir(); Memorama.construir(); Personaje.construir();
  pintarRecords(); ajustarEscala(); pintarSonido();
  window.addEventListener("resize", ajustarEscala);
  document.addEventListener("pointerdown", function () { AudioJuego.iniciar(); }, { once: false });
  $$("[data-ir]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AudioJuego.iniciar(); AudioJuego.toque();
      var destino = btn.dataset.ir;
      mostrarPantalla(destino);
      if (destino === "pasteleria") $("#pas-velo").classList.remove("oculto");
      if (destino === "memorama") Memorama.empezar();
      if (destino === "personaje") Personaje.empezar();
    });
  });
  $$("[data-volver]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AudioJuego.toque();
      if (history.state && history.state.pantalla) history.back();
      else mostrarPantalla("menu", false);
    });
  });
  $$(".btn-sonido").forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation(); AudioJuego.iniciar(); AudioJuego.alternarSilencio(); pintarSonido();
    });
  });
  window.addEventListener("popstate", function () { mostrarPantalla("menu", false); });
  /* Enlaces directos para pruebas: #pasteleria, #memorama, #personaje */
  var hash = (location.hash || "").replace("#", "");
  if (hash === "pasteleria" || hash === "memorama" || hash === "personaje") {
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
