/* ---------- Mapa ---------- */
let VB = null;
function pintarMapa(m){
  const n = nVisitados();
  m.innerHTML = `<section class="pantalla"><h1>Mi mapa</h1>
    <p class="sub">${n ? `Los puntos con ✓ son los ${n} que tienen tu sello.` : "Los que tengan tu sello llevarán ✓."} Toca un punto para abrir el parador.</p>
    <label class="campo campo-zona" for="mapa-zona"><span>Ver una zona</span><select id="mapa-zona"><option value="">Toda España</option>${CCAA_ORDEN.filter(c => P.some(p => p.ccaa === c && p.x != null)).map(c => `<option value="${esc(c)}">${esc(ccNom(c))}</option>`).join("")}</select></label>
    <div class="mapa-caja" id="mapa-caja">
      <svg id="mapa-svg" viewBox="0 0 ${MAPA.W} ${MAPA.H}" role="img" aria-label="Mapa de España con los paradores. Debajo está la misma lista por comunidades.">
        <defs><pattern id="olas" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 7h14" class="m-ola"/></pattern></defs>
        <rect width="${MAPA.W}" height="${MAPA.H}" fill="url(#olas)"/>
        <path class="m-halo2" d="${MAPA.vec}"/><path class="m-vec" d="${MAPA.vec}"/>
        <g class="m-rot" aria-hidden="true"><text x="60" y="330" transform="rotate(-80 60 330)">PORTUGAL</text><text x="610" y="45">FRANCIA</text><text x="470" y="788">MARRUECOS</text><text x="860" y="810" class="peq">ARGELIA</text>
          <text class="mar" x="110" y="190" transform="rotate(-8 110 190)">Océano Atlántico</text><text class="mar" x="690" y="640" transform="rotate(-6 690 640)">Mar Mediterráneo</text><text class="mar" x="410" y="40" style="font-size:17px">Mar Cantábrico</text></g>
        <rect class="m-inset" x="-20" y="623.6" width="386.4" height="300"/><rect x="-20" y="623.6" width="386.4" height="300" fill="url(#olas)"/>
        <path class="m-halo2" d="${MAPA.tierra}"/><path class="m-halo" d="${MAPA.tierra}"/>
        <path class="m-tierra" d="${MAPA.tierra}"/><path class="m-ccaa" d="${MAPA.ccaa}"/><path class="m-marco" d="${MAPA.marco}"/>
        <g class="m-rosa" aria-hidden="true" transform="translate(905 690)"><circle r="34"/><circle r="24.5"/><path class="n" d="M0-42 7 0 0 42-7 0z"/><path class="e" d="M-42 0 0-7 42 0 0 7z"/><text y="-47" text-anchor="middle">N</text></g>
        <g id="m-puntos"></g></svg>
    </div>
    <div class="mapa-zoom" role="group" aria-label="Acercar o alejar el mapa"><button type="button" id="z-mas"><span aria-hidden="true">+</span> Acercar</button><button type="button" id="z-menos"><span aria-hidden="true">−</span> Alejar</button><button type="button" id="z-todo">Toda España</button></div>
    <div class="leyenda">
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="var(--vino-fondo)"/><path d="m6.5 11 3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Con sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="var(--tarjeta)" stroke="var(--suave)" stroke-width="2.2"/></svg>Sin sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none" stroke="var(--oro)" stroke-width="2" stroke-dasharray="2 2"/></svg>Aún sin abrir</span>
      ${proxValido() ? `<span><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 1.5 20.5 11 11 20.5 1.5 11z" fill="none" stroke="var(--oro)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="11" cy="11" r="4.6" fill="var(--tarjeta)" stroke="var(--suave)" stroke-width="1.8"/></svg>Mi próximo parador</span>` : ""}
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="var(--tarjeta)" stroke="var(--vino)" stroke-width="2.6"/><text x="11" y="15.4" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="12" fill="var(--tinta)">3</text></svg>Varios juntos: toca para acercar</span>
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
// Paradores que en pantalla quedarían uno encima de otro (centros a menos de dos radios) se juntan en un círculo con su número.
// Al acercar el mapa se separan solos; tocar el círculo acerca el mapa a ese grupo.
let gruposMapa = [];
function agrupar(L, rPx, k){
  const lim = 2 * rPx / k, grupos = [];
  for (const p of L){ const g = grupos.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < lim); g ? g.push(p) : grupos.push([p]); }
  // Segunda pasada: los círculos con número son más grandes que un punto, así que se siguen juntando los que aún se pisarían
  const centro = g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length];
  const radio = g => g.length === 1 ? rPx * 1.2 : radioGrupo(g.length) * escalaPunto();
  for (let cambio = true; cambio;){
    cambio = false;
    for (let i = 0; i < grupos.length && !cambio; i++) for (let j = i + 1; j < grupos.length && !cambio; j++){
      const a = centro(grupos[i]), b = centro(grupos[j]);
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) * k < radio(grupos[i]) + radio(grupos[j])){ grupos[i] = grupos[i].concat(grupos.splice(j, 1)[0]); cambio = true; }
    }
  }
  return grupos;
}
const radioGrupo = n => 14.5 + Math.min(n, 9) * .5;                // radio del círculo con número, en píxeles
function puntosMapa(){
  const svg = $("#mapa-svg"); if (!svg) return;
  svg.setAttribute("viewBox", VB.join(" "));
  const k = escalaPx() || 0.4, ms = escalaPunto();
  const ico = VB[2] <= MAPA.W / 1.5;                              // con el mapa acercado, cada punto lleva el dibujo de su edificio
  const r = (ico ? 11.5 : 8.5) * ms / k, rv = (ico ? 13.5 : 12) * ms / k;
  const orden = P.slice().sort((a, b) => visitado(a) - visitado(b));
  const nombres = VB[2] <= MAPA.W / 2.8;                          // con el mapa muy acercado, se ponen los nombres
  const dentro = p => p.x > VB[0] - 20 && p.x < VB[0] + VB[2] + 20 && p.y > VB[1] - 20 && p.y < VB[1] + VB[3] + 20;
  const px = proxValido();
  gruposMapa = agrupar(orden.filter(p => p.x != null), (ico ? 11.5 : 8.5) * ms, k);          // se juntan los que se pisan (dos radios de distancia)
  const sueltos = [], dibujo = gruposMapa.map(g => {
    if (g.length === 1){ sueltos.push(g[0]); return pintarPunto(g[0]); }
    const cx = g.reduce((t, p) => t + p.x, 0) / g.length, cy = g.reduce((t, p) => t + p.y, 0) / g.length;
    const hechos = g.filter(visitado).length, R = radioGrupo(g.length) * ms / k, fs = 15 * ms / k;
    const bx = cx + R * .74, by = cy - R * .74, br = R * .4;
    const chk = hechos ? `<circle class="bad" cx="${bx}" cy="${by}" r="${br}" style="stroke-width:${1.5 / k}"/><path class="ck" d="M${bx - br * .5} ${by} l${br * .35} ${br * .38} l${br * .65} -${br * .72}" style="stroke-width:${2 / k}"/>` : "";
    return `<g class="m-g${hechos === g.length ? " todo" : ""}${px && g.some(p => p.id === px.id) ? " prox" : ""}" data-n="${g.length}"><circle class="f" cx="${cx}" cy="${cy}" r="${R}" style="stroke-width:${3 / k}"/><circle class="a" cx="${cx}" cy="${cy}" r="${R + 3.5 / k}" style="stroke-width:${1.5 / k}"/><text class="cn" x="${cx}" y="${cy + fs * .36}" font-size="${fs}">${g.length}</text>${chk}</g>`;
  });
  function pintarPunto(p){
    const v = visitado(p), rr = v ? rv : r, s = rr * 0.024, esProx = px && px.id === p.id;
    const cls = `m-p${v ? " v" : ""}${p.abierto ? "" : " n"}${esProx ? " prox" : ""}`, disco = `<circle class="f" cx="${p.x}" cy="${p.y}" r="${rr}" style="stroke-width:${(v ? 1.5 : 2) / k}"/>`;
    const rombo = esProx ? `<path class="px" d="M${p.x} ${p.y - rr * 1.6} L${p.x + rr * 1.6} ${p.y} L${p.x} ${p.y + rr * 1.6} L${p.x - rr * 1.6} ${p.y} Z" style="stroke-width:${3 / k}"/>` : "";
    if (!ico) return `<g class="${cls}">${rombo}${disco}${v ? `<path class="ck" d="M${p.x - rr * .45} ${p.y} l${rr * .3} ${rr * .32} l${rr * .55} -${rr * .6}" style="stroke-width:${2.4 / k}"/>` : ""}</g>`;
    const ic = `<g class="ic" transform="translate(${p.x} ${p.y}) scale(${s}) translate(-60 -63)" style="stroke-width:${(1.7 / k / s).toFixed(2)}">${TIPO_IC[p.tipo] || TIPO_IC.moderno}</g>`;
    const bx = p.x + rr * .74, by = p.y - rr * .74, br = rr * .46;
    const chk = v ? `<circle class="bad" cx="${bx}" cy="${by}" r="${br}" style="stroke-width:${1.5 / k}"/><path class="ck" d="M${bx - br * .5} ${by} l${br * .35} ${br * .38} l${br * .65} -${br * .72}" style="stroke-width:${2 / k}"/>` : "";
    return `<g class="${cls}">${rombo}${disco}${ic}${chk}</g>`;
  }
  $("#m-puntos").innerHTML = dibujo.join("") + (nombres ? sueltos.filter(dentro).map(p => `<text class="m-t" x="${p.x + (visitado(p) ? rv : r) + 3 / k}" y="${p.y + 4.5 / k}" font-size="${13 * ms / k}" stroke-width="${3.5 / k}" aria-hidden="true">${esc(p.nom)}</text>`).join("") : "");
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
  function zona(c){ acercarA(P.filter(p => p.ccaa === c && p.x != null)); }
  function acercarA(L){                                             // acerca el mapa a un grupo de paradores (una comunidad, o los de un círculo con número)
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
      const grupo = cerca.length ? gruposMapa.find(g => g.length > 1 && g.includes(cerca[0])) : null;
      if (grupo && VB[2] > MAPA.W / 6 * 1.05){ acercarA(grupo); $("#mapa-zona").value = ""; }          // un círculo con número: se acerca el mapa a esos paradores
      else if (cerca.length === 1){ desde = "#mapa"; store.set("paradores-desde", desde); ir("#p/" + cerca[0].id); }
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

