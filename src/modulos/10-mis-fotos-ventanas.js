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

