/* ---------- Rutas ---------- */
let desde = store.get("paradores-desde", "#inicio");
const NOMBRE_RUTA = {"#inicio": "Inicio", "#mapa": "Mapa", "#pasaporte": "Pasaporte", "#jugar": "Jugar", "#viajes": "Mis viajes", "#medallas": "Medallas", "#cifras": "Cifras"};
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
// Transición suave al entrar en una pantalla de detalle (ficha, juego, viajes…) y al volver (Safari 18+ y Chrome): hacia un lado y al contrario al volver.
// Entre las pestañas de abajo no hay transición, porque durante ella el navegador no deja tocar la página (unos 0,3 s) y ahí se toca seguido.
// Sin movimiento si el iPhone tiene activado «Reducir movimiento». Al repintar la misma pantalla no hay transición.
let rutaPintada = null;
const profundidad = r => /^#(p|juego)\//.test(r) ? 2 : /^#(viajes|medallas|cifras)$/.test(r) ? 1 : 0;
function render(){
  const r = ruta(), antes = rutaPintada; rutaPintada = r;
  if (!antes || antes === r || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return pintarPantalla();
  const a = profundidad(antes), b = profundidad(r), R = document.documentElement;
  if (a === b) return pintarPantalla();
  R.dataset.dir = b > a ? "adelante" : "atras";
  try { const t = document.startViewTransition(pintarPantalla); t.finished.finally(() => { delete R.dataset.dir; }); }
  catch(e){ pintarPantalla(); }
}
function pintarPantalla(){
  const r = ruta();
  if (!r.startsWith("#juego/")) juegoActivo = null;
  if (r !== "#pasaporte") modoMarcar = false;
  const m = $("#main");
  selloN = 0;
  if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#pasaporte"){ cabecera(null); pintarPasaporte(m); }
  else if (r === "#jugar"){ cabecera(null); pintarJugar(m); }
  else if (r === "#viajes"){ cabecera("#inicio"); pintarViajes(m); }
  else if (r === "#medallas"){ cabecera("#inicio"); pintarMedallas(m); }
  else if (r === "#cifras"){ cabecera("#inicio"); pintarCifras(m); }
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

