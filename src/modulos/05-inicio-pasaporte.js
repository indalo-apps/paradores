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
    <div class="saludo"><div><h1 class="hola">Hola${S.nombre ? ", " + esc(S.nombre) : ""}</h1><p class="sub">Tu pasaporte de Paradores</p></div>
      <img class="logo-mini" src="logo-paradores.svg" alt="Paradores, hoteles y restaurantes, 1928" width="96" height="46"></div>
    <div class="cuenta">
      <svg class="cuenta-sello" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" fill="none" stroke="var(--tinta-sello)" stroke-width="3.2"/><circle cx="60" cy="60" r="45" fill="none" stroke="var(--tinta-sello)" stroke-width="1.2"/>
        <text x="60" y="68" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n > 99 ? 32 : 40}" fill="var(--tinta-sello)">${n}</text></svg>
      <div class="cuenta-t" style="flex:1;min-width:0">
        <b>${n === 0 ? "Aún no hay sellos" : n === 1 ? "Has estado en 1 parador" : `Has estado en ${n} paradores`}</b>
        <span>${n === 0 ? `Marca los que conoces (hay ${TOTAL}).` : n >= TOTAL ? "¡Los tienes todos!" : `de ${TOTAL}. Te faltan ${TOTAL - n}.`}</span>
        <div class="barra" role="img" aria-label="${pct} por ciento"><i style="width:${pct}%"></i></div>
      </div>
    </div>
    <div class="acciones-inicio">
      <button type="button" class="btn btn-1 btn-ancho" id="ini-marcar">⭐ ${n === 0 ? "Poner mi primer sello" : "Poner más sellos"}</button>
      ${n ? `<div class="atajos"><button type="button" class="btn btn-2" data-ir="#viajes">${ico("viajes")}<span>Viajes</span></button><button type="button" class="btn btn-2" data-ir="#medallas">${ico("medalla")}<span>Medallas</span></button><button type="button" class="btn btn-2" data-ir="#cifras">${ico("cifras")}<span>Cifras</span></button></div>` : ""}
    </div>
    ${cajaProximo()}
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
  ligarProximo();
}

/* ---------- Pasaporte ---------- */
let filtroPas = "todos", textoPas = "";
const TXT_PAS = " Toca un parador para ver sus fotos y ponerle tu sello.";
function pintarPasaporte(m){
  m.innerHTML = `<section class="pantalla">
    <div class="portada"><div><h1>Mi pasaporte</h1><p class="portada-n">${S.nombre ? "Pasaporte de " + esc(S.nombre) : "Pasaporte de Paradores"}</p></div>
      <div class="portada-c" aria-hidden="true"><b>${nVisitados()}</b><span>de ${TOTAL}</span></div></div>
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
    return `<div class="grupo" id="g-${i}"><h2>${esc(ccNom(c))}</h2><span class="pag-n" aria-hidden="true">Página ${i + 1}</span><span data-cc="${i}">${hechos} de ${tot.length}</span></div><div class="sellos">${g.map(p => selloBoton(p, "#pasaporte", modoMarcar)).join("")}</div>`;
  }).join("");
}
function actualizarCuentas(){
  const pc = $(".portada-c b"); if (pc) pc.textContent = nVisitados();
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
  if (v && (v.f || v.con || v.nota || v.rin || v.plato)){
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { delete S.v[p.id]; guardar(); cerrarVentana(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}.`, deshacer); };
    return;
  }
  if (v){ delete S.v[p.id]; guardar(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`, deshacer); return; }
  const antes = medallasAhora();
  S.v[p.id] = {f: "", con: "", nota: "", rin: "", plato: "", t: Date.now()};
  guardar(); refrescarMarca(p, true);
  const nuevas = nuevasMedallas(antes);
  aviso(`¡Sello puesto en ${p.nom}! Llevas ${nVisitados()} de ${TOTAL}.` + (nuevas.length ? ` 🏅 Nueva medalla: ${nuevas.join(" y ")}.` : ""), deshacer);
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

