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
      <p class="ayuda" id="aj-proteccion" aria-live="polite"></p>
      <p class="ayuda" id="aj-ultima">${ultimaCopia() ? "Última copia: " + esc(new Date(ultimaCopia().t).toLocaleDateString("es-ES")) + "." : "Todavía no has hecho ninguna copia."}</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-copia">Guardar mis recuerdos</button><label class="btn btn-2" for="aj-recuperar">Recuperar una copia</label></div>
      <input type="file" id="aj-recuperar" accept="application/json,.json" class="sr-only">
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-bajar">Descargar las fotos para verlas sin internet</button></div>
      <p class="ayuda">Son unos 25 MB: mejor con wifi. Las fotos pequeñas de cada parador se guardan solas, sin que hagas nada.</p>
      <p class="ayuda" id="aj-msg" aria-live="polite"></p></section>
    <section class="aj-sec"><h3>Instalar en el iPhone</h3>
      ${IK.instalada() ? `<p class="aviso-ok">✓ Ya la estás usando como app instalada.</p>` : `<button type="button" class="btn btn-2 btn-ancho" id="aj-instalar">📲 Cómo añadirla a la pantalla de inicio</button>`}</section>
    <section class="aj-sec"><h3>Acerca de</h3>
      <p style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:13px"><span><b>Mis Paradores</b><br>Versión ${VERSION}</span></p>
      <p>Hecha por <b>Carlos Moreno Otto</b> y <b>Adela Moreno Vega</b> para <b>Ana Otto</b>.</p>
      <p class="ayuda">© 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados. Uso personal gratuito.</p>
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
  $("#aj-nombre").onchange = e => { S.nombre = e.target.value.trim(); guardar(); if (ruta() === "#inicio" || ruta() === "") render(); };
  $("#aj-copia").onclick = guardarCopia;
  (async () => {                                                            // ¿ha marcado el iPhone los datos como protegidos?
    const el = $("#aj-proteccion"); if (!el) return;
    try {
      let ya = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null;
      if (ya === false && navigator.storage.persist) ya = await navigator.storage.persist();
      el.textContent = ya === true ? "✓ El iPhone ha marcado tus datos como protegidos: no los borrará por falta de espacio."
        : ya === false ? "El iPhone todavía no ha marcado tus datos como protegidos (lo decide él, y es más fácil si la app está en la pantalla de inicio). Por eso conviene hacer copias." : "";
    } catch(e){}
  })();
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
    // Un solo toque: si la copia ha tardado poco, el iPhone aún deja abrir «Guardar en Archivos» sin pedir otro toque.
    // Si no lo deja (copias con muchas fotos), sale la ventana de siempre con «Guardar la copia».
    let avisoCancelada = "";
    if (puedeCompartir){
      try {
        await navigator.share({files: [file], title: "Copia de Mis Paradores"});
        apuntarCopia(); cerrarVentana(true);
        const u = $("#aj-ultima"); if (u) u.textContent = "Última copia: " + new Date().toLocaleDateString("es-ES") + ".";
        aviso("✓ Copia guardada.");
        if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main"));
        return;
      } catch(e){ if (e && e.name === "AbortError") avisoCancelada = "Todavía no se ha guardado. Toca el botón para intentarlo otra vez."; }
    }
    ventana(`<h2>Tu copia está lista</h2><p>Lleva ${nS} ${nS === 1 ? "sello" : "sellos"} y ${nF} ${nF === 1 ? "foto" : "fotos"} tuyas.</p>
      ${puedeCompartir ? `<p>Toca el botón y, en la lista que sale, elige <b>«Guardar en Archivos»</b> y después <b>iCloud Drive</b>. También puedes enviártela por correo.</p>` : `<p>Toca el botón para descargar el archivo y guárdalo en un sitio seguro.</p>`}
      <p id="cp-res" role="status">${avisoCancelada}</p>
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
  d = migrar(Object.assign({}, d));                                       // una copia de un esquema anterior se pone al día
  const r = {nombre: txt(d.nombre, 40).trim(), nombreAsk: true, esq: ESQUEMA, v: {}, quiero: {}, rec: {}, top: [], prox: null};
  for (const [id, v] of Object.entries(ob(d.v))){
    if (!PID[id] || !v || typeof v !== "object") continue;
    r.v[id] = {f: typeof v.f === "string" && /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(v.f) ? v.f : "", con: txt(v.con, 80).trim(), nota: txt(v.nota, 4000).trim(), rin: txt(v.rin, 120).trim(), plato: txt(v.plato, 120).trim(), t: Number.isFinite(+v.t) && +v.t > 0 ? +v.t : Date.now()};
  }
  for (const id of Object.keys(ob(d.quiero))) if (PID[id]) r.quiero[id] = 1;
  const rec = ob(d.rec);
  for (const k of Object.keys(JUEGOS)) if (typeof rec[k] === "string" && /^\d{1,3}( de \d{1,3}| intentos)$/.test(rec[k])) r.rec[k] = rec[k];
  if (Array.isArray(d.top)) for (const id of d.top) if (typeof id === "string" && PID[id] && r.v[id] && !r.top.includes(id) && r.top.length < 5) r.top.push(id);
  const px = ob(d.prox); if (typeof px.id === "string" && PID[px.id]) r.prox = {id: px.id, f: typeof px.f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(px.f) ? px.f : ""};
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
  try { d = JSON.parse(await file.text()); if (!d || d.app !== "paradores" || !d.datos || typeof d.datos !== "object") throw 0; }
  catch(e){ msg.textContent = "Ese archivo no es una copia de Mis Paradores."; $("#aj-recuperar").value = ""; return; }
  if (d.datos.esq > ESQUEMA){ msg.textContent = "Esa copia es de una versión más nueva de la app. Busca actualizaciones en Ajustes y vuelve a probar."; $("#aj-recuperar").value = ""; return; }
  try { nuevo = limpiarDatos(d.datos); }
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
  const L = []; P.forEach(p => fotosDel(p).forEach((f, i) => { L.push(fotoSrc(f, 500)); if (i === 0) L.push(fotoSrc(f, 960)); }));
  let n = 0, mal = 0;
  const bajar = async u => {
    for (let intento = 0; intento < 3; intento++){
      try { const r = await fetch(u, {mode: "cors"}); if (r.ok){ await r.blob(); return true; } } catch(e){}
      await new Promise(ok => setTimeout(ok, 1500 * (intento + 1)));       // un momento antes de reintentar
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

