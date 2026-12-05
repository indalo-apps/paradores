/* ---------- Ficha ---------- */
function pintarFicha(m, p){
  const v = S.v[p.id], fs = p.fotos;
  m.innerHTML = `<section class="pantalla">
    <h1 class="ficha-tit">${esc(titulo(p))}</h1>
    <p class="sub">${esc(p.prov)}${ccNom(p.ccaa) !== p.prov ? " · " + esc(ccNom(p.ccaa)) : ""}</p>
    <div class="caja caja-sello" id="caja-visita"></div>
    ${fs.length ? `<div class="fotos" id="fotos" tabindex="0" role="group" aria-label="Fotos del parador">${fs.map((f, i) => `<figure><button type="button" class="foto-btn" data-i="${i}" aria-label="Ver la foto ${i + 1} de ${fs.length} a pantalla completa">${imgFoto(f, 960, f.pie ? f.pie : `Foto ${i + 1} de ${fs.length} del ${titulo(p)}`)}</button><figcaption>${credito(f)}</figcaption></figure>`).join("")}</div>
      ${fs.length > 1 ? `<div class="gal-nav"><button type="button" class="btn btn-2 btn-p" id="f-ant">${ico("atras")}Anterior</button><span id="f-cuenta" aria-live="polite">Foto 1 de ${fs.length}</span><button type="button" class="btn btn-2 btn-p" id="f-sig">Siguiente${ico("der")}</button></div>` : `<p class="ayuda" style="margin-top:6px">Toca la foto para verla grande.</p>`}`
      : `<div class="sin-foto"><div>${sello(p, {forzar: false})}<p>Todavía no hay fotos libres de este parador. Puedes ver las suyas en la web de Paradores.</p></div></div>`}
    <dl class="datos"><dt>Edificio</dt><dd>${esc(p.ed)}</dd>
      <dt>${p.abierto ? "Parador desde" : "Apertura"}</dt><dd>${p.abierto ? p.anio : "Aún no ha abierto"}</dd></dl>
    ${p.hist ? `<div class="caja historia"><h2>Su historia</h2><p>${esc(p.hist.t)}</p><p class="ayuda">Resumen de lo que cuenta Paradores de Turismo en <a href="${esc(p.hist.f)}" target="_blank" rel="noopener">su web oficial</a><span class="sr-only"> (se abre fuera de la app)</span>.</p></div>` : ""}
    <div class="caja"><h2>Mis fotos</h2><div id="mis-fotos" class="mis-fotos"></div>
      <label class="btn btn-2 btn-ancho" for="subir-fotos">${ico("foto")}Añadir fotos mías</label>
      <input id="subir-fotos" type="file" accept="image/*" multiple class="sr-only">
      <p class="ayuda">Se guardan solo en este iPhone. Haz de vez en cuando una copia en Ajustes.</p></div>
    <div class="enlaces">
      ${p.abierto && !v ? `<button type="button" class="btn btn-2" id="prox">${etiquetaProx(p)}</button>` : ""}
      <button type="button" class="btn btn-2" id="quiero" aria-pressed="${!!S.quiero[p.id]}">${ico("corazon")}${S.quiero[p.id] ? "✓ En «Quiero ir»" : "Quiero ir"}</button>
      ${p.web ? `<a class="btn btn-3" href="https://paradores.es/es/${p.web}" target="_blank" rel="noopener">${ico("web")}Ver en la web de Paradores<span class="sr-only"> (se abre fuera de la app)</span></a>` : ""}
      <a class="btn btn-3" href="https://maps.apple.com/?q=${encodeURIComponent(titulo(p))}&ll=${p.lat},${p.lon}" target="_blank" rel="noopener">${ico("ruta")}Cómo llegar<span class="sr-only"> (abre Mapas)</span></a>
      <a class="btn btn-3" href="${urlGoogleMaps(p)}" target="_blank" rel="noopener">${ico("ruta")}Ver en Google Maps<span class="sr-only"> (se abre fuera de la app)</span></a>
    </div>
  </section>`;
  cajaVisita(p);
  const pr = $("#prox"); if (pr) pr.onclick = () => ventanaProx(p);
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
    <img class="foto-grande" src="${fotoSrc(f, 960)}"${f.an ? ` width="${f.an}" height="${f.al}"` : ""} data-wk="${fotoUrl(f, 960)}" alt="${esc(f.pie ? f.pie : `Foto ${i + 1} de ${n} del ${titulo(p)}`)}" crossorigin="anonymous" onerror="fotoFalla(this)">
    <p class="q-cred">${credito(f)}</p>
    <div class="gal-nav">${n > 1 ? `<button type="button" class="btn btn-2 btn-p" id="v-ant">${ico("atras")}Anterior</button><span>Foto ${i + 1} de ${n}</span><button type="button" class="btn btn-2 btn-p" id="v-sig">Siguiente${ico("der")}</button>` : ""}</div>
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Cerrar</button></div>`, "Foto a pantalla completa");
  if (n > 1){ $("#v-ant").onclick = () => verFoto(p, (i + n - 1) % n); $("#v-sig").onclick = () => verFoto(p, (i + 1) % n); }
}
function cajaVisita(p){
  const c = $("#caja-visita"), v = S.v[p.id];
  if (!p.abierto && !v){ c.innerHTML = `<h2>Mi sello</h2><p>Este parador todavía no ha abierto. Cuando abra, podrás poner aquí tu sello.</p>`; return; }
  if (!v){
    c.innerHTML = `<h2>Mi sello</h2>
      <button type="button" class="btn btn-1 btn-ancho" id="poner">⭐ He estado aquí</button>`;
    $("#poner").onclick = () => sellarFicha(p);
    return;
  }
  c.innerHTML = `<h2>Mi sello</h2><div class="visita">${sello(p, {w: 960, tinta: true})}<div>
      <p><b>${v.f ? "Fui en " + esc(fechaTexto(v.f)) : "✓ He estado aquí"}</b></p>
      ${v.con ? `<p>Con ${esc(v.con)}</p>` : ""}</div></div>
    ${v.nota ? `<p class="nota">«${esc(v.nota)}»</p>` : ""}
    ${v.rin ? `<p><b>Mi rincón favorito:</b> ${esc(v.rin)}</p>` : ""}${v.plato ? `<p><b>Lo mejor que comí:</b> ${esc(v.plato)}</p>` : ""}
    <div class="acciones"><button type="button" class="btn btn-2" id="editar">${v.f || v.con || v.nota || v.rin || v.plato ? "Cambiar lo apuntado" : "Apuntar cuándo y con quién"}</button><button type="button" class="btn btn-2" id="top5">${ico("trofeo")}${etiquetaTop(p)}</button>
      <button type="button" class="btn btn-3" id="quitar-sello">↩ Quitar el sello</button></div>`;
  $("#editar").onclick = () => formVisita(p);
  $("#quitar-sello").onclick = () => quitarSelloFicha(p);
  $("#top5").onclick = () => ventanaTop(p);
}
// Desde la ficha, «He estado aquí» pone el sello al momento (sin ventana). La fecha y lo demás se apuntan después, si se quiere.
function sellarFicha(p){
  if (S.v[p.id]) return;
  const antes = medallasAhora();
  S.v[p.id] = {f: "", con: "", nota: "", rin: "", plato: "", t: Date.now()};
  guardar(); render();
  estampar(p, nuevasMedallas(antes), () => {
    delete S.v[p.id]; guardar(); if (ruta() === "#p/" + p.id) render();
    aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`);
  });
}
function quitarSelloFicha(p){
  const viejo = S.v[p.id]; if (!viejo) return;
  const quitar = () => { delete S.v[p.id]; guardar(); cerrarVentana(true); render();
    aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`, () => { S.v[p.id] = viejo; guardar(); if (ruta() === "#p/" + p.id) render(); aviso(`Sello recuperado en ${p.nom}.`); }); };
  if (!(viejo.f || viejo.con || viejo.nota || viejo.rin || viejo.plato)) return quitar();
  ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
  $("#si-quitar").onclick = quitar;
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
      <label class="campo"><span>Mi rincón favorito</span><input id="fv-rin" value="${esc(v.rin || "")}" maxlength="120" placeholder="El patio, la terraza, la biblioteca…" autocomplete="off"></label>
      <label class="campo"><span>Lo mejor que comí</span><input id="fv-plato" value="${esc(v.plato || "")}" maxlength="120" placeholder="Un plato que recuerdes" autocomplete="off"></label>
      <p class="ayuda">Todo es opcional. Lo puedes cambiar cuando quieras.</p>
      <div class="acciones"><button type="submit" class="btn btn-1">${v.t ? "Guardar" : "⭐ Poner el sello"}</button>
        ${v.t ? `<button type="button" class="btn btn-3" id="fv-quitar">Quitar el sello</button>` : ""}</div>
    </form>`, v.t ? "Cambiar lo apuntado" : "Poner el sello");
  $("#f-visita").onsubmit = e => {
    e.preventDefault();
    const an = $("#fv-a").value, me = $("#fv-m").value;
    const nuevo = !S.v[p.id], antes = nuevo ? medallasAhora() : null;
    S.v[p.id] = {f: an ? (me ? an + "-" + me : an) : "", con: $("#fv-con").value.trim(), nota: $("#fv-nota").value.trim(), rin: $("#fv-rin").value.trim(), plato: $("#fv-plato").value.trim(), t: v.t || Date.now()};
    guardar(); cerrarVentana(); cajaVisita(p);
    if (nuevo) estampar(p, nuevasMedallas(antes));
  };
  const q = $("#fv-quitar");
  if (q) q.onclick = () => {
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { const viejo = S.v[p.id]; delete S.v[p.id]; guardar(); cerrarVentana(); render();
      aviso("Sello quitado.", () => { S.v[p.id] = viejo; guardar(); if (ruta() === "#p/" + p.id) render(); aviso(`Sello recuperado en ${p.nom}.`); }); };
  };
}
function estampar(p, nuevas = [], deshacer){
  const n = nVisitados(), reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frase = n >= TOTAL ? "¡Los tienes todos!" : n === 1 ? "¡Tu primer sello!" : n % 10 === 0 ? `¡Ya son ${n} paradores!` : `Llevas ${n} de ${TOTAL}`;
  const d = document.createElement("div"); d.className = "estampa"; d.innerHTML = `<div class="est-c">${sello(p, {w: 960, tinta: true})}<p>${esc(frase)}</p>${nuevas.length ? `<p class="est-med">🏅 Nueva medalla: ${esc(nuevas.join(" y "))}</p>` : ""}</div>`; d.setAttribute("aria-hidden", "true");
  document.body.appendChild(d);
  aviso(`¡Sello puesto! Ya llevas ${n} de ${TOTAL}.` + (nuevas.length ? ` 🏅 Nueva medalla: ${nuevas.join(" y ")}.` : ""), deshacer);
  if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
  setTimeout(() => d.remove(), (reducido ? 1300 : 1900) + (nuevas.length ? 900 : 0));
}

