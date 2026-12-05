/* ---------- Juegos ---------- */
const JUEGOS = {
  foto: {nombre: "¿Qué parador es?", desc: "Mira la foto y elige su nombre", ic: "foto"},
  detalle: {nombre: "Un detalle", desc: "Adivina el parador por un trozo de su foto", ic: "lupa"},
  antes: {nombre: "¿Qué era antes?", desc: "Castillo, convento, palacio… ¿qué era el edificio?", ic: "castillo"},
  donde: {nombre: "¿Dónde está?", desc: "Adivina la provincia de cada parador", ic: "pin"},
  recuerdos: {nombre: "¿Te acuerdas?", desc: "Preguntas sobre tus propios viajes", ic: "corazon"},
  parejas: {nombre: "Parejas", desc: "Junta cada foto con su nombre", ic: "cartas"},
  sopa: {nombre: "Sopa de letras", desc: "Encuentra los nombres escondidos entre las letras", ic: "letras"}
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
// Lo que era el edificio antes de ser parador (el tipo sale de los datos de cada parador)
const ANTES = {castillo: "Un castillo", palacio: "Un palacio", convento: "Un convento o monasterio", monasterio: "Un convento o monasterio", casona: "Una casona o pazo", pazo: "Una casona o pazo", hospital: "Un hospital", molino: "Un molino", moderno: "Ninguno: es un edificio nuevo"};
function preguntasAntes(){
  const cats = [...new Set(Object.values(ANTES))], pool = ABIERTOS.filter(p => ANTES[p.tipo] && fotosDel(p).length);
  const viejos = barajar(pool.filter(p => p.tipo !== "moderno")).slice(0, 7), nuevos = barajar(pool.filter(p => p.tipo === "moderno")).slice(0, 3);
  return barajar([...viejos, ...nuevos]).map(p => { const ok = ANTES[p.tipo];
    return {t: `¿Qué era el ${titulo(p)} antes de ser parador?`, foto: barajar(fotosDel(p))[0], ok, op: barajar([ok, ...barajar(cats.filter(c => c !== ok)).slice(0, 3)]), exp: titulo(p) + ": " + p.ed + ".", pid: p.id}; });
}
const puntoZoom = () => ({x: 15 + Math.random() * 70, y: 20 + Math.random() * 60});
function preguntasDetalle(){ return preguntasFoto().map(q => Object.assign(q, {t: "¿De qué parador es este detalle?", zoom: puntoZoom()})); }
const GEN_FOTO = {foto: () => preguntasFoto(), detalle: () => preguntasDetalle(), antes: () => preguntasAntes()};
// Sin conexión, los juegos de fotos usan solo las fotos que ya están guardadas en el iPhone
async function preguntasSinConexion(k, cuantas){
  const vistos = new Set(), L = [];
  for (let i = 0; i < 12 && L.length < 60; i++) for (const q of GEN_FOTO[k]()) if (!vistos.has(q.pid)){ vistos.add(q.pid); L.push(q); }
  const ok = await Promise.all(L.map(q => fotoGuardada(q.foto, 960)));
  return L.filter((q, i) => ok[i]).slice(0, cuantas);
}
function sinFotosHTML(nombre){
  return `<section class="pantalla"><h1>${nombre}</h1><p>Ahora no hay conexión a internet y este juego necesita fotos que todavía no están guardadas en el iPhone.</p>
    <p>Mientras tanto puedes jugar a «¿Dónde está?», «¿Te acuerdas?» o a la sopa de letras, que funcionan sin internet.</p>
    <div class="acciones"><button type="button" class="btn btn-1" data-ir="#jugar">Otros juegos</button></div></section>`;
}
// Si la foto de una pregunta no carga (y aún no se ha contestado), se cambia por otra pregunta, hasta 3 veces
document.addEventListener("foto-falla", e => {
  const J = juegoActivo, el = e.detail;
  if (!J || !J.Q || !GEN_FOTO[J.k] || J.respondida || !el.classList.contains("q-foto")) return;
  if ((J.cambios = (J.cambios || 0) + 1) > 3) return;
  const usados = new Set(J.Q.map(q => q.pid)), nueva = GEN_FOTO[J.k]().find(q => !usados.has(q.pid));
  if (!nueva) return;
  J.Q[J.i] = nueva; pregunta($("#main"));
});
function empezarJuego(m, k){
  if (!JUEGOS[k]) return ir("#jugar");
  if (k === "parejas") return jugarParejas(m);
  if (k === "sopa") return jugarSopa(m);
  if (GEN_FOTO[k] && navigator.onLine === false){
    m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[k].nombre}</h1><p>Preparando las preguntas…</p></section>`;
    preguntasSinConexion(k, 10).then(Q => { if (ruta() !== "#juego/" + k) return;
      if (Q.length < 3){ m.innerHTML = sinFotosHTML(JUEGOS[k].nombre); return; }
      juegoActivo = {k, Q, i: 0, bien: 0, hecho: false, respondida: false}; pregunta(m); });
    return;
  }
  const Q = k === "foto" ? preguntasFoto() : k === "detalle" ? preguntasDetalle() : k === "antes" ? preguntasAntes() : k === "donde" ? preguntasDonde() : preguntasRecuerdos();
  if (k === "recuerdos" && Q.length < 3){ m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[k].nombre}</h1><p>Para este juego hacen falta al menos 3 sellos en tu pasaporte, mejor con la fecha y con quién fuiste.</p><button type="button" class="btn btn-1 btn-ancho" id="j-poner">⭐ Poner sellos</button></section>`; $("#j-poner").onclick = () => { modoMarcar = true; ir("#pasaporte"); }; return; }
  juegoActivo = {k, Q, i: 0, bien: 0, hecho: false, respondida: false};
  pregunta(m);
}
function pregunta(m){
  const J = juegoActivo, q = J.Q[J.i];
  m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[J.k].nombre}</h1>
    <div class="marcador"><span>Pregunta ${J.i + 1} de ${J.Q.length}</span><span>✓ ${J.bien} bien</span></div>
    ${q.foto ? `${q.zoom ? `<div class="detalle" id="detalle" style="--zx:${q.zoom.x.toFixed(0)}%;--zy:${q.zoom.y.toFixed(0)}%">${imgFoto(q.foto, 960, "Un trozo ampliado de la foto de un parador", "q-foto")}</div><div class="acciones" id="otro-caja"><button type="button" class="btn btn-2" id="otro-trozo">Ver otro trozo</button></div>` : imgFoto(q.foto, 960, "Foto del parador que hay que adivinar", "q-foto")}<p class="q-cred">Foto: ${esc(q.foto.aut)} · ${esc(q.foto.lic)} (Wikimedia Commons)</p>` : ""}
    <p class="pregunta" id="enunciado">${esc(q.t)}</p>${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ""}
    <div class="respuestas" role="group" aria-labelledby="enunciado">${q.op.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></section>`;
  $$(".respuestas button", m).forEach(b => b.onclick = () => responder(m, b));
  const ot = $("#otro-trozo");
  if (ot) ot.onclick = () => { q.zoom = puntoZoom(); const d = $("#detalle"); d.style.setProperty("--zx", q.zoom.x.toFixed(0) + "%"); d.style.setProperty("--zy", q.zoom.y.toFixed(0) + "%"); };
}
function responder(m, b){
  const J = juegoActivo, q = J.Q[J.i]; if (J.respondida) return; J.respondida = true;
  const ok = b.dataset.o === q.ok; if (ok) J.bien++;
  $$(".respuestas button", m).forEach(x => { x.disabled = true;
    if (x.dataset.o === q.ok){ x.classList.add("ok"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✓</span><span class="sr-only"> (correcta)</span>'); }
    else if (x === b){ x.classList.add("ko"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✗</span><span class="sr-only"> (tu respuesta)</span>'); }
    else x.classList.add("apaga"); });
  const ultima = J.i === J.Q.length - 1;
  const dt = $("#detalle");
  if (dt){ dt.classList.add("entera"); const im = $("img", dt); if (im) im.alt = "Foto completa del parador"; const oc = $("#otro-caja"); if (oc) oc.hidden = true; }
  $("#fb").innerHTML = `<div class="fb ${ok ? "ok" : "ko"}">${ok ? "✓ ¡Muy bien!" : "✗ Casi. Era: " + esc(q.ok)}${q.exp ? `<span class="fb-exp">${esc(q.exp)}</span>` : ""}</div>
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
async function jugarParejas(m){
  const vis = ABIERTOS.filter(p => visitado(p) && fotosDel(p).length);
  let base = vis.length >= 6 ? barajar(vis) : barajar(ABIERTOS.filter(p => fotosDel(p).length));
  if (navigator.onLine === false){
    m.innerHTML = `<section class="pantalla"><h1>Parejas</h1><p>Preparando las cartas…</p></section>`;
    const todos = barajar([...new Set([...base, ...ABIERTOS.filter(p => fotosDel(p).length)])]);
    const ok = await Promise.all(todos.map(p => fotoGuardada(fotosDel(p)[0], 500)));
    base = todos.filter((p, i) => ok[i]);
    if (ruta() !== "#juego/parejas") return;
    if (base.length < 6){ m.innerHTML = sinFotosHTML("Parejas"); return; }
  }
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
  const cara = (b, c) => { b.classList.add("abierta"); b.innerHTML = c.tipo === "f" ? `<img src="${fotoSrc(c.f, 500)}" data-wk="${fotoUrl(c.f, 500)}" alt="" crossorigin="anonymous" onerror="fotoFalla(this)">` : `<span class="cn">${esc(c.p.nom)}</span>`;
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
// ---- Sopa de letras: 7 × 7 (casillas de 44 px como mínimo), seis nombres de paradores de 4 a 6 letras, repartidos en horizontal, vertical y diagonal
// (siempre de izquierda a derecha o de arriba abajo). Como mucho 3 en la misma dirección y al menos 1 en diagonal,
// y nunca una palabra que ocupe toda una fila o columna: así hay que buscar de verdad.
const SOPA_N = 7, SOPA_DIR = [[0, 1], [1, 0], [1, 1]], SOPA_NO = /^(SANTO|SANTA|CASA|COSTA|CRUZ|DEL)$/;
function palabrasSopa(){
  const M = new Map();
  for (const p of ABIERTOS) for (const w of p.nom.split(/[\s\-]+/)){
    const x = norm(w).toUpperCase();
    if (/^[A-Z]{4,6}$/.test(x) && !SOPA_NO.test(x) && !M.has(x)) M.set(x, p);
  }
  return M;
}
function generarSopa(){
  const M = palabrasSopa(), N = SOPA_N;
  for (let intento = 0; intento < 300; intento++){
    const G = Array.from({length: N}, () => Array(N).fill("")), pon = [], usadas = [0, 0, 0];
    // Una diagonal primero (si no, casi nunca cabe al final); luego las demás direcciones al azar
    const orden = [2, ...barajar([0, 1, 0, 1, 2, 0, 1])];
    for (const w of barajar([...M.keys()])){
      if (pon.length === 6) break;
      if (pon.some(q => q.w.includes(w) || w.includes(q.w))) continue;
      const d = orden[pon.length], [dr, dc] = SOPA_DIR[d];
      if (usadas[d] >= 3) continue;
      const sitios = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++){
        const r2 = r + dr * (w.length - 1), c2 = c + dc * (w.length - 1);
        if (r2 >= N || c2 >= N) continue;
        let bien = true, cruza = 0;
        for (let i = 0; i < w.length && bien; i++){ const x = G[r + dr * i][c + dc * i]; if (x && x !== w[i]) bien = false; else if (x) cruza++; }
        if (bien && cruza < w.length) sitios.push([r, c]);
      }
      if (!sitios.length) continue;
      const [r, c] = sitios[Math.floor(Math.random() * sitios.length)], cel = [];
      for (let i = 0; i < w.length; i++){ G[r + dr * i][c + dc * i] = w[i]; cel.push([r + dr * i, c + dc * i]); }
      pon.push({w, p: M.get(w), cel}); usadas[d]++;
    }
    if (pon.length < 6 || !usadas[2]) continue;
    const relleno = barajar(pon.flatMap(q => q.w.split("")).concat("AEIOUAEORSNL".split("")));
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!G[r][c]) G[r][c] = relleno[Math.floor(Math.random() * relleno.length)];
    // Que no aparezca por casualidad otra copia de una palabra (sería confuso)
    const texto = dir => { const L = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++){ if (r - dir[0] >= 0 && c - dir[1] >= 0) continue; let t = ""; for (let i = 0; r + dir[0] * i < N && c + dir[1] * i < N; i++) t += G[r + dir[0] * i][c + dir[1] * i]; L.push(t); } return L.join("|"); };
    const todo = SOPA_DIR.map(texto).join("|");
    if (pon.some(q => todo.split(q.w).length - 1 > 1)) continue;
    return {G, pon: barajar(pon).sort((a, b) => a.w.localeCompare(b.w, "es"))};
  }
  return null;
}
function jugarSopa(m){
  const S1 = generarSopa(), N = SOPA_N;
  if (!S1){ m.innerHTML = `<section class="pantalla"><h1>Sopa de letras</h1><p>No he podido preparar la sopa. Vuelve a intentarlo.</p><button type="button" class="btn btn-1 btn-ancho" data-ir="#jugar">Otros juegos</button></section>`; return; }
  const J = juegoActivo = {k: "sopa", G: S1.G, pon: S1.pon, hechas: new Set(), ini: null, intentos: 0, empezado: false, hecho: false};
  m.innerHTML = `<section class="pantalla"><h1>Sopa de letras</h1>
    <p class="sub">Busca los ${J.pon.length} nombres de la lista. Toca la primera letra y luego la última. Pueden ir en horizontal, en vertical o en diagonal, siempre de izquierda a derecha o de arriba abajo.</p>
    <div class="marcador"><span id="sp-int">Intentos: 0</span><span id="sp-hechas">0 de ${J.pon.length} palabras</span></div>
    <div class="sopa" role="group" aria-label="Sopa de letras, ${N} filas y ${N} columnas">${J.G.map((f, r) => f.map((l, c) => `<button type="button" class="sp-c" data-r="${r}" data-c="${c}" aria-pressed="false" aria-label="${l}, fila ${r + 1}, columna ${c + 1}">${l}</button>`).join("")).join("")}</div>
    <div id="fb" aria-live="polite"><div class="fb">Toca la primera letra de una palabra.</div></div>
    <h2 class="sp-h">Palabras que buscar</h2>
    <ul class="sp-lista">${J.pon.map(q => `<li data-w="${q.w}"><span class="sp-ck" aria-hidden="true"></span><span class="sp-w">${q.w}</span><span class="sr-only sp-est"> (sin encontrar)</span></li>`).join("")}</ul>
    <div class="acciones"><button type="button" class="btn btn-2" id="sp-pista">💡 Una pista</button><button type="button" class="btn btn-2" id="sp-otra">Otra sopa</button></div></section>`;
  const cel = (r, c) => $(`.sp-c[data-r="${r}"][data-c="${c}"]`, m), fb = t => { $("#fb").innerHTML = t; };
  const quitarIni = () => { $$(".sp-c.ini", m).forEach(b => { b.classList.remove("ini"); b.setAttribute("aria-pressed", "false"); }); J.ini = null; };
  $$(".sp-c", m).forEach(b => b.onclick = () => {
    const r = +b.dataset.r, c = +b.dataset.c; J.empezado = true;
    $$(".sp-c.pista", m).forEach(x => x.classList.remove("pista"));
    if (!J.ini){ J.ini = [r, c]; b.classList.add("ini"); b.setAttribute("aria-pressed", "true"); fb(`<div class="fb">Ahora toca la última letra de la palabra. Si te has equivocado, vuelve a tocar esta letra.</div>`); return; }
    const [r0, c0] = J.ini; if (r === r0 && c === c0){ quitarIni(); fb(`<div class="fb">Toca la primera letra de una palabra.</div>`); return; }
    const dr = r - r0, dc = c - c0;
    J.intentos++; $("#sp-int").textContent = "Intentos: " + J.intentos;
    let hallada = null;
    if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)){
      const n = Math.max(Math.abs(dr), Math.abs(dc)) + 1, sr = Math.sign(dr), sc = Math.sign(dc), cs = [];
      for (let i = 0; i < n; i++) cs.push([r0 + sr * i, c0 + sc * i]);
      const t = cs.map(([a, z]) => J.G[a][z]).join(""), tr = t.split("").reverse().join("");
      hallada = J.pon.find(q => !J.hechas.has(q.w) && (q.w === t || q.w === tr));
      if (hallada) hallada.marca = cs;
    }
    quitarIni();
    if (!hallada){ fb(`<div class="fb ko">✗ Ahí no hay ninguna palabra de la lista. Prueba otra vez.</div>`); return; }
    J.hechas.add(hallada.w);
    hallada.marca.forEach(([a, z]) => { const x = cel(a, z); x.classList.add("hecha"); x.setAttribute("aria-label", x.getAttribute("aria-label") + ", de la palabra " + hallada.w + " encontrada"); });
    const li = $(`.sp-lista li[data-w="${hallada.w}"]`, m); li.classList.add("hecha"); $(".sp-ck", li).textContent = "✓"; $(".sp-est", li).textContent = " (encontrada)";
    $("#sp-hechas").textContent = J.hechas.size + " de " + J.pon.length + " palabras";
    if (J.hechas.size < J.pon.length){ fb(`<div class="fb ok">✓ ¡Muy bien! ${esc(hallada.w)}: ${esc(titulo(hallada.p))}.</div>`); return; }
    J.hecho = true;
    const prev = S.rec.sopa, mejor = !prev || J.intentos < +prev.split(" ")[0];
    if (mejor){ S.rec.sopa = J.intentos + " intentos"; guardar(); }
    fb(`<div class="fb ok">✓ ¡Las has encontrado todas en ${J.intentos} intentos!${mejor && prev ? " Es tu mejor resultado." : ""}</div>
      <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div>`);
    $("#otra").onclick = () => jugarSopa(m); $("#sp-pista").disabled = true;
  });
  $("#sp-pista").onclick = () => {
    const q = J.pon.find(x => !J.hechas.has(x.w)); if (!q) return;
    quitarIni(); const [r, c] = q.cel[0], b = cel(r, c); b.classList.add("pista");
    fb(`<div class="fb">💡 Mira la casilla con el borde grueso (fila ${r + 1}, columna ${c + 1}): ahí empieza <b>${esc(q.w)}</b>.</div>`);
  };
  $("#sp-otra").onclick = () => jugarSopa(m);
}
// La actualización no corta un juego a medias
function enCurso(){ return subiendo || copiando || enJuego(); }
function enJuego(){ const J = juegoActivo; return !!(J && !J.hecho && ((J.k === "parejas" || J.k === "sopa") ? J.empezado : (J.i > 0 || J.respondida))); }

