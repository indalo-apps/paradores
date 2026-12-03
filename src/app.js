// © 2026 Carlos Moreno Otto. Todos los derechos reservados. Mis Paradores.
"use strict";
function tr(es){ return es; }           // el kit común es bilingüe; esta app va solo en español
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
};
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const ordenAZ = (a, b) => a.localeCompare(b, "es", {ignorePunctuation: true, sensitivity: "base"});
const P = PARADORES.sort((a, b) => ordenAZ(a.nom, b.nom));      // datos (se insertan al construir), por orden alfabético de nombre
const PID = Object.fromEntries(P.map(p => [p.id, p]));
const ABIERTOS = P.filter(p => p.abierto && p.espana); // los que cuentan para el total
const TOTAL = ABIERTOS.length;
// Comunidades por orden alfabético, con el nombre corto con el que se busca (Madrid, no «Comunidad de Madrid»)
const CCAA_NOM = {"Comunidad de Madrid": "Madrid", "Comunidad Valenciana": "Valencia", "Región de Murcia": "Murcia", "Islas Baleares": "Baleares"};
const ccNom = c => c === "Portugal" ? "Portugal (otro país)" : CCAA_NOM[c] || c;
const CCAA_ORDEN = ["Galicia","Asturias","Cantabria","País Vasco","Navarra","La Rioja","Aragón","Cataluña","Castilla y León","Comunidad de Madrid","Castilla-La Mancha","Extremadura","Comunidad Valenciana","Región de Murcia","Andalucía","Islas Baleares","Canarias","Ceuta","Melilla","Portugal"].sort((a, b) => (a === "Portugal") - (b === "Portugal") || ordenAZ(ccNom(a), ccNom(b)));   // Portugal no es una comunidad: va al final

/* ---------- Lo guardado ---------- */
const CLAVE = "paradores-v1";
let S = Object.assign({nombre: "Ana", v: {}, quiero: {}, rec: {}}, store.get(CLAVE, {}));
const PREF = Object.assign({letra: "grande", tema: "auto"}, store.get("paradores-pref", {}));
function guardar(){ if (!store.set(CLAVE, S)) aviso("No se ha podido guardar. Puede que el iPhone tenga poco espacio."); }
function guardarPref(){ store.set("paradores-pref", PREF); aplicarPref(); }
function aplicarPref(){
  const r = document.documentElement;
  r.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : "";
  if (PREF.tema === "auto") delete r.dataset.tema; else r.dataset.tema = PREF.tema;
  const oscuro = PREF.tema === "oscuro" || (PREF.tema === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", oscuro ? "#1a1613" : "#7a1f2b"));
}
aplicarPref();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", aplicarPref);

const visitado = p => !!S.v[p.id];
const nVisitados = () => ABIERTOS.filter(visitado).length;
// Pide al iPhone que no borre lo guardado (Safari puede limpiar lo de una web que no está instalada)
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
const CLAVE_COPIA = "paradores-copia";
const ultimaCopia = () => store.get(CLAVE_COPIA, null);
function apuntarCopia(){ store.set(CLAVE_COPIA, {t: Date.now(), n: nVisitados()}); }
function haceFaltaCopia(){
  const n = nVisitados(); if (n < 3) return false;
  const c = ultimaCopia();
  return !c || Date.now() - c.t > 30 * 864e5 || n - (c.n || 0) >= 5;
}
const CORREO = "bufete@abogadosmoreno.com";
function titulo(p){ return /^(Castillo|Casa|Costa)\b/.test(p.nom) ? "Parador " + p.nom : "Parador de " + p.nom; }
function urlGoogleMaps(p){
  const q = p.abierto ? titulo(p) + ", " + p.prov : p.lat + "," + p.lon;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function fechaTexto(f){
  if (!f) return "";
  const [a, m] = f.split("-");
  return m ? MESES[+m - 1] + " de " + a : a;
}
function anioDe(v){ return v && v.f ? +v.f.slice(0, 4) : null; }
function hash(s){ let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
function barajar(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- Fotos de Wikimedia Commons ---------- */
function fotoUrl(f, w){ const e = encodeURIComponent(f.f.replace(/ /g, "_")); return `https://upload.wikimedia.org/wikipedia/commons/thumb/${f.h}/${e}/${w}px-${e}`; }
function fotoPagina(f){ return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.f.replace(/ /g, "_")); }
function credito(f){
  const aut = f.aut === "Paradores de Turismo" ? "Paradores de Turismo" : f.aut;
  return `${f.pie ? esc(f.pie) + ". " : ""}Foto: <a href="${fotoPagina(f)}" target="_blank" rel="noopener">${esc(aut)} · ${esc(f.lic)}</a>, en Wikimedia Commons`;
}
const fotosDel = p => p.fotos.filter(f => !f.pie);    // fotos del propio parador (no las de su pueblo)
function imgFoto(f, w, alt, cls = ""){
  return `<img class="${cls}" src="${fotoUrl(f, w)}" alt="${esc(alt)}" crossorigin="anonymous" loading="lazy" decoding="async" onerror="this.onerror=null;if(this.src.indexOf('/500px-')<0)this.src=this.src.replace(/\\/\\d+px-/,'/500px-')">`;
}

/* ---------- Iconos ---------- */
const IC = {
  ajustes: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>',
  mapa: '<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  libro: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><circle cx="12" cy="8.5" r="2"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  atras: '<path d="m14 5-7 7 7 7"/>',
  foto: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/>',
  pregunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17.2" r=".6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  corazon: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  cartas: '<rect x="3" y="6" width="11" height="14" rx="2"/><path d="M10 6V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  casa: '<path d="M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6"/>',
  der: '<path d="m10 5 7 7-7 7"/>',
  viajes: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/>',
  ruta: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'
};
const ico = (n, extra = "") => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${IC[n]}</svg>`;

/* ---------- Sellos ---------- */
const TIPO_IC = {
  castillo: '<path d="M44 82V58h32v24M44 58v-7h6v7M57 58v-7h6v7M70 58v-7h6v7M55 82v-8a5 5 0 0 1 10 0v8"/>',
  palacio: '<path d="M38 60 60 46l22 14zM40 82h40M46 63v16M55 63v16M65 63v16M74 63v16"/>',
  convento: '<path d="M45 82V60l15-13 15 13v22M60 33v9M55.5 37h9M54 82v-9a6 6 0 0 1 12 0v9"/>',
  monasterio: '<path d="M40 82V64l10-8 10 8M60 82V58l10-9 10 9v24M40 82h40M70 37v8M66.5 40.5h7M65 82v-7a5 5 0 0 1 10 0v7"/>',
  hospital: '<path d="M60 80 43 61a19 19 0 0 1 34 0zM60 80l-9-24M60 80V52M60 80l9-24M60 80l-15-15M60 80l15-15"/>',
  casona: '<path d="M43 82V61l17-13 17 13v21zM55 82v-10h10v10M48 66h6v6h-6zM66 66h6v6h-6z"/>',
  pazo: '<path d="M40 82V62h40v20M38 62l22-12 22 12M54 82v-9a6 6 0 0 1 12 0v9M45 67h5v6h-5zM70 67h5v6h-5zM76 50v-6"/>',
  molino: '<circle cx="60" cy="64" r="14"/><circle cx="60" cy="64" r="3"/><path d="M60 50v28M46 64h28M50 54l20 20M70 54 50 74M44 82h32"/>',
  edificio: '<path d="M42 82V54h36v28M42 54l18-8 18 8M48 82v-8a4 4 0 0 1 8 0v8M64 82v-8a4 4 0 0 1 8 0v8M50 60h4v5h-4zM66 60h4v5h-4z"/>',
  moderno: '<path d="M44 82V52h32v30M40 82h40M50 58h6v5h-6zM64 58h6v5h-6zM50 68h6v5h-6zM64 68h6v5h-6zM57 82v-6h6v6"/>'
};
let selloN = 0;
function sello(p, opts = {}){
  const v = S.v[p.id], hecho = opts.forzar ?? !!v;
  const id = "sa" + (++selloN);
  const nombre = p.nom.toUpperCase();
  const fs = nombre.length > 22 ? 7.4 : nombre.length > 16 ? 8.6 : 10;
  const rot = hecho ? ((hash(p.id) % 17) - 8) : 0;
  const abajo = hecho ? (v && v.f ? fechaTexto(v.f).toUpperCase() : "✓ VISITADO") : (p.abierto ? "" : "PRÓXIMAMENTE");
  const color = hecho ? "var(--tinta-sello)" : "var(--suave)";
  const ft = hecho && opts.foto !== false ? fotosDel(p)[0] : null;   // con sello, el círculo se rellena con la foto del parador
  const insignia = hecho && opts.insignia !== false
    ? `<g aria-hidden="true"><circle cx="98" cy="98" r="15" fill="var(--tinta-sello)" stroke="var(--tarjeta)" stroke-width="3"/><path d="m90.5 98.5 5 5 9.5-10.5" fill="none" stroke="var(--tarjeta)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>` : "";
  const svg = `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(hecho ? "Sello de " + titulo(p) + (v && v.f ? ", " + fechaTexto(v.f) : "") : titulo(p) + ", sin sello")}" class="sello${hecho ? " puesto" : ""}">
    <g transform="rotate(${rot} 60 60)" fill="none" stroke="${color}" ${hecho ? "" : 'opacity=".5"'}>
      ${hecho ? `<circle cx="60" cy="60" r="55" fill="${color}" fill-opacity=".08" stroke="none"/>` : ""}
      <circle cx="60" cy="60" r="55" stroke-width="${hecho ? 4.2 : 1.6}" ${hecho ? "" : 'stroke-dasharray="5 4"'}/>
      <circle cx="60" cy="60" r="45" stroke-width="${hecho ? 1.6 : 1}"/>
      <path id="${id}t" d="${ft ? "M14 60a46 46 0 0 1 92 0" : "M18 60a42 42 0 0 1 84 0"}" stroke="none"/>
      <path id="${id}b" d="${ft ? "M9 60a51 51 0 0 0 102 0" : "M22 62a38 38 0 0 0 76 0"}" stroke="none"/>
      <text font-family="Georgia,serif" font-weight="700" font-size="${ft ? +(fs * .88).toFixed(1) : fs}" letter-spacing=".6" fill="${color}" stroke="none"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(nombre)}</textPath></text>
      ${abajo ? `<text font-family="Georgia,serif" font-size="${ft ? 6.6 : 7.2}" font-weight="700" letter-spacing=".8" fill="${color}" stroke="none"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${esc(abajo)}</textPath></text>` : ""}
      <g class="ic-tipo" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${abajo ? -2 : 2})">${TIPO_IC[p.tipo] || TIPO_IC.moderno}</g>
      <path d="M13 60h5M102 60h5" stroke-width="2"/>
    </g>${insignia}</svg>`;
  if (!ft) return svg;
  // La foto va debajo del anillo, del nombre y de la insignia ✓; si no carga, se ve el dibujo de siempre
  return `<span class="sello-w"><img class="foto-sello" alt="" src="${fotoUrl(ft, 330)}" crossorigin="anonymous" decoding="async" onerror="if(this.src.indexOf('/500px-')<0){this.src=this.src.replace(/\\/\\d+px-/,'/500px-')}else{this.parentNode.classList.add('sin-img')}">${svg}</span>`;
}
// En el pasaporte, «marcando» = un toque pone o quita el sello (sin abrir la ficha)
function selloBoton(p, desde, marcando){
  const v = S.v[p.id], marca = marcando && p.abierto;
  const sd = v && v.f ? fechaTexto(v.f) : (marca && v ? "✓ He estado" : "");
  const at = marca ? `data-marca="${p.id}" aria-pressed="${!!v}"` : `data-ir="#p/${p.id}" data-desde="${desde}"`;
  return `<button type="button" class="sello-btn${v ? " hecho" : ""}${marca ? " marcable" : ""}" data-id="${p.id}" ${at}>${sello(p)}<span class="sn">${esc(p.nom)}</span>${sd ? `<span class="sd">${esc(sd)}</span>` : ""}</button>`;
}

/* ---------- Rutas ---------- */
let desde = store.get("paradores-desde", "#inicio");
const NOMBRE_RUTA = {"#inicio": "Inicio", "#mapa": "Mapa", "#pasaporte": "Pasaporte", "#jugar": "Jugar", "#viajes": "Mis viajes"};
const TABS = [["#inicio", "Inicio", "casa"], ["#pasaporte", "Pasaporte", "libro"], ["#mapa", "Mapa", "mapa"], ["#jugar", "Jugar", "dado"]];
function ruta(){ return location.hash || "#inicio"; }
function ir(h){ if (location.hash === h) render(); else location.hash = h; }
addEventListener("hashchange", render);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ir]");
  if (!b) return;
  if (b.dataset.desde) { desde = b.dataset.desde; store.set("paradores-desde", desde); }
  ir(b.dataset.ir);
});

function cabecera(atras){
  const c = $("#cab");
  if (!atras){
    c.innerHTML = `<span class="marca"><img src="icon-192.png" alt="">Mis Paradores</span><span class="esp"></span>
      <button type="button" class="btn-ajustes" id="abrir-ajustes">${ico("ajustes")}Ajustes</button>`;
  } else {
    c.innerHTML = `<button type="button" class="volver" data-ir="${atras}" aria-label="Volver a ${esc(NOMBRE_RUTA[atras] || "Inicio")}">${ico("atras")}${esc(NOMBRE_RUTA[atras] || "Inicio")}</button><span class="esp"></span>
      <button type="button" class="btn-ajustes" id="abrir-ajustes">${ico("ajustes")}Ajustes</button>`;
  }
  $("#abrir-ajustes").onclick = abrirAjustes;
}
// Barra de abajo: las cuatro secciones siempre a mano
function tabActual(r){
  if (r === "#pasaporte" || r === "#mapa" || r === "#jugar") return r;
  if (r.startsWith("#juego/")) return "#jugar";
  if (r.startsWith("#p/")) return TABS.some(t => t[0] === desde) ? desde : "#inicio";
  return "#inicio";
}
function pintarTabs(actual){
  $("#tabs").innerHTML = TABS.map(([h, t, i]) => `<button type="button" data-ir="${h}"${h === actual ? ' class="act" aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
}
function ajustarCab(){ document.documentElement.style.setProperty("--cab-h", ($("#cab").offsetHeight || 60) + "px"); }
addEventListener("resize", ajustarCab);

let juegoActivo = null;
function render(){
  const r = ruta();
  if (!r.startsWith("#juego/")) juegoActivo = null;
  if (r !== "#pasaporte") modoMarcar = false;
  const m = $("#main");
  selloN = 0;
  if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#pasaporte"){ cabecera(null); pintarPasaporte(m); }
  else if (r === "#jugar"){ cabecera(null); pintarJugar(m); }
  else if (r === "#viajes"){ cabecera("#inicio"); pintarViajes(m); }
  else if (r.startsWith("#juego/")){ cabecera("#jugar"); empezarJuego(m, r.slice(7)); }
  else if (r.startsWith("#p/") && PID[r.slice(3)]){ cabecera(NOMBRE_RUTA[desde] ? desde : "#inicio"); pintarFicha(m, PID[r.slice(3)]); }
  else { cabecera(null); pintarInicio(m); }
  pintarTabs(tabActual(r));
  ajustarCab();
  const h = m.querySelector("h1");
  if (h && !primeraVez){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll: true}); }
  primeraVez = false;
  scrollTo(0, 0);
}
let primeraVez = true, modoMarcar = false;

/* ---------- Inicio ---------- */
function sueno(){
  const faltan = ABIERTOS.filter(p => !visitado(p) && fotosDel(p).length);
  if (!faltan.length) return null;
  const d = new Date(); return faltan[hash(d.toDateString()) % faltan.length];
}
function pintarInicio(m){
  const n = nVisitados(), pct = Math.round(n / TOTAL * 100);
  const ult = Object.entries(S.v).filter(([id]) => PID[id]).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).slice(0, 8).map(([id]) => PID[id]);
  const s = sueno();
  m.innerHTML = `<section class="pantalla">
    <div id="ik-sitio"></div>
    <div class="saludo"><div><h1 class="hola">Hola, ${esc(S.nombre || "Ana")}</h1><p class="sub">Tu pasaporte de Paradores</p></div>
      <img class="logo-mini" src="logo-paradores.svg" alt="Paradores, hoteles y restaurantes, 1928" width="96" height="46"></div>
    <div class="cuenta">
      <svg class="cuenta-sello" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" fill="none" stroke="var(--tinta-sello)" stroke-width="3.2"/><circle cx="60" cy="60" r="45" fill="none" stroke="var(--tinta-sello)" stroke-width="1.2"/>
        <text x="60" y="68" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n > 99 ? 32 : 40}" fill="var(--tinta-sello)">${n}</text></svg>
      <div class="cuenta-t" style="flex:1;min-width:0">
        <b>${n === 0 ? "Aún no hay sellos" : n === 1 ? "Has estado en 1 parador" : `Has estado en ${n} paradores`}</b>
        <span>${n === 0 ? `Marca los ${TOTAL} que conoces.` : n >= TOTAL ? "¡Los tienes todos!" : `de ${TOTAL}. Te faltan ${TOTAL - n}.`}</span>
        <div class="barra" role="img" aria-label="${pct} por ciento"><i style="width:${pct}%"></i></div>
      </div>
    </div>
    <div class="acciones-inicio">
      <button type="button" class="btn btn-1 btn-ancho" id="ini-marcar">⭐ ${n === 0 ? "Poner mi primer sello" : "Poner más sellos"}</button>
      ${n ? `<button type="button" class="btn btn-2 btn-ancho" data-ir="#viajes">${ico("viajes")}Mis viajes</button>` : ""}
    </div>
    ${haceFaltaCopia() ? `<div class="consejo copia"><p><b>Guarda una copia de tus sellos</b><br>${ultimaCopia() ? "Hace tiempo que no haces una." : "Todavía no has hecho ninguna."} Así no se pierden tus recuerdos si cambias de iPhone o se borra la app.</p><button type="button" class="btn btn-1" id="ir-copia">Guardar mis recuerdos</button></div>` : ""}
    ${s ? `<div class="seccion"><h2>Un parador para soñar</h2></div>
      <button type="button" class="sueno" data-ir="#p/${s.id}" data-desde="#inicio">${imgFoto(fotosDel(s)[0], 960, "")}<div><b>${esc(titulo(s))}</b><span>${esc(s.prov)} · ${esc(s.ed)}</span></div></button>
      <p class="cred-sueno">${credito(fotosDel(s)[0])}</p>` : ""}
    ${ult.length ? `<div class="seccion"><h2>Tus últimos sellos</h2></div><div class="fila-sellos">${ult.map(p => selloBoton(p, "#inicio")).join("")}</div>` : ""}
    <div class="pie"><button type="button" id="pie-ajustes">Ajustes · Versión ${VERSION} · Novedades</button></div>
  </section>`;
  $("#pie-ajustes").onclick = abrirAjustes;
  $("#ini-marcar").onclick = () => { modoMarcar = true; ir("#pasaporte"); };
  const bc = $("#ir-copia"); if (bc) bc.onclick = guardarCopia;
}

/* ---------- Pasaporte ---------- */
let filtroPas = "todos", textoPas = "";
const TXT_PAS = " Toca un parador para ver sus fotos y ponerle tu sello.";
function pintarPasaporte(m){
  m.innerHTML = `<section class="pantalla"><h1>Mi pasaporte</h1>
    <p class="sub" id="pas-sub">${nVisitados()} de ${TOTAL} sellos.${modoMarcar ? "" : TXT_PAS}</p>
    ${modoMarcar
      ? `<div class="marcando" role="status"><p><b>Estás poniendo sellos.</b> Toca cada parador en el que has estado; si te equivocas, vuelve a tocarlo. Cuándo fuiste y con quién lo puedes apuntar después, en la ficha de cada uno.</p><button type="button" class="btn btn-1 btn-ancho" id="fin-marcar">✓ Ya he terminado</button></div>`
      : `<button type="button" class="btn btn-1 btn-ancho" id="marcar">⭐ Marcar los que conozco</button><p class="ayuda" style="margin:6px 2px 12px">Toca los paradores en los que has estado, uno detrás de otro.</p>`}
    <div class="filtros" role="group" aria-label="Qué paradores ver">
      <button type="button" data-f="todos">Todos</button><button type="button" data-f="si">Visitados</button><button type="button" data-f="no">Me faltan</button><button type="button" data-f="quiero">Quiero ir</button>
    </div>
    <label class="sr-only" for="buscar-pas">Buscar un parador</label>
    <input id="buscar-pas" class="buscar" type="search" placeholder="Buscar por nombre o provincia…" value="${esc(textoPas)}" autocomplete="off">
    <div id="pas-ir"></div>
    <div id="pas-lista"></div></section>`;
  $$(".filtros button", m).forEach(b => { b.setAttribute("aria-pressed", b.dataset.f === filtroPas); b.onclick = () => { filtroPas = b.dataset.f; $$(".filtros button", m).forEach(x => x.setAttribute("aria-pressed", x === b)); listaPas(); }; });
  $("#buscar-pas").oninput = e => { textoPas = e.target.value; listaPas(); };
  const mk = $("#marcar"); if (mk) mk.onclick = () => { modoMarcar = true; render(); };
  const fm = $("#fin-marcar"); if (fm) fm.onclick = () => { modoMarcar = false; render(); aviso(`Listo: ${nVisitados()} de ${TOTAL} sellos.`); };
  $("#pas-lista").onclick = e => { const b = e.target.closest("[data-marca]"); if (b) marcarRapido(PID[b.dataset.marca]); };
  listaPas();
}
function norm(s){ return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function listaPas(){
  const t = norm(textoPas.trim());
  let L = P.filter(p => filtroPas === "todos" || (filtroPas === "si" ? visitado(p) : filtroPas === "no" ? !visitado(p) && p.abierto : !!S.quiero[p.id]));
  if (t) L = L.filter(p => norm(p.nom + " " + p.prov + " " + p.ccaa + " " + ccNom(p.ccaa)).includes(t));
  const cont = $("#pas-lista");
  // Salto directo a una comunidad
  const grupos = CCAA_ORDEN.map((c, i) => [c, i]).filter(([c]) => L.some(p => p.ccaa === c));
  $("#pas-ir").innerHTML = grupos.length > 1 ? `<label class="campo" for="ir-ccaa"><span>Ir a una comunidad</span><select id="ir-ccaa"><option value="">Elige una comunidad…</option>${grupos.map(([c, i]) => `<option value="${i}">${esc(ccNom(c))}</option>`).join("")}</select></label>` : "";
  const sel = $("#ir-ccaa");
  if (sel) sel.onchange = () => { const g = sel.value && $("#g-" + sel.value); if (g) g.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); sel.value = ""; };
  if (!L.length){ cont.innerHTML = `<p class="vacio">${filtroPas === "quiero" && !t ? "Aún no has marcado ningún parador con «Quiero ir». Puedes hacerlo en la ficha de cada uno." : filtroPas === "si" && !t ? "Aún no hay sellos. Toca «Todos» y marca los paradores en los que has estado." : "No hay ningún parador con ese nombre."}</p>`; return; }
  cont.innerHTML = CCAA_ORDEN.map((c, i) => {
    const g = L.filter(p => p.ccaa === c); if (!g.length) return "";
    const tot = P.filter(p => p.ccaa === c && p.abierto), hechos = tot.filter(visitado).length;
    return `<div class="grupo" id="g-${i}"><h2>${esc(ccNom(c))}</h2><span data-cc="${i}">${hechos} de ${tot.length}</span></div><div class="sellos">${g.map(p => selloBoton(p, "#pasaporte", modoMarcar)).join("")}</div>`;
  }).join("");
}
function actualizarCuentas(){
  const s = $("#pas-sub"); if (s) s.textContent = `${nVisitados()} de ${TOTAL} sellos.` + (modoMarcar ? "" : TXT_PAS);
  $$("#pas-lista .grupo span[data-cc]").forEach(e => { const tot = P.filter(p => p.ccaa === CCAA_ORDEN[+e.dataset.cc] && p.abierto); e.textContent = `${tot.filter(visitado).length} de ${tot.length}`; });
}
// Un toque pone o quita el sello. Si ya tiene cosas apuntadas, antes se pregunta.
function marcarRapido(p){
  const v = S.v[p.id];
  // «Deshacer»: vuelve a dejar el sello como estaba (con todo lo que tenía apuntado)
  const deshacer = () => {
    if (v) S.v[p.id] = v; else delete S.v[p.id];
    guardar(); refrescarMarca(p);
    aviso(v ? `Sello recuperado en ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.` : `Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`);
  };
  if (v && (v.f || v.con || v.nota)){
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { delete S.v[p.id]; guardar(); cerrarVentana(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}.`, deshacer); };
    return;
  }
  if (v){ delete S.v[p.id]; guardar(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`, deshacer); return; }
  S.v[p.id] = {f: "", con: "", nota: "", t: Date.now()};
  guardar(); refrescarMarca(p, true);
  aviso(`¡Sello puesto en ${p.nom}! Llevas ${nVisitados()} de ${TOTAL}.`, deshacer);
  if (navigator.vibrate) navigator.vibrate(20);
}
function refrescarMarca(p, nuevo){
  const b = $(`.sello-btn[data-id="${p.id}"]`);
  if (b){
    b.outerHTML = selloBoton(p, "#pasaporte", true);
    const nb = $(`.sello-btn[data-id="${p.id}"]`);
    if (nb){ if (nuevo) nb.classList.add("recien"); nb.focus({preventScroll: true}); }
  }
  actualizarCuentas();
}

/* ---------- Mis viajes (recuerdos para repasar o imprimir) ---------- */
async function pintarViajes(m){
  const vis = Object.entries(S.v).filter(([id]) => PID[id]).map(([id, v]) => ({p: PID[id], v}));
  const anio = x => x.v.f ? +x.v.f.slice(0, 4) : 0, mes = x => x.v.f && x.v.f.length === 7 ? +x.v.f.slice(5) : 0;
  vis.sort((a, b) => anio(b) - anio(a) || mes(b) - mes(a) || (b.v.t || 0) - (a.v.t || 0));
  if (!vis.length){
    m.innerHTML = `<section class="pantalla"><h1>Mis viajes</h1><p class="vacio">Aún no hay viajes. Cuando pongas tus primeros sellos, aquí verás tus paradores ordenados por fecha.</p>
      <button type="button" class="btn btn-1 btn-ancho" id="v-marcar">⭐ Poner mis sellos</button></section>`;
    $("#v-marcar").onclick = () => { modoMarcar = true; ir("#pasaporte"); };
    return;
  }
  const ccaas = new Set(vis.filter(x => x.p.espana).map(x => x.p.ccaa)).size;
  const grupos = []; for (const x of vis){ const a = anio(x); if (!grupos.length || grupos[grupos.length - 1][0] !== a) grupos.push([a, []]); grupos[grupos.length - 1][1].push(x); }
  m.innerHTML = `<section class="pantalla"><h1>Mis viajes</h1>
    <p class="sub">${vis.length === 1 ? "1 parador" : vis.length + " paradores"}${ccaas > 1 ? ` en ${ccaas} comunidades` : ""}. Toca uno para ver o cambiar lo que apuntaste.</p>
    <div class="acciones no-imprimir"><button type="button" class="btn btn-2" id="v-imprimir">🖨️ Imprimir o guardar en PDF</button></div>
    <div id="viajes-lista">${grupos.map(([a, L]) => `<div class="grupo"><h2>${a ? a : "Sin fecha"}</h2><span>${L.length === 1 ? "1 parador" : L.length + " paradores"}</span></div>
      <ul class="lista">${L.map(({p, v}) => `<li><button type="button" class="viaje" data-id="${p.id}" data-ir="#p/${p.id}" data-desde="#viajes"><span class="mini">${sello(p, {insignia: false})}</span>
        <span class="vi-t"><b>${esc(titulo(p))}</b><span class="vi-s">${esc(p.prov)}${v.f ? " · " + esc(fechaTexto(v.f)) : ""}${v.con ? " · con " + esc(v.con) : ""}</span>${v.nota ? `<span class="vi-n">«${esc(v.nota)}»</span>` : ""}</span></button></li>`).join("")}</ul>`).join("")}</div></section>`;
  $("#v-imprimir").onclick = () => window.print();
  // Si tienes una foto tuya de ese parador, se ve al lado
  try {
    const todas = (await todasFotos()).filter(f => f.b instanceof Blob && f.b.size > 0);
    if (ruta() !== "#viajes" || !$("#viajes-lista")) return;
    urls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const primera = new Map(); todas.forEach(f => { if (!primera.has(f.pid)) primera.set(f.pid, f); });
    $$(".viaje", m).forEach(b => { const f = primera.get(b.dataset.id); if (!f) return; const u = URL.createObjectURL(f.b); urls.push(u); b.insertAdjacentHTML("beforeend", `<img class="vi-f" src="${u}" alt="">`); });
  } catch(e){}
}

/* ---------- Mapa ---------- */
let VB = null;
function pintarMapa(m){
  const n = nVisitados();
  m.innerHTML = `<section class="pantalla"><h1>Mi mapa</h1>
    <p class="sub">${n ? `Los puntos con ✓ son los ${n} que tienen tu sello.` : "Los que tengan tu sello llevarán ✓."} Toca un punto para abrir el parador.</p>
    <label class="campo campo-zona" for="mapa-zona"><span>Ver una zona</span><select id="mapa-zona"><option value="">Toda España</option>${CCAA_ORDEN.filter(c => P.some(p => p.ccaa === c && p.x != null)).map(c => `<option value="${esc(c)}">${esc(ccNom(c))}</option>`).join("")}</select></label>
    <div class="mapa-caja" id="mapa-caja">
      <svg id="mapa-svg" viewBox="0 0 ${MAPA.W} ${MAPA.H}" role="img" aria-label="Mapa de España con los paradores. Debajo está la misma lista por comunidades.">
        <path class="m-tierra" d="${MAPA.tierra}"/><path class="m-ccaa" d="${MAPA.ccaa}"/><path class="m-marco" d="${MAPA.marco}"/>
        <g id="m-puntos"></g></svg>
      <div class="mapa-zoom"><button type="button" id="z-mas" aria-label="Acercar">+</button><button type="button" id="z-menos" aria-label="Alejar">−</button><button type="button" id="z-todo" aria-label="Ver toda España">⤢</button></div>
    </div>
    <div class="leyenda">
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="var(--vino-fondo)"/><path d="m6.5 11 3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Con sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="var(--tarjeta)" stroke="var(--suave)" stroke-width="2.2"/></svg>Sin sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none" stroke="var(--oro)" stroke-width="2" stroke-dasharray="2 2"/></svg>Aún sin abrir</span>
    </div>
    <h2 style="margin-top:18px">Por comunidades</h2>
    <div id="mapa-lista">${CCAA_ORDEN.map(c => { const g = P.filter(p => p.ccaa === c); if (!g.length) return "";
      return `<div class="grupo"><h3>${esc(ccNom(c))}</h3><span>${g.filter(visitado).length} de ${g.filter(p => p.abierto).length}</span></div><ul class="lista">${g.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#mapa"><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : ""}</span></span></button></li>`).join("")}</ul>`; }).join("")}</div>
  </section>`;
  VB = store.get("paradores-vb", null) || [0, 0, MAPA.W, MAPA.H];
  puntosMapa(); gestosMapa();
}
function escalaPx(){ const svg = $("#mapa-svg"); return svg.clientWidth / VB[2]; }
const escalaPunto = () => PREF.letra === "muy" ? 1.25 : 1;
function puntosMapa(){
  const svg = $("#mapa-svg"); if (!svg) return;
  svg.setAttribute("viewBox", VB.join(" "));
  const k = escalaPx() || 0.4, ms = escalaPunto(), r = 8.5 * ms / k, rv = 12 * ms / k;
  const orden = P.slice().sort((a, b) => visitado(a) - visitado(b));
  const nombres = VB[2] <= MAPA.W / 2.8;                          // con el mapa muy acercado, se ponen los nombres
  const dentro = p => p.x > VB[0] - 20 && p.x < VB[0] + VB[2] + 20 && p.y > VB[1] - 20 && p.y < VB[1] + VB[3] + 20;
  $("#m-puntos").innerHTML = orden.map(p => {
    const v = visitado(p), rr = v ? rv : r;
    const chk = v ? `<path d="M${p.x - rr * .45} ${p.y} l${rr * .3} ${rr * .32} l${rr * .55} -${rr * .6}" style="stroke-width:${2.4 / k}"/>` : "";
    return `<g class="m-p${v ? " v" : ""}${p.abierto ? "" : " n"}"><circle class="f" cx="${p.x}" cy="${p.y}" r="${rr}" style="stroke-width:${(v ? 1.5 : 2) / k}"/>${chk}</g>`;
  }).join("") + (nombres ? orden.filter(dentro).map(p => `<text class="m-t" x="${p.x + (visitado(p) ? rv : r) + 3 / k}" y="${p.y + 4.5 / k}" font-size="${13 * ms / k}" stroke-width="${3.5 / k}" aria-hidden="true">${esc(p.nom)}</text>`).join("") : "");
}
function gestosMapa(){
  const caja = $("#mapa-caja"), svg = $("#mapa-svg");
  const pts = new Map(); let mov = 0, pinch = null;
  const aSvg = (cx, cy) => { const b = svg.getBoundingClientRect(); return [VB[0] + (cx - b.left) / b.width * VB[2], VB[1] + (cy - b.top) / b.height * VB[3]]; };
  function limitar(){
    const minW = MAPA.W / 6; VB[2] = Math.min(MAPA.W, Math.max(minW, VB[2])); VB[3] = VB[2] * MAPA.H / MAPA.W;
    VB[0] = Math.min(MAPA.W - VB[2], Math.max(0, VB[0])); VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1]));
    store.set("paradores-vb", VB); puntosMapa();
  }
  function zoom(f, cx, cy){ const [x, y] = cx == null ? [VB[0] + VB[2] / 2, VB[1] + VB[3] / 2] : aSvg(cx, cy);
    const nw = VB[2] / f, nh = nw * MAPA.H / MAPA.W; VB = [x - (x - VB[0]) / f, y - (y - VB[1]) / f, nw, nh]; limitar(); }
  function zona(c){                                                 // acerca el mapa a una comunidad
    const L = P.filter(p => p.ccaa === c && p.x != null);
    if (!L.length){ VB = [0, 0, MAPA.W, MAPA.H]; return limitar(); }
    const xs = L.map(p => p.x), ys = L.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const w = Math.max((x1 - x0) * 1.5 + 90, ((y1 - y0) * 1.5 + 90) * MAPA.W / MAPA.H, MAPA.W / 6), h = w * MAPA.H / MAPA.W;
    VB = [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h]; limitar();
  }
  $("#mapa-zona").onchange = e => zona(e.target.value);
  $("#z-mas").onclick = () => zoom(1.6); $("#z-menos").onclick = () => zoom(1 / 1.6); $("#z-todo").onclick = () => { VB = [0, 0, MAPA.W, MAPA.H]; $("#mapa-zona").value = ""; limitar(); };
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); mov = 0;
    if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), vb: VB.slice(), c: aSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)}; } });
  svg.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch){
      const [a, b] = [...pts.values()]; const f = Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d;
      const nw = pinch.vb[2] / f; VB = [pinch.c[0] - (pinch.c[0] - pinch.vb[0]) / f, pinch.c[1] - (pinch.c[1] - pinch.vb[1]) / f, nw, nw * MAPA.H / MAPA.W]; mov = 99; limitar(); return;
    }
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; mov += Math.abs(dx) + Math.abs(dy);
    if (mov > 8){ const k = escalaPx(); VB[0] -= dx / k; VB[1] -= dy / k; limitar(); }
  });
  const fin = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (e.type === "pointerup" && mov <= 8 && pts.size === 0){
      const [x, y] = aSvg(e.clientX, e.clientY), k = escalaPx(), rad = 30 * escalaPunto() / k;
      const cerca = P.map(p => [p, Math.hypot(p.x - x, p.y - y)]).filter(([, d]) => d < rad).sort((a, b) => a[1] - b[1]).map(([p]) => p);
      if (cerca.length === 1){ desde = "#mapa"; store.set("paradores-desde", desde); ir("#p/" + cerca[0].id); }
      else if (cerca.length > 1) elegirCerca(cerca.slice(0, 8));
    }
  };
  svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  svg.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, {passive: false});
  addEventListener("resize", puntosMapa);
}
function elegirCerca(L){
  ventana(`<h2>¿Cuál de estos?</h2><p class="sub">En ese sitio hay varios paradores juntos.</p>
    <ul class="lista">${L.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#mapa" data-cierra><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : ""}</span></span></button></li>`).join("")}</ul>`, "Paradores cercanos");
}

/* ---------- Ficha ---------- */
function pintarFicha(m, p){
  const v = S.v[p.id], fs = p.fotos;
  m.innerHTML = `<section class="pantalla">
    <h1 class="ficha-tit">${esc(titulo(p))}</h1>
    <p class="sub">${esc(p.prov)}${ccNom(p.ccaa) !== p.prov ? " · " + esc(ccNom(p.ccaa)) : ""}</p>
    ${fs.length ? `<div class="fotos" id="fotos" tabindex="0" role="group" aria-label="Fotos del parador">${fs.map((f, i) => `<figure><button type="button" class="foto-btn" data-i="${i}" aria-label="Ver la foto ${i + 1} de ${fs.length} a pantalla completa">${imgFoto(f, 960, f.pie ? f.pie : `Foto ${i + 1} de ${fs.length} del ${titulo(p)}`)}</button><figcaption>${credito(f)}</figcaption></figure>`).join("")}</div>
      ${fs.length > 1 ? `<div class="gal-nav"><button type="button" class="btn btn-2 btn-p" id="f-ant">${ico("atras")}Anterior</button><span id="f-cuenta" aria-live="polite">Foto 1 de ${fs.length}</span><button type="button" class="btn btn-2 btn-p" id="f-sig">Siguiente${ico("der")}</button></div>` : `<p class="ayuda" style="margin-top:6px">Toca la foto para verla grande.</p>`}`
      : `<div class="sin-foto"><div>${sello(p, {forzar: false})}<p>Todavía no hay fotos libres de este parador. Puedes ver las suyas en la web de Paradores.</p></div></div>`}
    <dl class="datos"><dt>Edificio</dt><dd>${esc(p.ed)}</dd>
      <dt>${p.abierto ? "Parador desde" : "Apertura"}</dt><dd>${p.abierto ? p.anio : "Aún no ha abierto"}</dd></dl>
    ${p.hist ? `<div class="caja historia"><h2>Su historia</h2><p>${esc(p.hist.t)}</p><p class="ayuda">Resumen de lo que cuenta Paradores de Turismo en <a href="${esc(p.hist.f)}" target="_blank" rel="noopener">su web oficial</a><span class="sr-only"> (se abre fuera de la app)</span>.</p></div>` : ""}
    <div class="caja" id="caja-visita"></div>
    <div class="caja"><h2>Mis fotos</h2><div id="mis-fotos" class="mis-fotos"></div>
      <label class="btn btn-2 btn-ancho" for="subir-fotos">${ico("foto")}Añadir fotos mías</label>
      <input id="subir-fotos" type="file" accept="image/*" multiple class="sr-only">
      <p class="ayuda">Se guardan solo en este iPhone. Haz de vez en cuando una copia en Ajustes.</p></div>
    <div class="enlaces">
      <button type="button" class="btn btn-2" id="quiero" aria-pressed="${!!S.quiero[p.id]}">${ico("corazon")}${S.quiero[p.id] ? "✓ En «Quiero ir»" : "Quiero ir"}</button>
      ${p.web ? `<a class="btn btn-3" href="https://paradores.es/es/${p.web}" target="_blank" rel="noopener">${ico("web")}Ver en la web de Paradores<span class="sr-only"> (se abre fuera de la app)</span></a>` : ""}
      <a class="btn btn-3" href="https://maps.apple.com/?q=${encodeURIComponent(titulo(p))}&ll=${p.lat},${p.lon}" target="_blank" rel="noopener">${ico("ruta")}Cómo llegar<span class="sr-only"> (abre Mapas)</span></a>
      <a class="btn btn-3" href="${urlGoogleMaps(p)}" target="_blank" rel="noopener">${ico("ruta")}Ver en Google Maps<span class="sr-only"> (se abre fuera de la app)</span></a>
    </div>
  </section>`;
  cajaVisita(p);
  pintarMisFotos(p);
  galeria(p);
  $("#subir-fotos").onchange = e => subirFotos(p, e.target.files);
  $("#quiero").onclick = () => { if (S.quiero[p.id]) delete S.quiero[p.id]; else S.quiero[p.id] = 1; guardar();
    const b = $("#quiero"); b.setAttribute("aria-pressed", !!S.quiero[p.id]); b.innerHTML = ico("corazon") + (S.quiero[p.id] ? "✓ En «Quiero ir»" : "Quiero ir"); };
}
function galeria(p){
  const g = $("#fotos"); if (!g) return;
  $$(".foto-btn", g).forEach(b => b.onclick = () => verFoto(p, +b.dataset.i));
  const fig = $$("figure", g), n = fig.length;
  const actual = () => { const c = g.getBoundingClientRect(); let mejor = 0, d0 = 1e9;
    fig.forEach((f, i) => { const r = f.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - (c.left + c.width / 2)); if (d < d0){ d0 = d; mejor = i; } }); return mejor; };
  const ver = i => { const f = fig[Math.max(0, Math.min(n - 1, i))]; g.scrollTo({left: f.offsetLeft - (g.clientWidth - f.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };
  const cuenta = $("#f-cuenta"); if (!cuenta) return;
  let t = null;
  g.addEventListener("scroll", () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { cuenta.textContent = `Foto ${actual() + 1} de ${n}`; }); }, {passive: true});
  $("#f-ant").onclick = () => ver(actual() - 1);
  $("#f-sig").onclick = () => ver(actual() + 1);
}
function verFoto(p, i){
  const fs = p.fotos, f = fs[i], n = fs.length;
  ventana(`<h2>${esc(titulo(p))}</h2>
    <img class="foto-grande" src="${fotoUrl(f, 960)}" alt="${esc(f.pie ? f.pie : `Foto ${i + 1} de ${n} del ${titulo(p)}`)}" crossorigin="anonymous">
    <p class="q-cred">${credito(f)}</p>
    <div class="gal-nav">${n > 1 ? `<button type="button" class="btn btn-2 btn-p" id="v-ant">${ico("atras")}Anterior</button><span>Foto ${i + 1} de ${n}</span><button type="button" class="btn btn-2 btn-p" id="v-sig">Siguiente${ico("der")}</button>` : ""}</div>
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Cerrar</button></div>`, "Foto a pantalla completa");
  if (n > 1){ $("#v-ant").onclick = () => verFoto(p, (i + n - 1) % n); $("#v-sig").onclick = () => verFoto(p, (i + 1) % n); }
}
function cajaVisita(p){
  const c = $("#caja-visita"), v = S.v[p.id];
  if (!p.abierto && !v){ c.innerHTML = `<h2>Mi sello</h2><p>Este parador todavía no ha abierto. Cuando abra, podrás poner aquí tu sello.</p>`; return; }
  if (!v){
    c.innerHTML = `<h2>Mi sello</h2><p>¿Has estado aquí? Pon tu sello y apunta cuándo fuiste y con quién.</p>
      <button type="button" class="btn btn-1 btn-ancho" id="poner">⭐ He estado aquí</button>`;
    $("#poner").onclick = () => formVisita(p);
    return;
  }
  c.innerHTML = `<h2>Mi sello</h2><div class="visita">${sello(p)}<div>
      <p><b>${v.f ? "Fui en " + esc(fechaTexto(v.f)) : "✓ He estado aquí"}</b></p>
      ${v.con ? `<p>Con ${esc(v.con)}</p>` : ""}</div></div>
    ${v.nota ? `<p class="nota">«${esc(v.nota)}»</p>` : ""}
    <div class="acciones"><button type="button" class="btn btn-2" id="editar">Cambiar lo apuntado</button></div>`;
  $("#editar").onclick = () => formVisita(p);
}
function formVisita(p){
  const v = S.v[p.id] || {}, [a, mm] = (v.f || "").split("-");
  const hoy = new Date().getFullYear();
  const anios = []; for (let y = hoy; y >= 1940; y--) anios.push(y);
  const conAntes = [...new Set(Object.values(S.v).map(x => x.con).filter(Boolean))];
  ventana(`<h2>${v.t ? "Cambiar lo apuntado" : "Poner el sello"}</h2><p class="sub">${esc(titulo(p))}</p>
    <form id="f-visita">
      <div class="dos">
        <label class="campo"><span>Año</span><select id="fv-a"><option value="">No sé</option>${anios.map(y => `<option ${String(y) === a ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        <label class="campo"><span>Mes</span><select id="fv-m"><option value="">—</option>${MESES.map((x, i) => `<option value="${String(i + 1).padStart(2, "0")}" ${mm && +mm === i + 1 ? "selected" : ""}>${x}</option>`).join("")}</select></label>
      </div>
      <label class="campo"><span>¿Con quién fuiste?</span><input id="fv-con" list="fv-con-l" value="${esc(v.con || "")}" placeholder="Por ejemplo: con Juan" autocomplete="off">
        <datalist id="fv-con-l">${conAntes.map(x => `<option value="${esc(x)}">`).join("")}</datalist></label>
      <label class="campo"><span>¿Qué recuerdas?</span><textarea id="fv-nota" placeholder="La habitación, una comida, un paseo…">${esc(v.nota || "")}</textarea></label>
      <p class="ayuda">Todo es opcional. Lo puedes cambiar cuando quieras.</p>
      <div class="acciones"><button type="submit" class="btn btn-1">${v.t ? "Guardar" : "⭐ Poner el sello"}</button>
        ${v.t ? `<button type="button" class="btn btn-3" id="fv-quitar">Quitar el sello</button>` : ""}</div>
    </form>`, v.t ? "Cambiar lo apuntado" : "Poner el sello");
  $("#f-visita").onsubmit = e => {
    e.preventDefault();
    const an = $("#fv-a").value, me = $("#fv-m").value;
    const nuevo = !S.v[p.id];
    S.v[p.id] = {f: an ? (me ? an + "-" + me : an) : "", con: $("#fv-con").value.trim(), nota: $("#fv-nota").value.trim(), t: v.t || Date.now()};
    guardar(); cerrarVentana(); cajaVisita(p);
    if (nuevo) estampar(p);
  };
  const q = $("#fv-quitar");
  if (q) q.onclick = () => {
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { delete S.v[p.id]; guardar(); cerrarVentana(); cajaVisita(p); aviso("Sello quitado."); };
  };
}
function estampar(p){
  const n = nVisitados(), reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frase = n >= TOTAL ? "¡Los tienes todos!" : n === 1 ? "¡Tu primer sello!" : n % 10 === 0 ? `¡Ya son ${n} paradores!` : `Llevas ${n} de ${TOTAL}`;
  const d = document.createElement("div"); d.className = "estampa"; d.innerHTML = `<div class="est-c">${sello(p)}<p>${esc(frase)}</p></div>`; d.setAttribute("aria-hidden", "true");
  document.body.appendChild(d);
  aviso(`¡Sello puesto! Ya llevas ${n} de ${TOTAL}.`);
  if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
  setTimeout(() => d.remove(), reducido ? 1300 : 1900);
}

/* ---------- Mis fotos (IndexedDB, solo en este aparato) ---------- */
let dbP = null;
function db(){
  if (dbP) return dbP;
  dbP = new Promise((ok, ko) => { const r = indexedDB.open("paradores", 1);
    r.onupgradeneeded = () => { const s = r.result.createObjectStore("fotos", {keyPath: "k", autoIncrement: true}); s.createIndex("pid", "pid"); };
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  return dbP;
}
async function fotosDe(pid){ const d = await db(); return new Promise(ok => { const r = d.transaction("fotos").objectStore("fotos").index("pid").getAll(pid); r.onsuccess = () => ok(r.result || []); r.onerror = () => ok([]); }); }
async function todasFotos(){ const d = await db(); return new Promise(ok => { const r = d.transaction("fotos").objectStore("fotos").getAll(); r.onsuccess = () => ok(r.result || []); r.onerror = () => ok([]); }); }
async function ponerFoto(o){ const d = await db(); return new Promise((ok, ko) => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").add(o); t.oncomplete = ok; t.onerror = () => ko(t.error); }); }
async function borrarFoto(k){ const d = await db(); return new Promise(ok => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").delete(k); t.oncomplete = ok; }); }
async function borrarTodasFotos(){ const d = await db(); return new Promise(ok => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").clear(); t.oncomplete = ok; }); }
async function reducir(file){
  let bmp; try { bmp = await createImageBitmap(file, {imageOrientation: "from-image"}); } catch(e){ bmp = await createImageBitmap(file); }
  try {
    for (const lado of [1600, 1200, 800]){                 // si el iPhone no puede con 1600, prueba más pequeño
      const k = Math.min(1, lado / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
      const g = c.getContext("2d"); if (!g) continue;
      g.drawImage(bmp, 0, 0, c.width, c.height);
      const b = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.85));
      c.width = c.height = 1;                                // libera memoria
      if (b && b.size > 0) return b;
    }
  } finally { if (bmp.close) bmp.close(); }
  throw new Error("No se pudo reducir la foto");
}
let subiendo = false, copiando = false;
async function subirFotos(p, files){
  if (!files || !files.length) return;
  subiendo = true; aviso("Guardando fotos…");
  let n = 0, mal = 0;
  try {
    for (const f of files){ try { const b = await reducir(f); await ponerFoto({pid: p.id, b, fecha: Date.now()}); n++; } catch(e){ mal++; } }
  } finally { subiendo = false; }
  aviso(!n ? "No se ha podido guardar la foto." : (n === 1 ? "Foto guardada." : n + " fotos guardadas.") + (mal ? ` ${mal} no se ${mal === 1 ? "pudo" : "pudieron"} guardar.` : ""));
  $("#subir-fotos").value = ""; pintarMisFotos(p);
}
const urls = [];
async function pintarMisFotos(p){
  const c = $("#mis-fotos"); if (!c) return;
  urls.splice(0).forEach(u => URL.revokeObjectURL(u));
  const todas = await fotosDe(p.id), L = todas.filter(f => f.b instanceof Blob && f.b.size > 0);
  todas.filter(f => !L.includes(f)).forEach(f => borrarFoto(f.k));   // una foto estropeada no debe romper la galería
  if (!L.length){ c.innerHTML = `<p class="ayuda" style="grid-column:1/-1">Aún no has añadido fotos tuyas de este parador.</p>`; return; }
  c.innerHTML = L.map((f, i) => { const u = URL.createObjectURL(f.b); urls.push(u); return `<button type="button" data-k="${f.k}" aria-label="Ver tu foto ${i + 1}"><img src="${u}" alt=""></button>`; }).join("");
  $$("button", c).forEach((b, i) => b.onclick = () => {
    ventana(`<h2>Tu foto</h2><img class="foto-grande" src="${urls[i]}" alt="Tu foto ${i + 1} del ${esc(titulo(p))}">
      <div class="acciones"><button type="button" class="btn btn-2" data-cierra>Cerrar</button><button type="button" class="btn btn-3" id="borra-foto">Borrar esta foto</button></div>`, "Tu foto");
    $("#borra-foto").onclick = async () => { await borrarFoto(+b.dataset.k); cerrarVentana(); aviso("Foto borrada."); pintarMisFotos(p); };
  });
}

/* ---------- Ventanas ---------- */
let focoAntes = null;
function ventana(html, etiqueta){
  cerrarVentana(true);
  focoAntes = document.activeElement;
  const d = document.createElement("div"); d.className = "dlg"; d.id = "dlg";
  d.innerHTML = `<div class="dlg-c" role="dialog" aria-modal="true" aria-label="${esc(etiqueta || "Ventana")}"><button type="button" class="dlg-x" data-cierra aria-label="Cerrar">✕</button>${html}</div>`;
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cierra]")) cerrarVentana(); });
  document.body.appendChild(d);
  document.body.style.overflow = "hidden";
  const c = $(".dlg-c", d), primero = c.querySelector("h2");
  if (primero){ primero.tabIndex = -1; primero.focus(); }
  // arrastrar hacia abajo para cerrar
  let y0 = null;
  c.addEventListener("touchstart", e => { y0 = c.scrollTop <= 0 ? e.touches[0].clientY : null; }, {passive: true});
  c.addEventListener("touchend", e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) cerrarVentana(); y0 = null; }, {passive: true});
  return d;
}
function cerrarVentana(sinFoco){
  const d = $("#dlg"); if (!d) return;
  d.remove(); document.body.style.overflow = "";
  if (!sinFoco && focoAntes && focoAntes.isConnected) focoAntes.focus();
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#dlg")) cerrarVentana();
  if (e.key === "Tab" && $("#dlg")){ const f = $$('#dlg button, #dlg a[href], #dlg input, #dlg select, #dlg textarea, #dlg [tabindex="0"]').filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); } }
});
let tAviso = null;
// Aviso breve abajo. Con «deshacer», lleva un botón «Deshacer» y dura más (8 s) para que dé tiempo a tocarlo.
function aviso(t, deshacer){
  const a = $("#aviso-vivo"); a.textContent = ""; a.hidden = false; clearTimeout(tAviso);
  const s = document.createElement("span"); s.className = "aviso-t"; s.textContent = t; a.appendChild(s);
  if (deshacer){
    const b = document.createElement("button"); b.type = "button"; b.className = "ik-nueva-si"; b.id = "aviso-deshacer"; b.textContent = "Deshacer";
    b.setAttribute("aria-label", "Deshacer el último cambio");
    b.onclick = () => { clearTimeout(tAviso); a.hidden = true; deshacer(); };
    a.appendChild(b);
  }
  tAviso = setTimeout(() => a.hidden = true, deshacer ? 8000 : 3500);
}

/* ---------- Juegos ---------- */
const JUEGOS = {
  foto: {nombre: "¿Qué parador es?", desc: "Mira la foto y elige su nombre", ic: "foto"},
  donde: {nombre: "¿Dónde está?", desc: "Adivina la provincia de cada parador", ic: "pin"},
  recuerdos: {nombre: "¿Te acuerdas?", desc: "Preguntas sobre tus propios viajes", ic: "corazon"},
  parejas: {nombre: "Parejas", desc: "Junta cada foto con su nombre", ic: "cartas"}
};
function preguntasRecuerdos(){
  const vis = Object.keys(S.v).filter(id => PID[id]).map(id => PID[id]);
  const Q = [];
  const noVis = ABIERTOS.filter(p => !visitado(p));
  for (const p of barajar(vis).slice(0, 4)){
    if (noVis.length >= 3) Q.push({t: "¿En cuál de estos paradores has estado?", ok: titulo(p), op: [titulo(p), ...barajar(noVis).slice(0, 3).map(titulo)], sub: "Solo uno tiene tu sello.", pid: p.id});
  }
  for (const p of vis){
    const a = anioDe(S.v[p.id]);
    if (a){ const otros = barajar([-6, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(d => a + d).filter(y => y <= new Date().getFullYear() && y >= p.anio)).slice(0, 3);
      if (otros.length >= 2) Q.push({t: `¿En qué año fuiste al ${titulo(p)}?`, ok: String(a), op: [String(a), ...otros.map(String)], pid: p.id}); }
  }
  const cons = [...new Set(vis.map(p => S.v[p.id].con).filter(Boolean))];
  if (cons.length >= 2) for (const p of vis.filter(p => S.v[p.id].con)){
    Q.push({t: `¿Con quién fuiste al ${titulo(p)}?`, ok: S.v[p.id].con, op: [S.v[p.id].con, ...barajar(cons.filter(c => c !== S.v[p.id].con)).slice(0, 3)], pid: p.id});
  }
  const fech = vis.filter(p => S.v[p.id].f), vistas = new Set();
  let nAntes = 0;
  for (let i = 0; i < 16 && nAntes < 4 && fech.length >= 2; i++){
    const [x, y] = barajar(fech), fx = S.v[x.id].f, fy = S.v[y.id].f, k = [x.id, y.id].sort().join("|");
    if (vistas.has(k)) continue; vistas.add(k);
    // el orden está claro si son años distintos o, en el mismo año, los dos tienen mes y es distinto
    const claro = fx.slice(0, 4) !== fy.slice(0, 4) || (fx.length === 7 && fy.length === 7 && fx !== fy);
    if (!claro) continue;
    const pri = fx < fy ? x : y; nAntes++;
    Q.push({t: "¿A cuál de estos dos fuiste antes?", ok: titulo(pri), op: [titulo(x), titulo(y)], pid: pri.id});
  }
  return barajar(Q).slice(0, 10).map(q => Object.assign(q, {op: barajar([...new Set(q.op)])}));
}
function pintarJugar(m){
  const nsellos = Object.keys(S.v).filter(id => PID[id]).length;
  m.innerHTML = `<section class="pantalla"><h1>Jugar</h1><p class="sub">Sin prisas: no hay reloj. Elige un juego.</p>
    <div class="juegos">${Object.entries(JUEGOS).map(([k, j]) => {
      const bloq = k === "recuerdos" && nsellos < 3, falta = 3 - nsellos;
      const rec = S.rec[k];
      return `<button type="button" class="juego-card" data-ir="#juego/${k}" ${bloq ? 'aria-disabled="true"' : ""}><span class="jc-ic">${ico(j.ic)}</span><span><b>${j.nombre}</b><span>${bloq ? `Te ${falta === 1 ? "falta 1 sello" : "faltan " + falta + " sellos"} para jugar a este. Cuantos más datos apuntes (fecha, con quién fuiste), mejores preguntas.` : j.desc}</span>${rec ? `<span>Tu mejor resultado: ${esc(rec)}</span>` : ""}</span></button>${bloq ? `<button type="button" class="btn btn-1 btn-ancho" id="j-poner">⭐ Poner sellos</button>` : ""}`;
    }).join("")}</div></section>`;
  $$('.juego-card[aria-disabled="true"]', m).forEach(b => b.addEventListener("click", e => { e.stopImmediatePropagation(); aviso("Primero pon al menos 3 sellos en tu pasaporte."); }, true));
  const jp = $("#j-poner"); if (jp) jp.onclick = () => { modoMarcar = true; ir("#pasaporte"); };
}
function preguntasFoto(){
  const pool = barajar(ABIERTOS.filter(p => fotosDel(p).length));
  return pool.slice(0, 10).map(p => {
    const misma = barajar(pool.filter(o => o !== p && o.ccaa === p.ccaa)).slice(0, 1);
    const otros = barajar(pool.filter(o => o !== p && !misma.includes(o))).slice(0, 3 - misma.length);
    const f = barajar(fotosDel(p))[0];
    return {t: "¿Cuál es este parador?", foto: f, ok: titulo(p), op: barajar([p, ...misma, ...otros].map(titulo)), pid: p.id};
  });
}
function preguntasDonde(){
  const provs = [...new Set(ABIERTOS.map(p => p.prov))];
  const pool = barajar(ABIERTOS.filter(p => !norm(p.nom).includes(norm(p.prov)) && !norm(p.prov).includes(norm(p.nom))));
  return pool.slice(0, 10).map(p => ({t: `¿En qué provincia está el ${titulo(p)}?`, ok: p.prov, op: barajar([p.prov, ...barajar(provs.filter(x => x !== p.prov)).slice(0, 3)]), pid: p.id}));
}
function empezarJuego(m, k){
  if (!JUEGOS[k]) return ir("#jugar");
  if (k === "parejas") return jugarParejas(m);
  const Q = k === "foto" ? preguntasFoto() : k === "donde" ? preguntasDonde() : preguntasRecuerdos();
  if (k === "recuerdos" && Q.length < 3){ m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[k].nombre}</h1><p>Para este juego hacen falta al menos 3 sellos en tu pasaporte, mejor con la fecha y con quién fuiste.</p><button type="button" class="btn btn-1 btn-ancho" id="j-poner">⭐ Poner sellos</button></section>`; $("#j-poner").onclick = () => { modoMarcar = true; ir("#pasaporte"); }; return; }
  juegoActivo = {k, Q, i: 0, bien: 0, hecho: false, respondida: false};
  pregunta(m);
}
function pregunta(m){
  const J = juegoActivo, q = J.Q[J.i];
  m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[J.k].nombre}</h1>
    <div class="marcador"><span>Pregunta ${J.i + 1} de ${J.Q.length}</span><span>✓ ${J.bien} bien</span></div>
    ${q.foto ? `${imgFoto(q.foto, 960, "Foto del parador que hay que adivinar", "q-foto")}<p class="q-cred">Foto: ${esc(q.foto.aut)} · ${esc(q.foto.lic)} (Wikimedia Commons)</p>` : ""}
    <p class="pregunta" id="enunciado">${esc(q.t)}</p>${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ""}
    <div class="respuestas" role="group" aria-labelledby="enunciado">${q.op.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></section>`;
  $$(".respuestas button", m).forEach(b => b.onclick = () => responder(m, b));
}
function responder(m, b){
  const J = juegoActivo, q = J.Q[J.i]; if (J.respondida) return; J.respondida = true;
  const ok = b.dataset.o === q.ok; if (ok) J.bien++;
  $$(".respuestas button", m).forEach(x => { x.disabled = true;
    if (x.dataset.o === q.ok){ x.classList.add("ok"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✓</span><span class="sr-only"> (correcta)</span>'); }
    else if (x === b){ x.classList.add("ko"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✗</span><span class="sr-only"> (tu respuesta)</span>'); }
    else x.classList.add("apaga"); });
  const ultima = J.i === J.Q.length - 1;
  $("#fb").innerHTML = `<div class="fb ${ok ? "ok" : "ko"}">${ok ? "✓ ¡Muy bien!" : "✗ Casi. Era: " + esc(q.ok)}</div>
    <div class="acciones"><button type="button" class="btn btn-1" id="sig">${ultima ? "Ver el resultado" : "Siguiente pregunta ›"}</button>
    ${q.pid ? `<button type="button" class="btn btn-2" data-ir="#p/${q.pid}" data-desde="#jugar">Ver este parador</button>` : ""}</div>`;
  $(".marcador span:last-child", m).textContent = "✓ " + J.bien + " bien";
  $("#sig").onclick = () => { if (ultima) finJuego(m); else { J.i++; J.respondida = false; pregunta(m); $("h1", m).focus(); } };
  $("#sig").focus({preventScroll: false});
}
function finJuego(m){
  const J = juegoActivo; J.hecho = true;
  const txt = `${J.bien} de ${J.Q.length}`;
  const prev = S.rec[J.k], mejor = !prev || J.bien > +prev.split(" ")[0];
  if (mejor){ S.rec[J.k] = txt; guardar(); }
  const frase = J.bien === J.Q.length ? "¡Perfecto! Todas bien." : J.bien >= J.Q.length * .7 ? "¡Muy bien! Sabes mucho de paradores." : J.bien >= J.Q.length * .4 ? "¡Bien! Cada vez te saldrá mejor." : "Lo importante es jugar. ¡Otra vez!";
  m.innerHTML = `<section class="pantalla final"><h1>${JUEGOS[J.k].nombre}</h1>
    <p class="grande">${txt}</p><p>${frase}${mejor && prev ? " ¡Es tu mejor resultado!" : ""}</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div></section>`;
  $("#otra").onclick = () => empezarJuego(m, J.k);
}
function jugarParejas(m){
  const vis = ABIERTOS.filter(p => visitado(p) && fotosDel(p).length);
  const base = vis.length >= 6 ? barajar(vis) : barajar(ABIERTOS.filter(p => fotosDel(p).length));
  const L = base.slice(0, 6);
  const cartas = barajar(L.flatMap(p => [{p, tipo: "f", f: fotosDel(p)[0]}, {p, tipo: "n"}]));
  juegoActivo = {k: "parejas", hecho: false, abiertas: [], hechas: 0, intentos: 0, empezado: false};
  m.innerHTML = `<section class="pantalla"><h1>Parejas</h1>
    <p class="sub">Toca dos cartas: una foto y un nombre. Si son del mismo parador, se quedan boca arriba.</p>
    <div class="marcador"><span id="pj-int">Intentos: 0</span><span id="pj-hechas">0 de 6 parejas</span></div>
    <div class="parejas">${cartas.map((c, i) => `<button type="button" class="carta" data-i="${i}" aria-label="Carta ${i + 1}, boca abajo"><svg class="dorso" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="3"/><circle cx="60" cy="60" r="40" fill="none" stroke="#fff" stroke-width="1.2"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${TIPO_IC.castillo}</g></svg></button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div>
    <p class="q-cred">Las fotos son de Paradores de Turismo de España y de otros autores, con licencia libre (CC BY-SA), de Wikimedia Commons. Los autores están en Ajustes, en «Fotos y fuentes».</p></section>`;
  const J = juegoActivo; let bloq = false;
  const cara = (b, c) => { b.classList.add("abierta"); b.innerHTML = c.tipo === "f" ? `<img src="${fotoUrl(c.f, 500)}" alt="" crossorigin="anonymous">` : `<span class="cn">${esc(c.p.nom)}</span>`;
    b.setAttribute("aria-label", c.tipo === "f" ? `Foto del ${titulo(c.p)}` : titulo(c.p)); };
  const dorsoHTML = $(".carta").innerHTML;
  $$(".carta", m).forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains("abierta") || b.classList.contains("hecha")) return;
    J.empezado = true;
    const c = cartas[+b.dataset.i]; cara(b, c); J.abiertas.push(b);
    if (J.abiertas.length < 2) return;
    J.intentos++; $("#pj-int").textContent = "Intentos: " + J.intentos;
    const [x, y] = J.abiertas, cx = cartas[+x.dataset.i], cy = cartas[+y.dataset.i];
    if (cx.p === cy.p && cx.tipo !== cy.tipo){
      [x, y].forEach(z => { z.classList.add("hecha"); z.setAttribute("aria-label", z.getAttribute("aria-label") + ", pareja hecha"); });
      J.abiertas = []; J.hechas++; $("#pj-hechas").textContent = J.hechas + " de 6 parejas";
      $("#fb").innerHTML = `<div class="fb ok">✓ ¡Pareja! ${esc(titulo(cx.p))}</div>`;
      if (J.hechas === 6){
        J.hecho = true;
        const prev = S.rec.parejas, mejor = !prev || J.intentos < +prev.split(" ")[0];
        if (mejor){ S.rec.parejas = J.intentos + " intentos"; guardar(); }
        $("#fb").innerHTML = `<div class="fb ok">✓ ¡Todas las parejas en ${J.intentos} intentos!${mejor && prev ? " Es tu mejor resultado." : ""}</div>
          <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div>`;
        $("#otra").onclick = () => jugarParejas(m);
      }
    } else {
      bloq = true;
      $("#fb").innerHTML = `<div class="fb ko">✗ No son pareja. Se darán la vuelta solas.</div>`;
      setTimeout(() => { [x, y].forEach(z => { z.classList.remove("abierta"); z.innerHTML = dorsoHTML; z.setAttribute("aria-label", `Carta ${+z.dataset.i + 1}, boca abajo`); }); J.abiertas = []; bloq = false; }, 1600);
    }
  });
}
// La actualización no corta un juego a medias
function enCurso(){ return subiendo || copiando || enJuego(); }
function enJuego(){ const J = juegoActivo; return !!(J && !J.hecho && (J.k === "parejas" ? J.empezado : (J.i > 0 || J.respondida))); }

/* ---------- Ajustes ---------- */
function abrirAjustes(){
  const op = (grupo, val, txt, act) => `<button type="button" data-g="${grupo}" data-v="${val}" aria-pressed="${act === val}">${txt}</button>`;
  const autores = new Map();
  P.forEach(p => p.fotos.forEach(f => { if (!/^Paradores( de Turismo)?$/.test(f.aut)) autores.set(f.aut, f.lic); }));
  const asunto = encodeURIComponent("Mis Paradores " + VERSION);
  ventana(`<h2>Ajustes</h2>
    <section class="aj-sec"><h3>Apariencia</h3>
      <p class="ayuda">Tamaño de la letra</p><div class="opciones">${op("letra", "normal", "Normal", PREF.letra)}${op("letra", "grande", "Grande", PREF.letra)}${op("letra", "muy", "Muy grande", PREF.letra)}</div>
      <p class="ayuda" style="margin-top:12px">Colores</p><div class="opciones">${op("tema", "auto", "Como el iPhone", PREF.tema)}${op("tema", "claro", "Claro", PREF.tema)}${op("tema", "oscuro", "Oscuro", PREF.tema)}</div></section>
    <section class="aj-sec"><h3>Tus datos</h3>
      <label class="campo"><span>Tu nombre</span><input id="aj-nombre" value="${esc(S.nombre)}" autocomplete="given-name"></label>
      <p class="ayuda">Tus sellos, recuerdos y fotos se guardan solo en este iPhone. Haz una copia de vez en cuando y guárdala en un sitio seguro (por ejemplo, en Archivos de iCloud).</p>
      ${IK.instalada() ? "" : `<p class="consejo">Si usas la app desde Safari sin instalarla, el iPhone puede borrar tus sellos y fotos si pasa tiempo sin abrirla. Instálala en la pantalla de inicio (más abajo) y haz una copia.</p>`}
      <p class="ayuda" id="aj-ultima">${ultimaCopia() ? "Última copia: " + esc(new Date(ultimaCopia().t).toLocaleDateString("es-ES")) + "." : "Todavía no has hecho ninguna copia."}</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-copia">Guardar mis recuerdos</button><label class="btn btn-2" for="aj-recuperar">Recuperar una copia</label></div>
      <input type="file" id="aj-recuperar" accept="application/json,.json" class="sr-only">
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-bajar">Descargar las fotos para verlas sin internet</button></div>
      <p class="ayuda" id="aj-msg" aria-live="polite"></p></section>
    <section class="aj-sec"><h3>Instalar en el iPhone</h3>
      ${IK.instalada() ? `<p class="aviso-ok">✓ Ya la estás usando como app instalada.</p>` : `<button type="button" class="btn btn-2 btn-ancho" id="aj-instalar">📲 Cómo añadirla a la pantalla de inicio</button>`}</section>
    <section class="aj-sec"><h3>Acerca de</h3>
      <p style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:13px"><span><b>Mis Paradores</b><br>Versión ${VERSION}</span></p>
      <p>Hecha por <b>Carlos Moreno Otto</b> para <b>Ana Otto</b>.</p>
      <p class="ayuda">© 2026 Carlos Moreno Otto. Todos los derechos reservados. Uso personal gratuito.</p>
      <p class="ayuda">Escríbeme a <b>${esc(CORREO)}</b></p>
      <div class="acciones"><a class="btn btn-2" href="mailto:${esc(CORREO)}?subject=${asunto}">✉️ Contacto y sugerencias</a><button type="button" class="btn btn-2" id="aj-priv">🔒 Privacidad</button></div></section>
    <section class="aj-sec"><h3>Fotos y fuentes</h3>
      <img class="logo-aj" src="logo-paradores.svg" alt="Paradores, hoteles y restaurantes, 1928" width="170" height="82">
      <ul class="creditos">
        <li>El logotipo es de <b>Paradores de Turismo de España</b> y se usa con su autorización.</li>
        <li>Casi todas las fotos son de <b>Paradores de Turismo de España</b>, que las cedió con licencia libre (CC BY-SA) a Wikimedia Commons. Junto a cada foto está el enlace a su página; en el juego Parejas, los autores están aquí. La foto que llena cada sello es la primera de la ficha de ese parador.</li>
        <li>Otras fotos, también de Wikimedia Commons: ${[...autores].map(([a, l]) => `${esc(a)} (${esc(l)})`).join(", ")}.</li>
        <li>La lista de paradores y los enlaces de cada uno: <a href="https://paradores.es/es/paradores" target="_blank" rel="noopener">paradores.es</a> (diciembre de 2026).</li>
        <li>El mapa: provincias y comunidades del Instituto Geográfico Nacional (es-atlas), como en nuestro Atlas.</li>
      </ul></section>
    <section class="aj-sec"><h3>Aviso</h3>
      <p class="ayuda">Esta app es un pasaporte personal para apuntar viajes y no es la aplicación oficial de Paradores de Turismo de España. Puede contener errores. En caso de duda, la información fiable está en <a href="https://paradores.es" target="_blank" rel="noopener">paradores.es</a>.</p></section>
    <section class="aj-sec"><h3>Versión</h3>
      <p>Versión ${VERSION}. Se actualiza sola cuando hay una versión nueva.</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-buscar">🔄 Buscar actualizaciones</button><button type="button" class="btn btn-2" id="aj-nov">Ver novedades</button></div>
      <p class="ayuda" id="aj-ver" aria-live="polite"></p></section>`, "Ajustes");
  $$("#dlg .opciones button").forEach(b => b.onclick = () => { PREF[b.dataset.g] = b.dataset.v; guardarPref();
    $$(`#dlg .opciones button[data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); if (ruta() === "#mapa") puntosMapa(); });
  $("#aj-nombre").onchange = e => { S.nombre = e.target.value.trim() || "Ana"; guardar(); if (ruta() === "#inicio" || ruta() === "") render(); };
  $("#aj-copia").onclick = guardarCopia;
  $("#aj-recuperar").onchange = e => recuperarCopia(e.target.files[0]);
  $("#aj-bajar").onclick = bajarFotos;
  const ins = $("#aj-instalar"); if (ins) ins.onclick = () => { cerrarVentana(); IK.abrirInstalar(); };
  $("#aj-priv").onclick = () => ventana(`<h2>Privacidad</h2><p>Esta app no recoge ningún dato. No hay cuentas, ni publicidad, ni estadísticas.</p><p>Tus sellos, recuerdos y fotos se guardan solo en este iPhone. Las fotos de los paradores se cargan desde Wikimedia Commons, y los enlaces llevan a la web de Paradores, a Mapas de Apple y a Google Maps.</p><p>Si me escribes por correo, usaré tu dirección solo para contestarte.</p><div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Privacidad");
  $("#aj-buscar").onclick = e => IK.buscar(e.currentTarget, $("#aj-ver"));
  $("#aj-nov").onclick = () => verNovedades(null);
}
function aBase64(blob){ return new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = () => ko(r.error); r.readAsDataURL(blob); }); }
const fotoValida = f => f && f.b instanceof Blob && f.b.size > 0;
// La copia se prepara primero (con una ventana de espera) y se guarda después con un toque nuevo:
// el iPhone solo deja abrir «Guardar en Archivos» justo después de tocar, y preparar las fotos puede tardar.
async function guardarCopia(){
  if (copiando) return;
  copiando = true;
  ventana(`<h2>Preparando tu copia…</h2><p id="cp-msg" role="status">Un momento, por favor.</p>`, "Preparando la copia");
  try {
    const fotos = (await todasFotos()).filter(fotoValida);
    // La copia se va montando foto a foto (sin tener todo en memoria a la vez)
    let blob = new Blob([`{"app":"paradores","version":${JSON.stringify(VERSION)},"fecha":${JSON.stringify(new Date().toISOString())},"datos":${JSON.stringify(S)},"fotos":[`]);
    for (let i = 0; i < fotos.length; i++){
      const f = fotos[i];
      blob = new Blob([blob, (i ? "," : "") + JSON.stringify({pid: f.pid, fecha: f.fecha, jpg: await aBase64(f.b)})]);
      if (i % 5 === 0){ const m = $("#cp-msg"); if (m) m.textContent = `${i} de ${fotos.length} fotos`; }
    }
    const nombre = `Mis Paradores - copia ${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([blob, "]}"], nombre, {type: "application/json"});
    const nS = nVisitados(), nF = fotos.length;
    const puedeCompartir = !!(navigator.canShare && navigator.canShare({files: [file]}));
    ventana(`<h2>Tu copia está lista</h2><p>Lleva ${nS} ${nS === 1 ? "sello" : "sellos"} y ${nF} ${nF === 1 ? "foto" : "fotos"} tuyas.</p>
      ${puedeCompartir ? `<p>Toca el botón y, en la lista que sale, elige <b>«Guardar en Archivos»</b> y después <b>iCloud Drive</b>. También puedes enviártela por correo.</p>` : `<p>Toca el botón para descargar el archivo y guárdalo en un sitio seguro.</p>`}
      <p id="cp-res" role="status"></p>
      <div class="acciones"><button type="button" class="btn btn-1" id="cp-guardar">${puedeCompartir ? "Guardar la copia" : "Descargar la copia"}</button><button type="button" class="btn btn-2" data-cierra>Ahora no</button></div>`, "Tu copia está lista");
    $("#cp-guardar").onclick = async () => {
      const res = $("#cp-res");
      try {
        if (puedeCompartir){
          try { await navigator.share({files: [file], title: "Copia de Mis Paradores"}); }
          catch(e){ if (e.name === "AbortError"){ res.textContent = "Todavía no se ha guardado. Toca el botón para intentarlo otra vez."; return; } throw e; }
        } else {
          const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
        }
        apuntarCopia();
        const u = $("#aj-ultima"); if (u) u.textContent = "Última copia: " + new Date().toLocaleDateString("es-ES") + ".";
        cerrarVentana();
        aviso(puedeCompartir ? "✓ Copia guardada." : "✓ Copia descargada: " + nombre);
        if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main"));
      } catch(e){
        // Si el iPhone no deja compartir, se descarga el archivo
        try { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
          apuntarCopia(); cerrarVentana(); aviso("✓ Copia descargada: " + nombre); if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main")); }
        catch(e2){ res.textContent = "No se ha podido guardar la copia. Vuelve a intentarlo."; }
      }
    };
  } catch(e){
    const m = $("#cp-msg"); if (m) m.textContent = "No se ha podido preparar la copia. Vuelve a intentarlo."; else aviso("No se ha podido preparar la copia.");
  } finally { copiando = false; }
}
// Revisa lo que viene en la copia y se queda solo con lo que la app entiende
function limpiarDatos(d){
  const ob = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const txt = (x, max) => typeof x === "string" ? x.slice(0, max) : "";
  const r = {nombre: txt(d.nombre, 40).trim() || "Ana", v: {}, quiero: {}, rec: {}};
  for (const [id, v] of Object.entries(ob(d.v))){
    if (!PID[id] || !v || typeof v !== "object") continue;
    r.v[id] = {f: typeof v.f === "string" && /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(v.f) ? v.f : "", con: txt(v.con, 80).trim(), nota: txt(v.nota, 4000).trim(), t: Number.isFinite(+v.t) && +v.t > 0 ? +v.t : Date.now()};
  }
  for (const id of Object.keys(ob(d.quiero))) if (PID[id]) r.quiero[id] = 1;
  const rec = ob(d.rec);
  for (const k of Object.keys(JUEGOS)) if (typeof rec[k] === "string" && /^\d{1,3}( de \d{1,3}| intentos)$/.test(rec[k])) r.rec[k] = rec[k];
  return r;
}
function decodificarFoto(f){
  if (!f || typeof f.pid !== "string" || !PID[f.pid] || typeof f.jpg !== "string" || !f.jpg) throw new Error("foto no válida");
  const bin = atob(f.jpg), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  if (u.length < 4 || u[0] !== 0xFF || u[1] !== 0xD8) throw new Error("no es una foto");
  return {pid: f.pid, fecha: Number.isFinite(+f.fecha) ? +f.fecha : Date.now(), b: new Blob([u], {type: "image/jpeg"})};
}
// Cambia todas las fotos de una vez: o se hace todo o no se toca nada
async function reemplazarFotos(L){
  const d = await db();
  return new Promise((ok, ko) => {
    const t = d.transaction("fotos", "readwrite"), o = t.objectStore("fotos");
    try { o.clear(); L.forEach(f => o.add(f)); } catch(e){ try { t.abort(); } catch(_){} ko(e); return; }   // si algo falla, se deshace todo
    t.oncomplete = ok; t.onerror = () => ko(t.error); t.onabort = () => ko(t.error || new Error("cancelada"));
  });
}
async function recuperarCopia(file){
  const msg = $("#aj-msg"); if (!file) return;
  let d, nuevo;
  try { d = JSON.parse(await file.text()); if (!d || d.app !== "paradores" || !d.datos || typeof d.datos !== "object") throw 0; nuevo = limpiarDatos(d.datos); }
  catch(e){ msg.textContent = "Ese archivo no es una copia de Mis Paradores."; $("#aj-recuperar").value = ""; return; }
  const fecha = new Date(d.fecha), nf = Array.isArray(d.fotos) ? d.fotos.length : 0;
  ventana(`<h2>¿Recuperar la copia?</h2><p>La copia ${isNaN(fecha) ? "" : "es del " + esc(fecha.toLocaleDateString("es-ES")) + " y "}tiene ${Object.keys(nuevo.v).length} sellos y ${nf} fotos tuyas.</p><p>Lo que tienes ahora en la app se sustituirá por lo de la copia.</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="si-rec">Sí, recuperarla</button><button type="button" class="btn btn-2" data-cierra>No</button></div>`, "Recuperar una copia");
  $("#si-rec").onclick = async () => {
    const b = $("#si-rec"); b.disabled = true; b.textContent = "Recuperando…"; copiando = true;
    const vieja = S;
    try {
      const fotos = []; let malas = 0;
      if (nf) for (const f of d.fotos){ try { fotos.push(decodificarFoto(f)); } catch(e){ malas++; } }
      store.set(CLAVE + "-antes", vieja);                                   // por si hubiera que volver atrás
      if (!store.set(CLAVE, nuevo)) throw new Error("sin espacio");
      try { await reemplazarFotos(fotos); } catch(e){ store.set(CLAVE, vieja); throw e; }
      S = nuevo;
      cerrarVentana(); render();
      aviso("✓ Copia recuperada." + (malas ? ` ${malas} ${malas === 1 ? "foto no se pudo" : "fotos no se pudieron"} leer.` : ""));
    } catch(e){
      cerrarVentana(true); aviso("No se ha podido recuperar la copia. No se ha cambiado nada.");
    } finally { copiando = false; $("#aj-recuperar") && ($("#aj-recuperar").value = ""); }
  };
}
async function bajarFotos(){
  const msg = $("#aj-msg"), b = $("#aj-bajar"); b.disabled = true; copiando = true;
  const L = []; P.forEach(p => fotosDel(p).forEach((f, i) => { L.push(fotoUrl(f, 500)); if (i === 0) L.push(fotoUrl(f, 960)); }));
  let n = 0, mal = 0;
  const bajar = async u => {
    for (let intento = 0; intento < 3; intento++){
      try { const r = await fetch(u, {mode: "cors"}); if (r.ok){ await r.blob(); return true; } } catch(e){}
      await new Promise(ok => setTimeout(ok, 2000 * (intento + 1)));       // Wikimedia pide ir con calma
    }
    return false;
  };
  try {
    for (let i = 0; i < L.length; i += 3){
      const r = await Promise.all(L.slice(i, i + 3).map(bajar));
      r.forEach(x => x ? n++ : mal++);
      msg.textContent = `Descargando fotos: ${n + mal} de ${L.length}…`;
    }
  } finally { b.disabled = false; copiando = false; }
  msg.textContent = mal ? `Se han guardado ${n} fotos; ${mal} no se pudieron bajar. Con wifi, toca otra vez el botón: solo bajará las que faltan.` : `✓ Hecho: ${n} fotos guardadas para verlas sin internet.`;
}

/* ---------- Novedades ---------- */
function verNovedades(desdeV){
  const L = NOVEDADES.filter(([v]) => !desdeV || IK.verCmp(v, desdeV) > 0).slice(0, 4);
  ventana(`<h2>${desdeV ? "¡La app se ha actualizado!" : "Novedades"}</h2>${L.map(([v, it]) => `<h3 style="margin-top:12px">Versión ${v}</h3><ul>${it.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Novedades");
}

/* ---------- Arranque ---------- */
render();
IK.init({nombre: "Mis Paradores", clave: "paradores", version: VERSION, esInicio: () => ruta() === "#inicio"});
IK.autoActualizar({version: VERSION, enDibujo: enCurso});
(function(){
  const vista = store.get("paradores-version", null);
  store.set("paradores-version", VERSION);
  if (vista && IK.verCmp(VERSION, vista) > 0) setTimeout(() => verNovedades(vista), 700);
})();
if (IK.EN_WEB && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));
