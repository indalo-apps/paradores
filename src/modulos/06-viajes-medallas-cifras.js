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
    ${top5HTML()}
    <div id="viajes-lista">${grupos.map(([a, L]) => `<div class="grupo"><h2>${a ? a : "Sin fecha"}</h2><span>${L.length === 1 ? "1 parador" : L.length + " paradores"}</span></div>
      <ul class="lista">${L.map(({p, v}) => `<li><button type="button" class="viaje" data-id="${p.id}" data-ir="#p/${p.id}" data-desde="#viajes"><span class="mini">${sello(p, {insignia: false})}</span>
        <span class="vi-t"><b>${esc(titulo(p))}</b><span class="vi-s">${esc(p.prov)}${v.f ? " · " + esc(fechaTexto(v.f)) : ""}${v.con ? " · con " + esc(v.con) : ""}</span>${v.rin ? `<span class="vi-s">Mi rincón: ${esc(v.rin)}</span>` : ""}${v.plato ? `<span class="vi-s">Lo mejor que comí: ${esc(v.plato)}</span>` : ""}${v.nota ? `<span class="vi-n">«${esc(v.nota)}»</span>` : ""}</span></button></li>`).join("")}</ul>`).join("")}</div></section>`;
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

/* ---------- Medallas (colecciones) ---------- */
// Los tipos de edificio se agrupan para que cada colección tenga un tamaño razonable
const GRUPOS_TIPO = [
  ["castillos", "Castillos", ["castillo"], "castillo"],
  ["palacios", "Palacios", ["palacio"], "palacio"],
  ["conventos", "Conventos y monasterios", ["convento", "monasterio"], "convento"],
  ["casonas", "Casonas y pazos", ["casona", "pazo"], "casona"],
  ["hospitales", "Hospitales históricos", ["hospital"], "hospital"],
  ["singulares", "Edificios singulares", ["molino", "edificio"], "molino"],
  ["modernos", "Edificios modernos", ["moderno"], "moderno"]
];
const TOT_CC = new Set(ABIERTOS.map(p => p.ccaa)).size, TOT_PR = new Set(ABIERTOS.map(p => p.prov)).size;
function colecciones(){
  const C = [], n = nVisitados();
  const lista = (sec, id, nombre, sub, L, glifo) => C.push({sec, id, nombre, sub, ids: L.map(p => p.id), tot: L.length, hechos: L.filter(visitado).length, glifo});
  const hito = (id, nombre, sub, tot, hechos) => C.push({sec: "hito", id, nombre, sub, ids: [], tot, hechos: Math.min(hechos, tot), glifo: {n: tot}});
  const ccV = new Set(ABIERTOS.filter(visitado).map(p => p.ccaa)).size;
  const tiposV = GRUPOS_TIPO.filter(g => ABIERTOS.some(p => visitado(p) && g[2].includes(p.tipo))).length;
  hito("h1", "Primer sello", "", 1, n);
  hito("h10", "10 paradores", "", 10, n);
  hito("h25", "25 paradores", "", 25, n);
  hito("h50", "La mitad: 50 paradores", "", 50, n);
  hito("h75", "75 paradores", "", 75, n);
  hito("hall", "Todos los " + TOTAL, "", TOTAL, n);
  hito("hcc5", "Viajera: 5 comunidades", "", 5, ccV);
  hito("hcc10", "Viajera: 10 comunidades", "", 10, ccV);
  hito("htipos", "Un parador de cada tipo", "castillo, palacio, convento…", GRUPOS_TIPO.length, tiposV);
  for (const [id, nom, tipos, g] of GRUPOS_TIPO){ const L = ABIERTOS.filter(p => tipos.includes(p.tipo)); if (L.length) lista("tipo", id, nom, "", L, {tipo: g}); }
  for (const c of CCAA_ORDEN){ const L = ABIERTOS.filter(p => p.ccaa === c); if (L.length >= 2) lista("ccaa", "cc-" + c, ccNom(c), "", L, {pin: 1}); }
  lista("ccaa", "islas", "Las islas", "Canarias y Baleares", ABIERTOS.filter(p => p.ccaa === "Canarias" || p.ccaa === "Islas Baleares"), {pin: 1});
  return C;
}
const medallasAhora = () => new Set(colecciones().filter(c => c.hechos >= c.tot).map(c => c.id));
const nuevasMedallas = antes => colecciones().filter(c => c.hechos >= c.tot && !antes.has(c.id)).map(c => c.nombre);
function medalla(c){
  const hecha = c.hechos >= c.tot, g = c.glifo || {};
  const glifo = g.tipo ? `<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 -.5) scale(.5)">${TIPO_IC[g.tipo]}</g>`
    : g.pin ? `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(17.6 17) scale(1.2)">${IC.pin}</g>`
    : `<text x="32" y="${String(g.n).length > 2 ? 38 : 40}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${String(g.n).length > 2 ? 20 : 26}">${g.n}</text>`;
  return `<svg class="medalla${hecha ? " oro" : ""}" viewBox="0 0 64 64" aria-hidden="true"><circle class="m-a" cx="32" cy="32" r="29"/><circle class="m-b" cx="32" cy="32" r="23"/>${glifo}${hecha ? '<circle class="m-ok" cx="51" cy="51" r="10"/><path class="m-ck" d="m46.5 51 3.3 3.3 5.7-6.6"/>' : ""}</svg>`;
}
function pintarMedallas(m){
  const C = colecciones(), hechas = C.filter(c => c.hechos >= c.tot).length;
  const fila = c => {
    const hecha = c.hechos >= c.tot, pct = Math.round(c.hechos / c.tot * 100);
    const cuerpo = `${medalla(c)}<span class="med-t"><b>${esc(c.nombre)}</b><span>${hecha ? "✓ Conseguida" : `${c.hechos} de ${c.tot}`}${c.sub ? " · " + esc(c.sub) : ""}</span><span class="barra" aria-hidden="true"><i style="width:${pct}%"></i></span></span>`;
    return `<li>${c.ids.length ? `<button type="button" class="fila-med${hecha ? " hecha" : ""}" data-med="${esc(c.id)}">${cuerpo}${ico("der")}</button>` : `<div class="fila-med${hecha ? " hecha" : ""}">${cuerpo}</div>`}</li>`;
  };
  const sec = (s, tit) => { const L = C.filter(c => c.sec === s); return `<div class="grupo"><h2>${tit}</h2><span>${L.filter(c => c.hechos >= c.tot).length} de ${L.length}</span></div><ul class="lista">${L.map(fila).join("")}</ul>`; };
  m.innerHTML = `<section class="pantalla"><h1>Mis medallas</h1>
    <p class="sub">${hechas === 0 ? "Aún no tienes ninguna." : hechas === 1 ? "Tienes 1 medalla." : `Tienes ${hechas} medallas.`} Se consiguen poniendo sellos: cada colección completa da una medalla. Sin prisas ni reloj.</p>
    ${sec("hito", "Tus metas")}${sec("tipo", "Por tipo de edificio")}${sec("ccaa", "Por comunidad")}</section>`;
  $$("[data-med]", m).forEach(b => b.onclick = () => {
    const c = colecciones().find(x => x.id === b.dataset.med); if (!c) return;
    const L = c.ids.map(id => PID[id]).sort((a, b) => visitado(a) - visitado(b));
    ventana(`<h2>${esc(c.nombre)}</h2><p class="sub">${c.hechos >= c.tot ? "✓ Medalla conseguida" : `Llevas ${c.hechos} de ${c.tot}. Primero salen los que te faltan.`}</p>
      <ul class="lista">${L.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#medallas" data-cierra><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : " · te falta"}</span></span></button></li>`).join("")}</ul>`, c.nombre);
  });
}

/* ---------- Mis cifras y tarjeta para compartir ---------- */
let anioCifras = "";
const plural = (n, s, p) => n + " " + (n === 1 ? s : p);
function aniosVisitas(){ return [...new Set(Object.entries(S.v).filter(([id, v]) => PID[id] && PID[id].abierto && PID[id].espana && v.f).map(([, v]) => v.f.slice(0, 4)))].sort().reverse(); }
function cifras(anio){
  const L = Object.entries(S.v).filter(([id]) => PID[id] && PID[id].abierto && PID[id].espana).map(([id, v]) => ({p: PID[id], v}));
  const F = anio ? L.filter(x => x.v.f && x.v.f.slice(0, 4) === anio) : L, ps = F.map(x => x.p);
  const d = {anio, n: ps.length, ps, cc: new Set(ps.map(p => p.ccaa)).size, pr: new Set(ps.map(p => p.prov)).size, porAnio: {}};
  L.forEach(x => { if (x.v.f){ const a = x.v.f.slice(0, 4); d.porAnio[a] = (d.porAnio[a] || 0) + 1; } });
  if (ps.length){
    d.antiguo = ps.reduce((a, b) => b.anio < a.anio ? b : a); d.nuevo = ps.reduce((a, b) => b.anio > a.anio ? b : a);
    d.norte = ps.reduce((a, b) => b.lat > a.lat ? b : a); d.sur = ps.reduce((a, b) => b.lat < a.lat ? b : a);
    const cuenta = GRUPOS_TIPO.map(g => [g[1], ps.filter(p => g[2].includes(p.tipo)).length]).sort((a, b) => b[1] - a[1]);
    if (ps.length >= 3 && cuenta[0][1] >= 2) d.tipo = cuenta[0];
    const con = {}; F.forEach(x => { const k = norm(x.v.con || "").trim(); if (k) (con[k] = con[k] || {n: 0, t: x.v.con}).n++; });
    const mejor = Object.values(con).sort((a, b) => b.n - a.n)[0]; if (mejor && mejor.n >= 2) d.con = mejor;
  }
  return d;
}
function pintarCifras(m){
  const anios = aniosVisitas();
  if (anioCifras && !anios.includes(anioCifras)) anioCifras = "";
  const d = cifras(anioCifras), fila = (t, v, s) => `<dt>${t}</dt><dd>${v}${s ? `<small>${s}</small>` : ""}</dd>`;
  const aniosOrd = Object.keys(d.porAnio).sort().reverse(), maxA = Math.max(4, ...Object.values(d.porAnio));
  const mejorAnio = aniosOrd.slice().sort((a, b) => d.porAnio[b] - d.porAnio[a])[0];
  m.innerHTML = `<section class="pantalla"><h1>Mis cifras</h1>
    <p class="sub">${anioCifras ? "Tu año " + esc(anioCifras) + "." : "Todos tus viajes juntos."}</p>
    ${anios.length ? `<label class="campo"><span>Ver</span><select id="c-anio"><option value="">Todos los años</option>${anios.map(a => `<option value="${a}"${a === anioCifras ? " selected" : ""}>${a}</option>`).join("")}</select></label>` : ""}
    ${d.n ? `<dl class="datos cifras">
      ${fila("Paradores", anioCifras ? plural(d.n, "parador", "paradores") : `${d.n} de ${TOTAL}`)}
      ${fila("Comunidades", `${d.cc} de ${TOT_CC}`, "comunidades y ciudades autónomas")}
      ${fila("Provincias", `${d.pr} de ${TOT_PR}`)}
      ${fila("Más antiguo", esc(titulo(d.antiguo)), "es parador desde " + d.antiguo.anio)}
      ${fila("Más reciente", esc(titulo(d.nuevo)), "es parador desde " + d.nuevo.anio)}
      ${fila("Más al norte", esc(titulo(d.norte)))}
      ${fila("Más al sur", esc(titulo(d.sur)))}
      ${d.tipo ? fila("Tipo favorito", esc(d.tipo[0]), plural(d.tipo[1], "de tus paradores", "de tus paradores")) : ""}
      ${d.con ? fila("Más veces con", esc(d.con.t), plural(d.con.n, "parador", "paradores")) : ""}
      ${!anioCifras && aniosOrd.length >= 2 && d.porAnio[mejorAnio] >= 2 ? fila("Mejor año", mejorAnio, plural(d.porAnio[mejorAnio], "parador", "paradores")) : ""}
    </dl>
    ${!anioCifras && aniosOrd.length >= 2 ? `<h2 style="margin-top:18px">Paradores por año</h2><ul class="anios" role="list">${aniosOrd.map(a => `<li><span class="an">${a}</span><span class="barra" aria-hidden="true"><i style="width:${Math.round(d.porAnio[a] / maxA * 100)}%"></i></span><b>${d.porAnio[a]}<span class="sr-only"> ${d.porAnio[a] === 1 ? "parador" : "paradores"}</span></b></li>`).join("")}</ul>` : ""}
    <button type="button" class="btn btn-1 btn-ancho" id="c-compartir" style="margin-top:16px">${ico("compartir")}Compartir mi tarjeta</button>`
    : `<p class="vacio">${anioCifras ? "No tienes sellos con fecha de ese año." : "Cuando pongas tus primeros sellos, aquí verás tus cifras."}</p>${anios.length || Object.keys(S.v).length ? "" : `<button type="button" class="btn btn-1 btn-ancho" id="c-marcar">⭐ Poner mis sellos</button>`}`}
  </section>`;
  const sa = $("#c-anio"); if (sa) sa.onchange = () => { anioCifras = sa.value; pintarCifras(m); const s2 = $("#c-anio"); if (s2) s2.focus(); };
  const cm = $("#c-marcar"); if (cm) cm.onclick = () => { modoMarcar = true; ir("#pasaporte"); };
  const cs = $("#c-compartir"); if (cs) cs.onclick = () => compartirTarjeta(d);
}
function tarjetaSVG(d){
  const crema = "#f7f1e6", oro = "#e6c47e", fn = String(d.n).length > 2 ? 170 : 210;
  const cc = plural(d.cc, "comunidad", "comunidades"), pr = plural(d.pr, "provincia", "provincias");
  const ps = d.ps.slice().sort((a, b) => ordenAZ(a.nom, b.nom)), ver = ps.length > 18 ? ps.slice(0, 17) : ps, mas = ps.length - ver.length;
  const celdas = ver.map(p => ({t: p.tipo})).concat(mas ? [{mas}] : []), filas = [];
  for (let i = 0; i < celdas.length; i += 6) filas.push(celdas.slice(i, i + 6));
  const circ = filas.map((f, r) => f.map((c, i) => {
    const cx = 540 + (i - (f.length - 1) / 2) * 140, cy = 935 + r * 125;
    return `<circle cx="${cx}" cy="${cy}" r="50" fill="rgba(255,255,255,.07)" stroke="${crema}" stroke-width="5"/>` + (c.mas
      ? `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="40" fill="${crema}">+${c.mas}</text>`
      : `<g transform="translate(${cx - 57} ${cy - 61}) scale(.95)" fill="none" stroke="${crema}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${TIPO_IC[c.t] || TIPO_IC.moderno}</g>`);
  }).join("")).join("");
  const T = (x, y, tam, col, txt, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${tam}" fill="${col}" ${extra}>${txt}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label="${esc(`Tarjeta: ${plural(d.n, "parador", "paradores")}, ${cc}, ${pr}`)}">
    <rect width="1080" height="1350" fill="#7a1f2b"/><rect x="36" y="36" width="1008" height="1278" rx="30" fill="none" stroke="${crema}" stroke-opacity=".55" stroke-width="4"/>
    ${T(540, 150, 46, oro, "MIS PARADORES", 'letter-spacing="12"')}${T(540, 228, 68, crema, d.anio ? "MI AÑO " + esc(d.anio) : "MI PASAPORTE", 'font-weight="700"')}
    <circle cx="540" cy="505" r="205" fill="rgba(255,255,255,.07)" stroke="${crema}" stroke-width="10"/><circle cx="540" cy="505" r="172" fill="none" stroke="${crema}" stroke-width="3"/>
    ${T(540, Math.round(505 + fn * .36), fn, crema, d.n, 'font-weight="700"')}${T(540, 770, 50, crema, d.anio ? (d.n === 1 ? "parador" : "paradores") : "de " + TOTAL + " paradores")}
    ${T(540, 835, 44, oro, cc + " · " + pr)}${circ}${T(540, 1282, 32, oro, esc(S.nombre ? "El pasaporte de " + S.nombre : "Mi pasaporte de Paradores"))}</svg>`;
}
function svgAPng(svg){
  return new Promise((ok, ko) => {
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; c.getContext("2d").drawImage(img, 0, 0, 1080, 1350); c.toBlob(b => b ? ok(b) : ko(new Error("png")), "image/png"); };
    img.onerror = () => ko(new Error("svg"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
// Como la copia de seguridad: la imagen se prepara primero y se comparte después, con un toque nuevo
async function compartirTarjeta(d){
  const svg = tarjetaSVG(d);
  ventana(`<h2>Tu tarjeta</h2><p class="sub">Para enseñarla a quien tú quieras. Solo lleva tus cifras, ningún dato más.</p>
    <div class="tarjeta-prev">${svg}</div><p id="tj-res" role="status"></p>
    <div class="acciones"><button type="button" class="btn btn-1" id="tj-compartir" disabled>Preparando…</button><button type="button" class="btn btn-2" data-cierra>Cerrar</button></div>`, "Tarjeta para compartir");
  try {
    const blob = await svgAPng(svg), nombre = `Mis Paradores - ${d.anio || "pasaporte"}.png`, file = new File([blob], nombre, {type: "image/png"});
    const puede = !!(navigator.canShare && navigator.canShare({files: [file]})), b = $("#tj-compartir"); if (!b) return;
    b.disabled = false; b.textContent = puede ? "Compartir la tarjeta" : "Descargar la tarjeta";
    b.onclick = async () => {
      const res = $("#tj-res");
      try {
        if (puede){ try { await navigator.share({files: [file], title: "Mis Paradores"}); } catch(e){ if (e.name === "AbortError"){ res.textContent = "No se ha compartido. Toca el botón para intentarlo otra vez."; return; } throw e; } }
        else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
        cerrarVentana(); aviso(puede ? "✓ Tarjeta compartida." : "✓ Tarjeta descargada: " + nombre);
      } catch(e){ res.textContent = "No se ha podido compartir la tarjeta."; }
    };
  } catch(e){ const r = $("#tj-res"), b = $("#tj-compartir"); if (r) r.textContent = "No se ha podido preparar la tarjeta."; if (b) b.textContent = "No disponible"; }
}

