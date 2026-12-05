/* ---------- Mi top 5 y mi próximo parador ---------- */
const topValido = () => (S.top || []).filter(id => PID[id] && S.v[id]);   // si se quita el sello, deja de verse (y vuelve si se recupera)
function etiquetaTop(p){ const i = topValido().indexOf(p.id); return i >= 0 ? `Mi nº ${i + 1} (cambiar)` : "Ponerlo en mi top 5"; }
function ventanaTop(p){
  const T = topValido(), actual = T.indexOf(p.id), n = actual >= 0 ? T.length : Math.min(5, T.length + 1);
  ventana(`<h2>Mi top 5</h2><p class="sub">${esc(titulo(p))}</p><p>¿En qué puesto lo quieres?</p>
    <ul class="lista">${[...Array(n).keys()].map(i => { const o = PID[T[i]];
      return `<li><button type="button" data-pos="${i}"><span class="top-n" aria-hidden="true">${i + 1}</span><span><b>Puesto ${i + 1}${i === 0 ? ": el que más me gustó" : ""}</b><span>${actual === i ? "Ahora está aquí" : o ? "Ahora: " + esc(titulo(o)) : "Libre"}</span></span></button></li>`; }).join("")}</ul>
    <p class="ayuda">Los demás se mueven para dejarle sitio${T.length >= 5 && actual < 0 ? "; el que está en el puesto 5 sale de la lista" : ""}.</p>
    <div class="acciones">${actual >= 0 ? `<button type="button" class="btn btn-3" id="top-quitar">Quitar de mi top 5</button>` : ""}<button type="button" class="btn btn-2" data-cierra>Cerrar</button></div>`, "Mi top 5");
  const volver = msg => { cerrarVentana(true); cajaVisita(p); const b = $("#top5"); if (b) b.focus(); aviso(msg); };
  $$("#dlg [data-pos]").forEach(b => b.onclick = () => {
    const i = +b.dataset.pos, resto = T.filter(id => id !== p.id); resto.splice(i, 0, p.id);
    S.top = resto.slice(0, 5); guardar(); volver(`${titulo(p)}: tu nº ${i + 1}.`);
  });
  const q = $("#top-quitar"); if (q) q.onclick = () => { S.top = T.filter(id => id !== p.id); guardar(); volver("Quitado de tu top 5."); };
}
function top5HTML(){
  const T = topValido(); if (!T.length) return "";
  return `<div class="caja top5"><h2>Mis cinco favoritos</h2><ol class="lista" role="list">${T.map((id, i) => { const p = PID[id], v = S.v[id];
    return `<li><button type="button" data-ir="#p/${id}" data-desde="#viajes"><span class="top-n" aria-hidden="true">${i + 1}</span><span><b><span class="sr-only">Puesto ${i + 1}: </span>${esc(titulo(p))}</b><span>${esc(p.prov)}${v.rin ? " · Mi rincón: " + esc(v.rin) : ""}</span></span></button></li>`; }).join("")}</ol></div>`;
}
const proxValido = () => { const x = S.prox; return x && PID[x.id] && PID[x.id].abierto && !visitado(PID[x.id]) ? x : null; };   // al poner el sello, deja de ser «el próximo»
function diasPara(f){ if (!f) return null; const [a, m, d] = f.split("-").map(Number), t = new Date(); return Math.round((new Date(a, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); }
const textoDias = n => n === 0 ? "¡Es hoy!" : n === 1 ? "¡Es mañana!" : n > 1 ? `Faltan ${n} días` : n === -1 ? "Era ayer." : `Era hace ${-n} días.`;
const fechaLarga = f => { const [a, m, d] = f.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${a}`; };
function etiquetaProx(p){ return ico("calendario") + (S.prox && S.prox.id === p.id ? "✓ Mi próximo parador (cambiar)" : "Es mi próximo parador"); }
function ventanaProx(p){
  const x = S.prox && S.prox.id === p.id ? S.prox : null;
  ventana(`<h2>Mi próximo parador</h2><p class="sub">${esc(titulo(p))}</p>
    <form id="f-prox"><label class="campo"><span>¿Qué día vas? (si todavía no lo sabes, déjalo en blanco)</span><input type="date" id="pr-f" value="${esc(x ? x.f : "")}"></label>
      <div class="acciones"><button type="submit" class="btn btn-1">Guardar</button>${x ? `<button type="button" class="btn btn-3" id="pr-quitar">Ya no es mi próximo</button>` : ""}</div></form>
    <p class="ayuda">Los paradores se reservan en la web de Paradores: lo encontrarás en el inicio y en la ficha.</p>`, "Mi próximo parador");
  const hecho = msg => { cerrarVentana(true); if (ruta() === "#inicio" || ruta() === "") render(); else { const b = $("#prox"); if (b) { b.innerHTML = etiquetaProx(p); b.focus(); } } aviso(msg); };
  $("#f-prox").onsubmit = e => { e.preventDefault(); const f = $("#pr-f").value; S.prox = {id: p.id, f: /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : ""}; guardar(); hecho(S.prox.f ? "Apuntado. " + textoDias(diasPara(S.prox.f)) : "Apuntado como tu próximo parador."); };
  const q = $("#pr-quitar"); if (q) q.onclick = () => { S.prox = null; guardar(); hecho("Quitado."); };
}
function cajaProximo(){
  const x = proxValido(); if (!x) return "";
  const p = PID[x.id], dias = diasPara(x.f), paso = dias != null && dias < 0;
  return `<div class="proximo" role="group" aria-label="Mi próximo parador"><h2>Mi próximo parador</h2>
    <button type="button" class="prox-t" data-ir="#p/${p.id}" data-desde="#inicio"><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${x.f ? " · " + esc(fechaLarga(x.f)) : " · sin fecha todavía"}</span></button>
    ${x.f ? `<p class="prox-d"><b>${esc(textoDias(dias))}</b>${paso ? " ¿Ya has estado?" : ""}</p>` : ""}
    <div class="acciones">${paso ? `<button type="button" class="btn btn-1" id="prox-sello">⭐ Sí, poner el sello</button>` : ""}<button type="button" class="btn btn-2" id="prox-cambiar">${x.f ? "Cambiar la fecha" : "Poner la fecha"}</button>${p.web ? `<a class="btn btn-2" href="https://paradores.es/es/${p.web}" target="_blank" rel="noopener">${ico("web")}Ver y reservar<span class="sr-only"> en paradores.es (se abre fuera de la app)</span></a>` : ""}</div></div>`;
}
function ligarProximo(){
  const c = $("#prox-cambiar"), s = $("#prox-sello"), x = proxValido();
  if (c && x) c.onclick = () => ventanaProx(PID[x.id]);
  if (s && x) s.onclick = () => { const p = PID[x.id], antes = medallasAhora();
    S.v[p.id] = {f: x.f ? x.f.slice(0, 7) : "", con: "", nota: "", rin: "", plato: "", t: Date.now()}; guardar(); render(); estampar(p, nuevasMedallas(antes)); };
}

