// © 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados. Mis Paradores.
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
// Versión del esquema de lo guardado (S). Si algún día cambia su forma, se sube este número y se añade un paso en MIGRACIONES:
// cada paso lleva los datos de la forma n a la n+1. Antes de migrar se guarda una copia aparte (CLAVE + "-esqN").
// Datos de un esquema MÁS NUEVO que este (los guardó una versión más reciente de la app) no se tocan.
const ESQUEMA = 2;
const MIGRACIONES = {
  1: d => d                                    // 1 → 2: los datos son los mismos; solo se empieza a anotar la versión del esquema
};
function migrar(d){
  let n = Number.isInteger(d.esq) && d.esq >= 1 ? d.esq : 1;
  if (n > ESQUEMA) return d;
  while (n < ESQUEMA) d = MIGRACIONES[n++](d);
  d.esq = ESQUEMA; return d;
}
const guardadoCrudo = store.get(CLAVE, {});
let S = migrar(Object.assign({nombre: "", v: {}, quiero: {}, rec: {}, top: [], prox: null}, guardadoCrudo));
if (guardadoCrudo && Object.keys(guardadoCrudo).length && !(guardadoCrudo.esq >= ESQUEMA)){   // había datos de un esquema anterior: copia de seguridad y se anota el nuevo
  const n = Number.isInteger(guardadoCrudo.esq) ? guardadoCrudo.esq : 1;
  if (store.get(CLAVE + "-esq" + n, null) === null) store.set(CLAVE + "-esq" + n, guardadoCrudo);
  store.set(CLAVE, S);
}
const PREF = Object.assign({letra: "grande", tema: "auto"}, store.get("paradores-pref", {}));
function guardar(){
  if (!store.set(CLAVE, S)) aviso("No se ha podido guardar. Puede que el iPhone tenga poco espacio.");
  else if (!protegerPedido){ protegerPedido = true; protegerDatos(); }       // al guardar por primera vez en esta sesión, se pide proteger los datos
}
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
let protegerPedido = false;
function protegerDatos(){ try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch(e){} }
protegerDatos();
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

