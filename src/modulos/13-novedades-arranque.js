/* ---------- Novedades ---------- */
function verNovedades(desdeV){
  const L = NOVEDADES.filter(([v]) => !desdeV || IK.verCmp(v, desdeV) > 0).slice(0, 4);
  ventana(`<h2>${desdeV ? "¡La app se ha actualizado!" : "Novedades"}</h2>${L.map(([v, it]) => `<h3 style="margin-top:12px">Versión ${v}</h3><ul>${it.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Novedades");
}

/* ---------- Su nombre, al empezar ---------- */
// La primera vez que se abre la app (sin nombre guardado) se pregunta cómo se llama; solo una vez
function preguntarNombre(){
  S.nombreAsk = true; guardar();
  ventana(`<h2>¡Hola! Te damos la bienvenida a Mis Paradores</h2><p>¿Cómo te llamas? Así te saludaré en el inicio y saldrá en tu tarjeta del pasaporte.</p>
    <form id="f-nombre"><label class="campo"><span>Tu nombre</span><input id="nb-n" maxlength="40" autocomplete="given-name" enterkeyhint="done"></label>
      <div class="acciones"><button type="submit" class="btn btn-1">Guardar mi nombre</button><button type="button" class="btn btn-3" data-cierra>Ahora no</button></div></form>
    <p class="ayuda">Lo puedes cambiar cuando quieras en Ajustes.</p>`, "Tu nombre");
  $("#f-nombre").onsubmit = e => { e.preventDefault(); const n = $("#nb-n").value.trim(); if (!n){ $("#nb-n").focus(); return; }
    S.nombre = n; guardar(); cerrarVentana(true); if (ruta() === "#inicio" || ruta() === "") render(); aviso("✓ Encantado, " + n + "."); };
}

/* ---------- Arranque ---------- */
render();
if (!S.nombre && !S.nombreAsk) setTimeout(preguntarNombre, 500);
IK.init({nombre: "Mis Paradores", clave: "paradores", version: VERSION, esInicio: () => ruta() === "#inicio"});
IK.autoActualizar({version: VERSION, enDibujo: enCurso});
(function(){
  const vista = store.get("paradores-version", null);
  store.set("paradores-version", VERSION);
  if (vista && IK.verCmp(VERSION, vista) > 0) setTimeout(() => verNovedades(vista), 700);
})();
if (IK.EN_WEB && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));

// En segundo plano, con la app quieta, se guardan las fotos pequeñas de cada parador (unos 3 MB, una sola vez) para que
// sellos, listas y juegos salgan al momento aunque no haya cobertura. No se hace si el iPhone tiene activado el ahorro de datos.
(function(){
  if (!IK.EN_WEB || !("serviceWorker" in navigator) || !window.caches || store.get("paradores-precarga", 0) === 1) return;
  if (navigator.connection && navigator.connection.saveData) return;
  const L = P.filter(p => p.abierto).map(p => fotosDel(p)[0]).filter(f => f && f.l).map(f => fotoLocal(f, 480));
  async function bajar(){
    if (!navigator.serviceWorker.controller) return;                 // hasta que el service worker no controle la página, no se guardaría nada
    let mal = 0;
    for (let i = 0; i < L.length; i += 3){
      if (copiando || enCurso()) { mal++; break; }
      const r = await Promise.all(L.slice(i, i + 3).map(u => fetch(u).then(x => x.ok).catch(() => false)));
      mal += r.filter(x => !x).length;
      await new Promise(ok => setTimeout(ok, 150));
    }
    if (!mal) store.set("paradores-precarga", 1);
  }
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 0)))(bajar), 8000);
})();
