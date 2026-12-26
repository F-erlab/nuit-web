/* =========================================================
   nuit. — Tienda de relojes · Lógica de la tienda
   ========================================================= */

// ---------- Configuración ----------
const CONFIG = {
  moneda: "Gs.",
  envioGratisDesde: 500000,
  costoEnvio: 20000,
  costoExpress: 30000,
  cuotas: 12,
  descuentoTransferencia: 0.05,
  whatsapp: "595993491203", // ej: "59170000000" (código de país + número, sin +)
  // Pegá acá los enlaces de tus redes: aparecen en el pie solo si están completos.
  redes: { Instagram: "", TikTok: "", Facebook: "" },
};

// Cupones: se guarda la huella de cada código, no el código, para que no se lea en el código de la página.
// Para crear uno: abrí la web, abrí la consola del navegador (F12) y escribí  await huella("MICODIGO")
// vence: último día en que vale, por ejemplo "2027-01-31". Con null no vence.
// Es una traba, no una garantía: el límite de usos se controla al recibir el pedido por WhatsApp.
const CUPONES = {
  "4da5c6ee92874696fab80cf38d180b293398d74cf191e9292e68fcf4b3678398": { tipo: "porcentaje", valor: 0.10, texto: "10% de descuento aplicado", vence: null },
  "aae439353589cbf7a08b7076f619769fc9825fda24586db6cc44ed33af3c0c9a": { tipo: "porcentaje", valor: 0.15, texto: "15% de bienvenida aplicado", vence: null },
  "a34aa08f5c5b36d0ea0853d4686a5221dec202a86fb4bf5374002df7540d460d": { tipo: "envio", valor: 0, texto: "Envío gratis aplicado", vence: null },
};

// ---------- Catálogo ----------
// corto: nombre para la vitrina · mm: ancho de la caja · tono: fondo (nuit, noche, claro o salvia)
// foto: recorte sin fondo. w/h: tamaño original en px · escala: px por mm · cx/cy: centro de la caja
// pantalla: foto con la pantalla en blanco; la hora se dibuja encima (ver PANTALLAS)
const PRODUCTOS = [
  {
    id: "vintage-plata", nombre: "Casio Vintage A168WA Plateado", cats: ["digital", "vintage"],
    precio: 320000, antes: null, stock: 14, tag: "Destacado",
    desc: "El digital retro por excelencia. Caja de resina y malla de acero, luz electroluminiscente, alarma diaria y cronómetro. Liviano, cómodo y con estilo atemporal.",
    specs: { Movimiento: "Digital cuarzo", Caja: "36 mm · resina", Malla: "Acero inoxidable", Agua: "Water resist" },
    corto: "Vintage A168", mm: 36, tono: "nuit",
    foto: { src: "img/relojes/a168-plata.webp", pantalla: "img/relojes/a168-plata-pantalla.webp", w: 403, h: 410, escala: 4.78, cx: 201, cy: 204 },
  },
  {
    id: "clasico-azul", nombre: "Casio Clásico Azul Day-Date", cats: ["analogico"],
    precio: 520000, antes: 590000, stock: 6, tag: null,
    desc: "Esfera azul con textura radial, calendario de día y fecha. Elegante para la oficina y lo suficientemente robusto para el fin de semana.",
    specs: { Movimiento: "Analógico cuarzo", Caja: "42 mm · acero", Malla: "Acero inoxidable", Agua: "50 m" },
    corto: "Clásico Azul", mm: 42, tono: "noche",
    foto: { src: "img/relojes/mtp1381-azul.webp", w: 550, h: 553, escala: 7.5, cx: 268, cy: 274 },
  },
  {
    id: "vintage-rosa", nombre: "Casio Vintage B650 Oro Rosa", cats: ["digital", "vintage"],
    precio: 450000, antes: null, stock: 3, tag: "Nuevo",
    desc: "Caja amplia de estética retro en tono oro rosa. Pantalla grande, alarma, cronógrafo y luz LED. Un statement en la muñeca.",
    specs: { Movimiento: "Digital cuarzo", Caja: "41 mm · resina", Malla: "Acero IP oro rosa", Agua: "50 m" },
    corto: "Vintage B650", mm: 41, tono: "claro",
    foto: { src: "img/relojes/b650-rosa.webp", pantalla: "img/relojes/b650-rosa-pantalla.webp", w: 448, h: 551, escala: 6.61, cx: 225, cy: 284 },
  },
  {
    id: "clasico-dorado", nombre: "Casio Clásico Dorado", cats: ["analogico"],
    precio: 390000, antes: null, stock: 11, tag: null,
    desc: "Minimalismo dorado con fechador a las 3. Índices de barra y acabado satinado que combina con todo, de jeans a traje.",
    specs: { Movimiento: "Analógico cuarzo", Caja: "38 mm · acero IP", Malla: "Acero IP dorado", Agua: "Water resist" },
    corto: "Clásico Dorado", mm: 38, tono: "noche",
    foto: { src: "img/relojes/mtp1170-dorado.webp", w: 546, h: 542, escala: 6.3, cx: 271, cy: 264 },
  },
  {
    id: "gshock-camo", nombre: "G-Shock Camo Negro & Oro", cats: ["deportivo", "digital"],
    precio: 725000, antes: 850000, stock: 8, tag: "Oferta",
    desc: "Resistencia a golpes, 200 m de resistencia al agua, luz LED, triple gráfico y esfera con camuflaje. Construido para todo terreno.",
    specs: { Movimiento: "Digital cuarzo", Caja: "50 mm · resina", Malla: "Resina", Agua: "200 m" },
    corto: "G-Shock Camo", mm: 50, tono: "salvia",
    foto: { src: "img/relojes/gshock-negro.webp", pantalla: "img/relojes/gshock-negro-pantalla.webp", w: 475, h: 471, escala: 6.6, cx: 238, cy: 234 },
  },
  {
    id: "cuero-azul", nombre: "Casio Field Cuero Marrón", cats: ["analogico", "vintage"],
    precio: 450000, antes: 495000, stock: 19, tag: null,
    desc: "Esfera azul noche con números arábigos y malla de cuero marrón con costura contrastante. El reloj de campo para el día a día.",
    specs: { Movimiento: "Analógico cuarzo", Caja: "40 mm · acero", Malla: "Cuero genuino", Agua: "50 m" },
    corto: "Field Cuero", mm: 40, tono: "nuit",
    foto: { src: "img/relojes/cuero-azul.webp", w: 550, h: 547, escala: 8.15, cx: 271, cy: 270 },
  },
];

const CAT_NOMBRE = { digital: "Digital", analogico: "Analógico", deportivo: "Deportivo", vintage: "Vintage" };

// ---------- Estado ----------
const LS = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
// Lo guardado en el navegador puede estar alterado: se valida antes de usarlo.
const existe = id => PRODUCTOS.some(p => p.id === id);
function cargarCarrito() {
  const raw = LS.get("nuit_cart", []);
  if (!Array.isArray(raw)) return [];
  const vistos = new Set();
  return raw.flatMap(l => {
    if (!l || typeof l.id !== "string" || !existe(l.id) || vistos.has(l.id)) return [];
    vistos.add(l.id);
    const stock = PRODUCTOS.find(p => p.id === l.id).stock;
    const qty = Math.min(stock, Math.max(1, Math.floor(Number(l.qty)) || 1));
    return [{ id: l.id, qty }];
  });
}
function cargarFavoritos() {
  const raw = LS.get("nuit_favs", []);
  return Array.isArray(raw) ? [...new Set(raw.filter(id => typeof id === "string" && existe(id)))] : [];
}
function cargarCupon() {
  const raw = LS.get("nuit_coupon", null);
  return typeof raw === "string" && /^[A-Z0-9]{1,30}$/.test(raw) ? raw : null; // si existe o venció, se revisa al iniciar
}
// Versiones anteriores guardaban los datos personales de cada pedido en el navegador: se borran.
try { localStorage.removeItem("nuit_orders"); localStorage.removeItem("nuit_offer_end"); } catch {}

const state = {
  carrito: cargarCarrito(),     // [{id, qty}]
  favoritos: cargarFavoritos(), // [id]
  cupon: cargarCupon(),
  filtro: "todos",
  busqueda: "",
  orden: "relevancia",
  maxPrecio: Infinity,
};
const save = () => { LS.set("nuit_cart", state.carrito); LS.set("nuit_favs", state.favoritos); LS.set("nuit_coupon", state.cupon); };

// ---------- Utilidades ----------
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = n => CONFIG.moneda + " " + Math.round(n).toLocaleString("es-PY", { maximumFractionDigits: 0 }).replace(/,/g, ".");
const byId = id => PRODUCTOS.find(p => p.id === id);
const off = p => p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const irA = id => $("#" + id).scrollIntoView({ behavior: calmo() ? "auto" : "smooth" });
const cuotas = n => `${CONFIG.cuotas} cuotas sin interés de ${money(n / CONFIG.cuotas)}`;

function toast(msg, accion) {
  const igual = !accion && avisosVivos().find(a => a.dataset.msg === msg);
  if (igual) return igual.renovar(); // el mismo aviso no se apila: dura un poco más
  const t = document.createElement("div");
  t.className = "aviso";
  t.dataset.msg = msg;
  t.append(document.createTextNode(msg));
  if (accion) {
    const b = document.createElement("button");
    b.textContent = accion.texto;
    b.addEventListener("click", () => { accion.hacer(); sacarAviso(t); });
    t.append(b);
  }
  // El tiempo no corre mientras se lo está usando ni con la pestaña oculta
  let fin;
  const pausar = () => clearTimeout(fin);
  const contar = () => { pausar(); fin = setTimeout(vencer, accion ? 5000 : 2600); };
  const vencer = () => document.hidden ? document.addEventListener("visibilitychange", contar, { once: true }) : sacarAviso(t);
  t.renovar = contar;
  t.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") pausar(); });
  t.addEventListener("pointerleave", contar);
  t.addEventListener("focusin", pausar);
  t.addEventListener("focusout", contar);

  avisosVivos().slice(0, -1).forEach(sacarAviso); // como mucho dos a la vez
  $("#toasts").appendChild(t);
  acomodarAvisos();
  contar();
}
const avisosVivos = () => $$("#toasts .aviso:not(.sale)");
function sacarAviso(t) {
  if (t.classList.contains("sale")) return;
  t.classList.add("sale");
  acomodarAvisos();
  setTimeout(() => t.remove(), 200);
}
// El más nuevo queda contra el borde y corre a los demás
function acomodarAvisos() {
  let y = 0;
  avisosVivos().reverse().forEach(t => { t.style.setProperty("--y", `${y}px`); y += t.offsetHeight + 8; });
}

// ---------- Pantallas digitales con la hora real ----------
// Medidas en píxeles de la foto original. Cada bloque: x de cada dígito, y, ancho, alto y grosor del trazo.
const px = (ox, oy, k) => ({
  bloque: (xs, y, w, h, g) => ({ xs: xs.map(x => ox + x / k), y: oy + y / k, w: w / k, h: h / k, g: g / k }),
  puntos: (x, y1, y2, l) => ({ x: ox + x / k, ys: [oy + y1 / k, oy + y2 / k], l: l / k }),
  vidrio: (x0, y0, x1, y1, r) => ({ x: ox + x0 / k, y: oy + y0 / k, w: (x1 - x0) / k, h: (y1 - y0) / k, r: r / k }),
});
const PANTALLAS = (() => {
  const a = px(135, 165, 4.7407), b = px(135, 220, 3.657), g = px(155, 125, 3.7647);
  return {
    "vintage-plata": {
      hora: a.bloque([98, 165, 260, 330], 160, 53, 105, 11), seg: a.bloque([405, 455], 188, 42, 77, 8.5), puntos: a.puntos(234, 184, 232, 13),
      dia: a.bloque([276, 324], 90, 33, 49, 6.5), fecha: a.bloque([399, 446], 90, 34, 49, 6.5), vidrio: a.vidrio(80, 65, 522, 283, 16),
    },
    "vintage-rosa": {
      hora: b.bloque([68, 150, 266, 352], 192, 74, 185, 20), seg: b.bloque([442, 503], 245, 52, 132, 14), puntos: b.puntos(242, 238, 318, 17),
      dia: b.bloque([268, 333], 88, 50, 80, 11), fecha: b.bloque([432, 492], 88, 50, 80, 11), vidrio: b.vidrio(57, 56, 571, 393, 30),
    },
    "gshock-camo": {
      hora: g.bloque([64, 140, 252, 334], 440, 64, 104, 14), seg: g.bloque([423, 477], 470, 45, 74, 10), puntos: g.puntos(226, 462, 512, 15),
      dia: g.bloque([140, 205], 337, 48, 62, 9), mes: g.bloque([276, 332], 337, 44, 62, 9), guion: g.bloque([386], 337, 24, 62, 9), fecha: g.bloque([420, 474], 337, 45, 62, 9),
    },
  };
})();
const SEGMENTOS = {
  0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g",
  S: "afgcd", U: "bcdef", M: "abcefi", O: "abcdef", T: "ail", W: "bcdefl", E: "adefg", H: "bcefg", F: "aefg", R: "abefgk", A: "abcefg",
};
const DIAS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function trazar(ch, x, { y, w, h, g }) {
  const m = g / 2, s = g * .1, iz = x + m, de = x + w - m, ar = y + m, me = y + h / 2, ab = y + h - m, ce = x + w / 2;
  const hor = (x1, x2, c) => [[x1 + s, c], [x1 + s + m, c - m], [x2 - s - m, c - m], [x2 - s, c], [x2 - s - m, c + m], [x1 + s + m, c + m]];
  const ver = (c, y1, y2) => [[c, y1 + s], [c + m, y1 + s + m], [c + m, y2 - s - m], [c, y2 - s], [c - m, y2 - s - m], [c - m, y1 + s + m]];
  const formas = {
    a: () => hor(iz, de, ar), g: () => hor(iz, de, me), d: () => hor(iz, de, ab),
    f: () => ver(iz, ar, me), b: () => ver(de, ar, me), e: () => ver(iz, me, ab), c: () => ver(de, me, ab),
    i: () => ver(ce, ar + m, me), l: () => ver(ce, me, ab - m),
    k: () => [[ce - m, me + m], [ce + m * .6, me + m], [de + m, y + h], [de - m, y + h]],
  };
  const inclina = ([a, b]) => `${(a + (y + h - b) * .09).toFixed(2)} ${b.toFixed(2)}`;
  return [...(SEGMENTOS[ch] || "")].map(k => `M${formas[k]().map(inclina).join("L")}Z`).join("");
}
function dibujarHora(id, ahora) {
  const c = PANTALLAS[id], dos = (n, r = " ") => String(n).padStart(2, r);
  const texto = (t, b) => b ? [...t].map((ch, i) => trazar(ch, b.xs[i], b)).join("") : "";
  const p = c.puntos;
  return texto(dos(ahora.getHours()) + dos(ahora.getMinutes(), "0"), c.hora) + texto(dos(ahora.getSeconds(), "0"), c.seg)
    + texto(DIAS[ahora.getDay()], c.dia) + texto(dos(ahora.getDate()), c.fecha) + texto(dos(ahora.getMonth() + 1), c.mes) + texto("-", c.guion)
    + p.ys.map(y => `M${p.x} ${y}h${p.l}v${p.l}h-${p.l}Z`).join("");
}
function ponerEnHora() {
  const ahora = new Date(), hechos = {};
  $$("[data-hora]").forEach(el => el.setAttribute("d", hechos[el.dataset.hora] ??= dibujarHora(el.dataset.hora, ahora)));
}
function reloj() { ponerEnHora(); setTimeout(reloj, 1000 - Date.now() % 1000); }

// Foto del reloj, siempre escalada en milímetros (--mm la define cada marco en el CSS).
function relojHTML(p, { viva = true, alt = "", carga = "lazy" } = {}) {
  const f = p.foto, lcd = viva && f.pantalla && PANTALLAS[p.id], v = lcd && lcd.vidrio;
  return `<span class="reloj" style="--an:${(f.w / f.escala).toFixed(2)};--x:${(-f.cx / f.w * 100).toFixed(2)}%;--y:${(-f.cy / f.h * 100).toFixed(2)}%">
    <img src="${lcd ? f.pantalla : f.src}" alt="${esc(alt)}" width="${f.w * 2}" height="${f.h * 2}" loading="${carga}" decoding="${carga === "eager" ? "sync" : "async"}" />
    ${lcd ? `<svg class="pantalla pantalla-${p.id}" viewBox="0 0 ${f.w} ${f.h}" aria-hidden="true">${v ? `<rect class="vidrio" x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" rx="${v.r}"/>` : ""}<path data-hora="${p.id}"/></svg>` : ""}
  </span>`;
}

// ---------- Portada ----------
function renderVitrina() {
  const lista = PRODUCTOS.slice(0, 6);
  $("#vitrina").style.setProperty("--total", lista.reduce((s, p) => s + p.mm + 6, 0));
  $("#vitrina").innerHTML = lista.map((p, i) => `
    <li style="--caja:${p.mm};--i:${i}">
      <button data-quick="${p.id}" aria-label="${esc(p.nombre)}, caja de ${p.mm} mm, ${money(p.precio)}. Ver detalle">
        <span class="marco tono-${p.tono}">${relojHTML(p, { carga: "eager" })}</span>
        <span class="cota"><span>${p.mm} mm</span></span>
        <span class="vitrina-nombre">${esc(p.corto)}</span>
        <span class="vitrina-precio">${money(p.precio)}</span>
      </button>
    </li>`).join("");
}
function alternarLuz() {
  const noche = document.body.classList.toggle("noche");
  const b = $("#luzBtn");
  b.setAttribute("aria-pressed", noche);
  b.innerHTML = `${ico(noche ? "luz" : "luna")}<span>${noche ? "Prender" : "Apagar"} la luz</span>`;
  colorBarra();
}
function colorBarra() {
  const pasada = scrollY > $("#inicio").offsetHeight - 40;
  $("#header").classList.toggle("de-dia", pasada);
  $("#header").classList.toggle("con-linea", scrollY > 8);
  $("#waBtn").classList.toggle("guardado", scrollY < 160); // al inicio taparía el último reloj
  $('meta[name="theme-color"]').content = document.body.classList.contains("noche") && !pasada ? "#141C13" : "#EFECE7";
}

// ---------- Tienda ----------
function filtrar() {
  const lista = PRODUCTOS.filter(p => {
    if (state.filtro === "oferta" && !p.antes) return false;
    if (state.filtro === "favoritos" && !state.favoritos.includes(p.id)) return false;
    if (!["todos", "oferta", "favoritos"].includes(state.filtro) && !p.cats.includes(state.filtro)) return false;
    if (p.precio > state.maxPrecio) return false;
    if (state.busqueda) {
      const llano = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const texto = llano(p.nombre + " " + p.desc + " " + p.cats.join(" ") + " " + Object.values(p.specs).join(" "));
      if (!llano(state.busqueda).split(/\s+/).every(w => texto.includes(w))) return false;
    }
    return true;
  });
  const ord = {
    "precio-asc": (a, b) => a.precio - b.precio,
    "precio-desc": (a, b) => b.precio - a.precio,
    nombre: (a, b) => a.nombre.localeCompare(b.nombre),
  }[state.orden];
  return ord ? [...lista].sort(ord) : lista;
}
const precioHTML = p => `<p class="precio">${p.antes ? `<span class="sr-only">Precio de oferta: </span>` : ""}<strong>${money(p.precio)}</strong>${p.antes ? ` <span class="sr-only">Antes: </span><s>${money(p.antes)}</s>` : ""}</p>`;
const favHTML = p => {
  const on = state.favoritos.includes(p.id);
  return `<button class="icono fav" data-fav="${p.id}" aria-label="Guardar ${esc(p.nombre)} en favoritos" aria-pressed="${on}">${ico("corazon")}</button>`;
};
const stockTexto = p => p.stock <= 5 ? `Quedan ${p.stock}` : "";

function renderGrid() {
  const lista = filtrar(), grid = $("#grid");
  let etiqueta = state.filtro === "favoritos" ? " en tus favoritos" : "";
  if (state.busqueda) etiqueta += ` para “${state.busqueda}”`;
  $("#resultCount").textContent = `${lista.length} ${lista.length === 1 ? "reloj" : "relojes"}${etiqueta}`;
  if (!lista.length) {
    grid.innerHTML = `<div class="vacio"><h3>No encontramos relojes con ese filtro</h3><p>Probá con otro estilo, otro precio u otra palabra.</p><button class="btn btn-linea" id="resetFilters">Ver todos</button></div>`;
    $("#resetFilters").onclick = resetFiltros;
    return;
  }
  grid.innerHTML = lista.map(p => {
    const nota = [p.antes ? "" : p.tag, stockTexto(p)].filter(Boolean).join(" · ");
    return `
    <article class="ficha">
      <div class="ficha-foto">
        <button class="marco tono-${p.tono}" data-quick="${p.id}" aria-label="Ver detalle de ${esc(p.nombre)}">${relojHTML(p, { alt: p.nombre })}</button>
        ${p.antes ? `<span class="descuento">${off(p)}% OFF</span>` : ""}
        ${favHTML(p)}
      </div>
      <div class="ficha-texto">
        <h3>${esc(p.nombre)}</h3>
        <p class="ficha-datos">${p.cats.map((c, i) => i ? CAT_NOMBRE[c].toLowerCase() : CAT_NOMBRE[c]).join(" y ")}, ${p.mm} mm${nota ? `<span>${esc(nota)}</span>` : ""}</p>
        ${precioHTML(p)}
        <p class="cuotas">${cuotas(p.precio)}</p>
      </div>
      <button class="btn btn-verde" data-add="${p.id}">Agregar al carrito</button>
    </article>`;
  }).join("");
  ponerEnHora();
}

function setFiltro(f, scroll = false) {
  state.filtro = f;
  $$(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.filter === f));
  renderGrid();
  if (scroll) irA("tienda");
}
function resetFiltros() {
  state.busqueda = ""; $("#searchInput").value = "";
  state.maxPrecio = Infinity; $("#maxPrice").value = "";
  setFiltro("todos");
}

// ---------- Ofertas ----------
function renderOfertas() {
  const lista = PRODUCTOS.filter(p => p.antes).sort((a, b) => off(b) - off(a));
  const sec = $("#ofertas");
  sec.hidden = !lista.length;
  $$("[data-si-ofertas]").forEach(e => { e.hidden = !lista.length; });
  if (!lista.length) return;
  const [p, ...resto] = lista;
  sec.innerHTML = `
    <div class="oferta-foto">${relojHTML(p, { alt: p.nombre })}</div>
    <div class="oferta-texto">
      <h2>${esc(p.corto)}, <span>${off(p)}% OFF</span></h2>
      <p>${esc(p.desc)}</p>
      ${precioHTML(p)}
      <p class="cuotas">${cuotas(p.precio)}</p>
      <div class="oferta-acciones"><button class="btn btn-crema" data-add="${p.id}">Agregar al carrito</button><button class="btn btn-linea-crema" data-quick="${p.id}">Ver detalle</button></div>
      ${resto.length ? `<ul class="oferta-resto" aria-label="Más relojes en oferta">${resto.map(r => `
        <li><button data-quick="${r.id}"><span class="mini tono-${r.tono === "nuit" ? "noche" : r.tono}">${relojHTML(r, { viva: false })}</span><span class="oferta-nombre">${esc(r.nombre)}</span>${`<span class="oferta-precio"><strong>${money(r.precio)}</strong> <s>${money(r.antes)}</s></span>`}</button></li>`).join("")}</ul>` : ""}
    </div>`;
}

// ---------- Cómo comprar / nosotros ----------
function renderFijos() {
  const p = PRODUCTOS[0], total = p.precio + (p.precio >= CONFIG.envioGratisDesde ? 0 : CONFIG.costoEnvio);
  $("#mensajeEjemplo").innerHTML = [
    "Hola nuit.! Quiero hacer este pedido:", "",
    `• ${esc(p.nombre)} × 1 = ${money(p.precio)}`, "",
    `Envío (Envío estándar): ${total > p.precio ? money(CONFIG.costoEnvio) : "Gratis"}`,
    `Total: ${money(total)}`, "Pago: Tarjeta de crédito / débito",
  ].map(l => `<span>${l || "&nbsp;"}</span>`).join("");
  $("#nosotrosFoto").innerHTML = relojHTML(byId("clasico-dorado") || p, { alt: "Reloj analógico dorado visto de frente" });
  const redes = Object.entries(CONFIG.redes).filter(([, u]) => /^https:\/\//.test(u));
  $("#redes").hidden = !redes.length;
  $("#redes").innerHTML = redes.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
}

// ---------- Favoritos ----------
function toggleFav(id) {
  const i = state.favoritos.indexOf(id), estaba = i > -1;
  if (estaba) state.favoritos.splice(i, 1); else state.favoritos.push(id);
  toast(estaba ? "Quitado de favoritos" : "Guardado en favoritos");
  save(); updateBadges();
  if (estaba && state.filtro === "favoritos") {
    renderGrid();
    if (!state.favoritos.length) setFiltro("todos");
  }
  $$(`[data-fav="${id}"]`).forEach(b => b.setAttribute("aria-pressed", !estaba));
}

// ---------- Carrito ----------
const cantidadTotal = () => state.carrito.reduce((s, l) => s + l.qty, 0);

function addToCart(id, qty = 1, avisar = true) {
  const p = byId(id);
  if (!p || !Number.isInteger(qty) || qty < 1) return;
  const linea = state.carrito.find(l => l.id === id);
  const actual = linea ? linea.qty : 0;
  if (actual + qty > p.stock) {
    toast(`Solo quedan ${p.stock} unidades`);
    qty = p.stock - actual;
    if (qty <= 0) return;
  }
  linea ? (linea.qty += qty) : state.carrito.push({ id, qty });
  save(); renderCart(); updateBadges(true);
  if (avisar) toast(`${p.corto} agregado`, { texto: "Ver carrito", hacer: openCart });
}
function setQty(id, qty) {
  const linea = state.carrito.find(l => l.id === id);
  if (!linea || !Number.isInteger(qty)) return;
  const max = byId(id).stock;
  if (qty > max) { toast(`Solo quedan ${max} unidades`); qty = max; }
  if (qty <= 0) return removeLine(id);
  linea.qty = qty;
  save(); renderCart(); updateBadges();
}
function removeLine(id) {
  const prev = state.carrito.map(l => ({ ...l }));
  state.carrito = state.carrito.filter(l => l.id !== id);
  save(); renderCart(); updateBadges();
  $("#cartDrawer [data-close]").focus();
  toast(`${byId(id).corto} eliminado`, { texto: "Deshacer", hacer: () => { state.carrito = prev; save(); renderCart(); updateBadges(); } });
}

// ---------- Cupones ----------
let cupon = null; // datos del cupón aplicado; el código está en state.cupon
const vigente = c => !c.vence || new Date() <= new Date(`${c.vence}T23:59:59`);
async function huella(codigo) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("nuit:" + codigo));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
}
async function buscarCupon(codigo) {
  const h = await huella(codigo);
  return Object.hasOwn(CUPONES, h) && vigente(CUPONES[h]) ? CUPONES[h] : null;
}
function ponerCupon(codigo, datos) { state.cupon = datos ? codigo : null; cupon = datos; save(); }
function cuponActivo() {
  if (cupon && !vigente(cupon)) ponerCupon(null, null); // venció con la página abierta
  return cupon;
}

function calcular(metodoEnvio = "estandar", metodoPago = null) {
  const subtotal = state.carrito.reduce((s, l) => s + byId(l.id).precio * l.qty, 0);
  const ahorro = state.carrito.reduce((s, l) => { const p = byId(l.id); return s + (p.antes ? (p.antes - p.precio) * l.qty : 0); }, 0);
  const c = cuponActivo();
  const descuento = c && c.tipo === "porcentaje" ? Math.round(subtotal * c.valor) : 0;
  const envioGratis = subtotal >= CONFIG.envioGratisDesde || (c && c.tipo === "envio");
  let envio = subtotal === 0 ? 0 : envioGratis ? 0 : CONFIG.costoEnvio;
  if (metodoEnvio === "express" && subtotal > 0) envio += CONFIG.costoExpress;
  if (metodoEnvio === "retiro") envio = 0;
  const base = subtotal - descuento;
  const descTransf = metodoPago === "transferencia" ? Math.round(base * CONFIG.descuentoTransferencia) : 0;
  const total = Math.round(base - descTransf + envio);
  return { subtotal, ahorro, descuento, envio, envioGratis, descTransf, total };
}

function totalesHTML(t, { ahorro = false, enCuotas = true } = {}) {
  return `
    <div><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    ${t.descuento ? `<div class="resta"><span>Cupón ${esc(state.cupon)}</span><span>−${money(t.descuento)}</span></div>` : ""}
    ${t.descTransf ? `<div class="resta"><span>Transferencia 5%</span><span>−${money(t.descTransf)}</span></div>` : ""}
    <div><span>Envío</span><span>${t.envio ? money(t.envio) : "Gratis"}</span></div>
    <div class="total"><span>Total</span><span>${money(t.total)}</span></div>
    ${enCuotas ? `<div class="menor"><span>o ${cuotas(t.total)}</span></div>` : ""}
    ${ahorro && t.ahorro ? `<div class="menor"><span>Incluye ${money(t.ahorro)} de ahorro en ofertas</span></div>` : ""}`;
}

function renderCart() {
  const body = $("#cartBody"), foot = $("#cartFoot"), prog = $("#shipProgress");
  const n = cantidadTotal(), hay = n > 0;
  $("#cartItemsLabel").textContent = hay ? `${n} ${n === 1 ? "reloj" : "relojes"}` : "";
  foot.hidden = prog.hidden = !hay;
  if (!hay) {
    body.innerHTML = `<div class="vacio"><h3>Todavía no elegiste ninguno</h3><p>Cuando agregues un reloj, lo vas a ver acá.</p><button class="btn btn-verde" data-close data-goto="tienda">Ver los relojes</button></div>`;
    return;
  }
  const t = calcular();
  const falta = CONFIG.envioGratisDesde - t.subtotal;
  // La barra se crea una sola vez: si se dibuja de nuevo, no puede avanzar
  if (!$(".barra", prog)) prog.innerHTML = `<span></span><span class="barra"><i></i></span>`;
  prog.firstElementChild.innerHTML = t.envioGratis ? "<strong>Tenés envío gratis</strong>" : `Te faltan <strong>${money(falta)}</strong> para el envío gratis`;
  $(".barra i", prog).style.transform = `scaleX(${t.envioGratis ? 1 : Math.min(1, t.subtotal / CONFIG.envioGratisDesde)})`;

  // Conserva el foco en el botón de cantidad después de volver a dibujar
  const act = document.activeElement?.closest?.("#cartBody [data-inc], #cartBody [data-dec]");
  const foco = act && (act.dataset.inc ? `[data-inc="${act.dataset.inc}"]` : `[data-dec="${act.dataset.dec}"]`);
  body.innerHTML = state.carrito.map(l => {
    const p = byId(l.id);
    return `<div class="linea">
      <span class="mini tono-${p.tono}">${relojHTML(p, { viva: false })}</span>
      <div class="linea-texto">
        <h3>${esc(p.nombre)}</h3>
        <small>${money(p.precio)}${l.qty > 1 ? " cada uno" : ""}${stockTexto(p) ? ` · ${stockTexto(p)}` : ""}</small>
        <div class="cantidad" role="group" aria-label="Cantidad de ${esc(p.corto)}">
          <button data-dec="${p.id}" aria-label="Restar uno">${ico("menos")}</button><span>${Number(l.qty)}</span><button data-inc="${p.id}" aria-label="Sumar uno">${ico("mas")}</button>
        </div>
      </div>
      <div class="linea-lado"><strong>${money(p.precio * l.qty)}</strong><button class="enlace" data-remove="${p.id}" aria-label="Eliminar ${esc(p.corto)}">Eliminar</button></div>
    </div>`;
  }).join("");
  if (foco) $(foco, body)?.focus();

  const c = cuponActivo();
  $("#totals").innerHTML = totalesHTML(t, { ahorro: true });
  const campo = $("#couponInput"), msg = $("#couponMsg");
  if (c) { campo.value = state.cupon; msg.textContent = c.texto; msg.className = "cupon-msg"; }
  else if (campo.readOnly) campo.value = msg.textContent = ""; // había un cupón y ya no: lo que se está escribiendo no se toca
  campo.readOnly = !!c;
  $("#couponBtn").textContent = c ? "Quitar" : "Aplicar";
}

async function aplicarCupon() {
  const msg = $("#couponMsg");
  const decir = (texto, error) => { msg.textContent = texto; msg.className = "cupon-msg" + (error ? " error" : ""); };
  if (state.cupon) { ponerCupon(null, null); renderCart(); return decir("Quitaste el cupón"); }
  const code = $("#couponInput").value.trim().toUpperCase();
  if (!code) return decir("Escribí un código", true);
  const datos = await buscarCupon(code).catch(() => null);
  if (!datos) return decir("Ese código no existe o ya venció. Revisá que esté bien escrito.", true);
  ponerCupon(code, datos); renderCart(); // reemplaza al anterior: nunca se acumulan
}

function updateBadges(bump = false) {
  const cc = $("#cartCount"), fc = $("#favCount"), n = cantidadTotal(), f = state.favoritos.length;
  cc.textContent = n; cc.classList.toggle("ver", n > 0);
  fc.textContent = f; fc.classList.toggle("ver", f > 0);
  $("#cartBtn").setAttribute("aria-label", n ? `Abrir carrito, ${n} ${n === 1 ? "reloj" : "relojes"}` : "Abrir carrito, vacío");
  if (bump && !calmo()) cc.animate([{ transform: "scale(1.25)", offset: .35 }, { transform: "scale(1)" }], { duration: 260, easing: "cubic-bezier(.16,1,.3,1)" });
}

// ---------- Paneles ----------
let lastFocus = null;
const fondo = () => $$("body > header, body > main, body > footer, body > .wa, body > .saltar, body > .cookies");
// Con un panel abierto, el botón "atrás" del celular cierra el panel en vez de salir de la tienda
const soltarHistorial = () => { if (history.state?.panel) history.replaceState(null, ""); };
window.addEventListener("popstate", () => { if ($(".panel.open") && !history.state?.panel) closeAll(); });
function openPanel(el) {
  const abierto = $(".panel.open");
  if (!abierto) lastFocus = document.activeElement;
  if (!history.state?.panel) history.pushState({ panel: true }, "");
  closeAll(false);
  // Los avisos con botón ("Ver carrito", "Deshacer") no deben tapar el panel nuevo
  $$("#toasts .aviso").filter(t => t.querySelector("button")).forEach(t => t.remove());
  acomodarAvisos();
  el.classList.add("open");
  el.inert = false;
  fondo().forEach(e => { e.inert = true; });
  $("#overlay").classList.add("ver");
  document.documentElement.classList.add("quieto");
  el.querySelector("[data-close]").focus({ preventScroll: true });
}
function closeAll(restore = true) {
  const habia = $$(".panel.open");
  habia.forEach(e => { e.classList.remove("open"); e.inert = true; });
  fondo().forEach(e => { e.inert = false; });
  $("#overlay").classList.remove("ver");
  document.documentElement.classList.remove("quieto");
  if (restore && habia.length && lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
  if (restore && habia.length && history.state?.panel) history.back();
}
const openCart = () => { renderCart(); openPanel($("#cartDrawer")); };

// ---------- Detalle ----------
function openQuick(id) {
  const p = byId(id);
  if (!p) return;
  let qty = 1;
  $("#qvModal").setAttribute("aria-label", p.nombre);
  $("#qvContent").innerHTML = `
    <div class="detalle">
      <div class="detalle-foto tono-${p.tono}" id="qvFoto">
        ${relojHTML(p, { alt: p.nombre, carga: "eager" })}
        ${p.foto.pantalla ? `<button class="btn btn-crema pulsador" id="qvLuz" aria-pressed="false">${ico("luz")}<span>Ver con luz</span></button>` : ""}
      </div>
      <div class="detalle-info">
        <h2>${esc(p.nombre)}</h2>
        ${precioHTML(p)}
        <p class="cuotas">${cuotas(p.precio)}, o ${money(p.precio * (1 - CONFIG.descuentoTransferencia))} por transferencia</p>
        <p class="detalle-desc">${esc(p.desc)}</p>
        <dl class="medidas">${Object.entries(p.specs).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <p class="stock${p.stock <= 5 ? " poco" : ""}">${p.stock <= 5 ? `Quedan ${p.stock} unidades` : "Disponible. Despachamos en 24 h hábiles"}</p>
        <div class="detalle-acciones">
          <div class="cantidad" role="group" aria-label="Cantidad"><button id="qvDec" aria-label="Restar uno">${ico("menos")}</button><span id="qvQty" aria-live="polite">1</span><button id="qvInc" aria-label="Sumar uno">${ico("mas")}</button></div>
          <button class="btn btn-verde" id="qvAdd">Agregar al carrito</button>
          ${favHTML(p)}
        </div>
        <button class="btn btn-linea btn-ancho" id="qvBuy">Comprar ahora</button>
        <p class="detalle-nota">${p.precio >= CONFIG.envioGratisDesde ? "Este reloj tiene envío gratis." : `Envío gratis en compras desde ${money(CONFIG.envioGratisDesde)}.`} Llega en 2 a 5 días hábiles y tenés 30 días para cambiarlo.</p>
      </div>
    </div>`;
  ponerEnHora();
  const upd = () => { $("#qvQty").textContent = qty; };
  $("#qvDec").onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $("#qvInc").onclick = () => { if (qty < p.stock) qty++; else toast(`Solo quedan ${p.stock} unidades`); upd(); };
  $("#qvAdd").onclick = () => { addToCart(id, qty, false); openCart(); };
  $("#qvBuy").onclick = () => {
    const ya = state.carrito.find(l => l.id === id)?.qty || 0; // si ya está en el carrito, no se suma otra vez
    if (qty > ya) addToCart(id, qty - ya, false);
    openCheckout();
  };
  $("#qvLuz")?.addEventListener("click", e => {
    const luz = $("#qvFoto").classList.toggle("noche"), b = e.currentTarget;
    b.setAttribute("aria-pressed", luz);
    b.lastElementChild.textContent = luz ? "Ver de día" : "Ver con luz";
  });
  openPanel($("#qvModal"));
  $("#qvModal .modal-caja").scrollTop = 0;
}

// ---------- Finalizar compra ----------
const co = { paso: 1, datos: {} };

function openCheckout() {
  if (!state.carrito.length) return toast("Tu carrito está vacío");
  co.paso = 1;
  renderCheckout();
  openPanel($("#coModal"));
}

function resumenHTML() {
  const t = calcular(co.datos.envio || "estandar", co.paso === 3 ? co.datos.pago || "tarjeta" : null);
  return `<h3>Tu pedido</h3>
    ${state.carrito.map(l => { const p = byId(l.id); return `<div class="resumen-linea"><span class="mini tono-${p.tono}">${relojHTML(p, { viva: false })}</span><span>${esc(p.nombre)}${l.qty > 1 ? ` × ${Number(l.qty)}` : ""}</span><strong>${money(p.precio * l.qty)}</strong></div>`; }).join("")}
    <div class="totales">${totalesHTML(t, { enCuotas: co.paso < 3 || (co.datos.pago || "tarjeta") === "tarjeta" })}</div>`;
}

function field(id, label, type = "text", extra = "", max = 120) {
  const v = co.datos[id] ?? "";
  return `<div class="campo"><label for="f-${id}">${label}</label><input id="f-${id}" name="${id}" type="${type}" value="${esc(v)}" maxlength="${max}" aria-describedby="m-${id}" ${extra} /><span class="msg" id="m-${id}"></span></div>`;
}
const opcion = (name, value, titulo, detalle, precio, checked) =>
  `<label class="opcion"><input type="radio" name="${name}" value="${value}" ${checked ? "checked" : ""}><span>${titulo}<small>${detalle}</small></span>${precio ? `<strong>${precio}</strong>` : ""}</label>`;
const textoConfirmar = () => `Confirmar pedido por ${money(calcular(co.datos.envio, co.datos.pago || "tarjeta").total)}`;

function renderCheckout() {
  const d = co.datos, pasos = ["Contacto", "Envío", "Pago"];
  let form = "";
  if (co.paso === 1) form = `
      ${field("nombre", "Nombre y apellido", "text", 'autocomplete="name" required')}
      ${field("telefono", "Teléfono o WhatsApp", "tel", 'autocomplete="tel" required', 20)}
      ${field("email", "Email", "email", 'autocomplete="email" required')}`;
  if (co.paso === 2) form = `
      <fieldset><legend>¿Cómo lo recibís?</legend>
      ${[["estandar", "Envío estándar", "2 a 5 días hábiles"], ["express", "Envío express", "24 a 48 h"], ["retiro", "Retiro en tienda", "Listo en 24 h. Te pasamos la dirección por WhatsApp"]].map(([m, t, s]) => {
        const precio = calcular(m).envio;
        return opcion("envio", m, t, s, precio ? money(precio) : "Gratis", (d.envio || "estandar") === m);
      }).join("")}</fieldset>
      <div class="direccion" id="addrFields" ${d.envio === "retiro" ? "hidden" : ""}>
        ${field("direccion", "Dirección", "text", 'autocomplete="street-address"')}
        <div class="dos">${field("ciudad", "Ciudad", "text", 'autocomplete="address-level2"')}${field("cp", "Código postal", "text", 'autocomplete="postal-code"')}</div>
      </div>
      ${field("notas", "Notas (opcional). Por ejemplo, la medida de tu muñeca", "text", "", 300)}`;
  if (co.paso === 3) form = `
      <fieldset><legend>¿Cómo querés pagar?</legend>
      ${[["tarjeta", PAGOS.tarjeta, `Hasta ${CONFIG.cuotas} cuotas sin interés`], ["transferencia", PAGOS.transferencia, "5% de descuento extra"], ["contraentrega", PAGOS.contraentrega, "Efectivo o QR al recibir"]]
        .map(([v, t, s]) => opcion("pago", v, t, s, "", (d.pago || "tarjeta") === v)).join("")}</fieldset>
      <p class="aviso-pago">${ico("candado")}<span>Al confirmar, enviás el pedido a nuestro WhatsApp y ahí coordinamos el pago. Nunca te vamos a pedir el número, el código ni el PIN de tu tarjeta por chat.</span></p>
      <label class="acepto"><input type="checkbox" name="terminos" ${d.terminos ? "checked" : ""} aria-describedby="termsMsg"><span>Acepto los <a href="terminos.html" target="_blank" rel="noopener">términos y condiciones</a> y la <a href="privacidad.html" target="_blank" rel="noopener">política de privacidad</a></span></label>
      <span class="msg" id="termsMsg" role="alert"></span>`;

  $("#coContent").innerHTML = `
    <div class="compra">
      <h2>Finalizar compra</h2>
      <ol class="compra-pasos">${pasos.map((p, i) => `<li class="${i + 1 < co.paso ? "hecho" : ""}" ${i + 1 === co.paso ? 'aria-current="step"' : ""}>${p}</li>`).join("")}</ol>
      <div class="compra-cols">
        <form id="coForm" novalidate>
          ${form}
          <div class="compra-nav">
            ${co.paso > 1 ? `<button type="button" class="btn btn-linea" id="coBack">Volver</button>` : ""}
            <button type="submit" class="btn btn-verde" id="coNext">${co.paso < 3 ? "Continuar" : textoConfirmar()}</button>
          </div>
        </form>
        <aside class="resumen" id="coResumen" aria-label="Resumen del pedido">${resumenHTML()}</aside>
      </div>
    </div>`;

  const formEl = $("#coForm"), dibujado = performance.now();
  formEl.addEventListener("change", e => {
    guardarForm();
    if (e.target.name === "envio") $("#addrFields").hidden = e.target.value === "retiro";
    if (e.target.name === "envio" || e.target.name === "pago") $("#coResumen").innerHTML = resumenHTML();
    if (e.target.name === "pago") $("#coNext").textContent = textoConfirmar();
    if (e.target.name === "terminos") $("#termsMsg").textContent = "";
  });
  formEl.addEventListener("submit", e => {
    e.preventDefault();
    if (performance.now() - dibujado > 350) siguientePaso(); // un doble toque no salta ni valida el paso siguiente
  });
  $("#coBack")?.addEventListener("click", () => { guardarForm(); co.paso--; renderCheckout(); enfocarPaso(); });
}
function enfocarPaso() {
  $("#coModal .modal-caja").scrollTop = 0;
  ($("#coForm input:checked") || $("#coForm input"))?.focus({ preventScroll: true });
}

function guardarForm() {
  const f = $("#coForm");
  if (!f) return;
  $$("input", f).forEach(i => {
    if (i.type === "radio") { if (i.checked) co.datos[i.name] = i.value; }
    else if (i.type === "checkbox") co.datos[i.name] = i.checked;
    else co.datos[i.name] = i.value.trim();
  });
}

function validar() {
  const f = $("#coForm"), retiro = co.datos.envio === "retiro";
  let ok = true;
  const reglas = {
    nombre: v => v.length >= 3 || "Escribí tu nombre completo",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Revisá el email: tiene que ser como nombre@correo.com",
    telefono: v => (/^[+\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15) || "Revisá el teléfono: solo números, con código de área",
    direccion: v => retiro || v.length >= 5 || "Escribí la calle y el número",
    ciudad: v => retiro || v.length >= 2 || "Escribí tu ciudad",
    cp: v => retiro || v.length >= 3 || "Escribí tu código postal",
  };
  $$(".campo", f).forEach(c => {
    const inp = $("input", c), r = reglas[inp.name];
    const res = r ? r(inp.value.trim()) : true;
    c.classList.toggle("error", res !== true);
    inp.setAttribute("aria-invalid", res !== true);
    $(".msg", c).textContent = res === true ? "" : res;
    if (res !== true && ok) { inp.focus(); ok = false; }
  });
  if (co.paso === 3 && !co.datos.terminos) {
    $("#termsMsg").textContent = "Tenés que aceptar los términos para continuar";
    $("[name=terminos]", f).focus();
    ok = false;
  }
  return ok;
}

const ENVIOS = { estandar: "Envío estándar", express: "Envío express", retiro: "Retiro en tienda" };
const PAGOS = { tarjeta: "Tarjeta de crédito / débito", transferencia: "Transferencia bancaria", contraentrega: "Pago contra entrega" };

function siguientePaso() {
  guardarForm();
  if (co.paso >= 2 && !Object.hasOwn(ENVIOS, co.datos.envio)) co.datos.envio = "estandar";
  if (co.paso === 3 && !Object.hasOwn(PAGOS, co.datos.pago)) co.datos.pago = "tarjeta";
  if (!validar()) return;
  if (co.paso < 3) { co.paso++; renderCheckout(); enfocarPaso(); return; }
  confirmarPedido();
}

// El pedido se envía al WhatsApp de la tienda. No se guarda ningún dato personal en el navegador.
function mensajePedido(nro, t) {
  const d = co.datos;
  const lineas = [
    `Hola nuit.! Quiero hacer este pedido (${nro}):`,
    "",
    ...state.carrito.map(l => { const p = byId(l.id); return `• ${p.nombre} × ${l.qty} = ${money(p.precio * l.qty)}`; }),
    "",
    `Subtotal: ${money(t.subtotal)}`,
    cupon ? `Cupón ${state.cupon}: ${cupon.tipo === "envio" ? "envío gratis" : `−${money(t.descuento)}`}` : null,
    t.descTransf ? `Descuento transferencia: −${money(t.descTransf)}` : null,
    `Envío (${ENVIOS[d.envio]}): ${t.envio ? money(t.envio) : "Gratis"}`,
    `Total: ${money(t.total)}`,
    `Pago: ${PAGOS[d.pago]}`,
    "",
    `Nombre: ${d.nombre}`,
    `Teléfono: ${d.telefono}`,
    `Email: ${d.email}`,
    d.envio !== "retiro" ? `Dirección: ${d.direccion}, ${d.ciudad} (CP ${d.cp})` : null,
    d.notas ? `Notas: ${d.notas}` : null,
  ];
  return lineas.filter(l => l !== null).join("\n");
}

function confirmarPedido() {
  const t = calcular(co.datos.envio, co.datos.pago);
  const nro = "NU-" + Date.now().toString().slice(-6);
  const url = `https://wa.me/${encodeURIComponent(CONFIG.whatsapp)}?text=${encodeURIComponent(mensajePedido(nro, t))}`;
  $("#coContent").innerHTML = `
    <div class="listo">
      <h2>Último paso, ${esc(co.datos.nombre.split(" ")[0])}</h2>
      <p>Tu pedido <strong>${nro}</strong> por <strong>${money(t.total)}</strong> está listo. Envialo por WhatsApp para confirmarlo: ahí te respondemos con la disponibilidad y cómo pagar.</p>
      <a class="btn btn-verde" id="sendOrder" target="_blank" rel="noopener noreferrer">${ico("whatsapp")}Enviar pedido por WhatsApp</a>
    </div>`;
  const btn = $("#sendOrder");
  btn.href = url;
  btn.focus();
  btn.addEventListener("click", () => {
    co.datos = {}; co.paso = 1;
    state.carrito = []; ponerCupon(null, null); renderCart(); updateBadges();
    $("#couponMsg").textContent = "";
    setTimeout(() => closeAll(), 300);
  }, { once: true });
}

// ---------- Eventos ----------
document.addEventListener("click", e => {
  const en = s => e.target.closest(s);
  let el;
  if ((el = en("[data-fav]"))) return toggleFav(el.dataset.fav);
  if ((el = en("[data-add]"))) return addToCart(el.dataset.add);
  if ((el = en("[data-quick]"))) return openQuick(el.dataset.quick);
  const linea = id => state.carrito.find(x => x.id === id);
  if ((el = en("[data-inc]"))) return setQty(el.dataset.inc, linea(el.dataset.inc).qty + 1);
  if ((el = en("[data-dec]"))) return setQty(el.dataset.dec, linea(el.dataset.dec).qty - 1);
  if ((el = en("[data-remove]"))) return removeLine(el.dataset.remove);
  if ((el = en("[data-close]"))) { closeAll(!el.dataset.goto); if (el.dataset.goto) { soltarHistorial(); irA(el.dataset.goto); } return; }
  if ((el = en("[data-foot]"))) return setFiltro(el.dataset.foot);
  if (en("[data-close-mobile]")) { closeAll(false); return soltarHistorial(); }
  if ((el = en("[data-wa]"))) {
    e.preventDefault();
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hola nuit.! Quiero consultar por un reloj")}`, "_blank", "noopener");
  }
});

$("#luzBtn").addEventListener("click", alternarLuz);
$("#chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) setFiltro(c.dataset.filter); });
$("#sort").addEventListener("change", e => { state.orden = e.target.value; renderGrid(); });
$("#maxPrice").addEventListener("change", e => { state.maxPrecio = Number(e.target.value) || Infinity; renderGrid(); });
$("#cartBtn").addEventListener("click", openCart);
$("#favBtn").addEventListener("click", () => {
  if (!state.favoritos.length) return toast("Todavía no guardaste favoritos");
  setFiltro("favoritos", true);
});
$("#overlay").addEventListener("click", () => closeAll());
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeAll(); }));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if ($(".panel.open")) closeAll(); else if ($("#searchBar").classList.contains("open")) buscador(false);
});
$("#checkoutBtn").addEventListener("click", openCheckout);
$("#couponBtn").addEventListener("click", aplicarCupon);
$("#couponInput").addEventListener("input", () => { $("#couponMsg").textContent = ""; });
$("#couponInput").addEventListener("keydown", e => { if (e.key === "Enter" && !state.cupon) aplicarCupon(); });

function buscador(abrir) {
  const bar = $("#searchBar");
  bar.classList.toggle("open", abrir);
  bar.inert = !abrir;
  $("#searchToggle").setAttribute("aria-expanded", abrir);
  (abrir ? $("#searchInput") : $("#searchToggle")).focus({ preventScroll: true });
}
$("#searchToggle").addEventListener("click", () => buscador(!$("#searchBar").classList.contains("open")));
$("#searchInput").addEventListener("input", e => { state.busqueda = e.target.value.trim(); renderGrid(); });
$("#searchForm").addEventListener("submit", e => { e.preventDefault(); irA("tienda"); });
$("#menuToggle").addEventListener("click", () => openPanel($("#mobileNav")));

$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#nlEmail").value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  $("#nlMsg").textContent = ok ? "" : "Revisá el email: tiene que ser como nombre@correo.com";
  $("#nlEmail").setAttribute("aria-invalid", !ok);
  if (!ok) return $("#nlEmail").focus();
  $("#nlEmail").value = "";
  // No hay servidor que guarde suscripciones: la alta se pide por WhatsApp.
  window.open(`https://wa.me/${encodeURIComponent(CONFIG.whatsapp)}?text=${encodeURIComponent(`Hola nuit.! Quiero sumarme al club nuit. Mi email: ${v}`)}`, "_blank", "noopener,noreferrer");
});

window.addEventListener("scroll", colorBarra, { passive: true });

// ---------- Inicio ----------
$("#year").textContent = new Date().getFullYear();
renderVitrina(); renderGrid(); renderOfertas(); renderFijos(); renderCart(); updateBadges(); colorBarra(); reloj();
function recuperarCupon() {
  const guardado = state.cupon;
  if (guardado) buscarCupon(guardado).catch(() => null).then(datos => { if (state.cupon === guardado) { ponerCupon(guardado, datos); renderCart(); refrescarCompra(); } });
}
recuperarCupon();

// Con la tienda abierta en varias pestañas, todas muestran el mismo carrito
function refrescarCompra() {
  if (!$("#coModal").classList.contains("open") || !$("#coForm")) return;
  if (!state.carrito.length) return closeAll();
  $("#coResumen").innerHTML = resumenHTML();
  if (co.paso === 3) $("#coNext").textContent = textoConfirmar();
}
window.addEventListener("storage", e => {
  if (e.key !== null && !["nuit_cart", "nuit_favs", "nuit_coupon"].includes(e.key)) return;
  state.carrito = cargarCarrito(); state.favoritos = cargarFavoritos();
  const codigo = cargarCupon();
  if (codigo !== state.cupon) { state.cupon = codigo; cupon = null; recuperarCupon(); }
  renderCart(); updateBadges(); refrescarCompra();
  $$("[data-fav]").forEach(b => b.setAttribute("aria-pressed", state.favoritos.includes(b.dataset.fav)));
});
