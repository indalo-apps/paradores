// Prueba la política de caché del service worker sin navegador: instalación, activación y respuestas. Uso: node pruebas/sw.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const codigo = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
let mal = 0, bien = 0; const ok = (c, t) => { if (c) bien++; else { mal++; console.log("  ✗ " + t); } };

// Mundo falso: varias cachés con nombre, un «internet» que responde lo que se le diga y un registro de lo pedido
function montar({ respuesta, internet = {}, cachés = {} } = {}){
  const puestas = [], escuchas = {}, pedidas = [], borradas = [];
  const almacen = {}; for (const [n, c] of Object.entries(cachés)) almacen[n] = new Map(Object.entries(c));
  const clave = k => typeof k === "string" ? k : k.url || String(k);
  const norm = k => clave(k).replace(/^https?:\/\/[^/]+\/(paradores\/)?/, "");
  const cacheDe = n => (almacen[n] = almacen[n] || new Map(), {
    match: async (k, o) => almacen[n].get(norm(k)) || (o && o.ignoreSearch ? almacen[n].get(norm(k).split("?")[0]) : undefined),
    put: async (k, r) => { puestas.push([n, norm(k)]); almacen[n].set(norm(k), r); },
    add: async k => { const r = await ctx.fetch(k); if (!r.ok) throw new Error("no ok"); almacen[n].set(norm(k), r); } });
  const ctx = { self: { addEventListener: (n, f) => escuchas[n] = f, skipWaiting(){ ctx.saltado = true; }, clients: { claim(){ ctx.reclamado = true; } } },
    caches: { open: async n => cacheDe(n), match: async k => { for (const m of Object.values(almacen)) { const r = m.get(norm(k)); if (r) return r; } },
      keys: async () => Object.keys(almacen), delete: async k => { borradas.push(k); delete almacen[k]; return true; } },
    fetch: async k => { pedidas.push(norm(k)); const r = internet[norm(k)]; return r !== undefined ? r : (respuesta || { ok: false, status: 404 }); },
    Response: { error: () => ({ error: true }) }, Request: class { constructor(u, o){ this.url = u; this.opc = o; } },
    URL, location: { origin: "https://indalo-apps.github.io" }, Promise, console };
  vm.createContext(ctx); vm.runInContext(codigo, ctx);
  return { puestas, escuchas, pedidas, borradas, almacen, ctx };
}
async function pedir(m, req){
  let out; m.escuchas.fetch({ request: Object.assign({ method: "GET", mode: "cors" }, req), respondWith: p => out = p });
  const r = out ? await out : "sin respuesta"; await new Promise(ok => setTimeout(ok, 5));
  return r;
}
const buena = (cuerpo = "x") => ({ ok: true, type: "cors", cuerpo, clone(){ return this; } });
const U = "https://indalo-apps.github.io/paradores/";
const WIKI = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/x.jpg/500px-x.jpg";

(async () => {
  // ---- Fotos de Wikimedia: solo se guardan las respuestas buenas
  let m = montar({ respuesta: buena() }); await pedir(m, { url: WIKI }); ok(m.puestas.length === 1, "guarda una foto buena de Wikimedia (CORS, 200)");
  for (const [tipo, st, t] of [["cors", 429, "un 429"], ["cors", 404, "un 404"], ["opaque", 0, "una respuesta opaca"]]){
    m = montar({ respuesta: { ok: false, type: tipo, status: st, clone(){ return this; } } }); await pedir(m, { url: WIKI }); ok(m.puestas.length === 0, "NO guarda " + t);
  }
  ok(/FOTOS = "paradores-fotos-2"/.test(codigo), "la caché de fotos de Wikimedia sigue siendo paradores-fotos-2");
  ok(/FOTOS_PROPIAS = "paradores-fotos-3"/.test(codigo), "las fotos propias van en paradores-fotos-3");

  // ---- Fotos propias: se guardan si llegan bien y se sirven de la caché
  m = montar({ respuesta: buena("foto") }); await pedir(m, { url: U + "fotos/ferrol-1-480.webp" });
  ok(m.puestas.length === 1 && m.puestas[0][0] === "paradores-fotos-3", "guarda una foto propia buena en su caché");
  m = montar({ respuesta: { ok: false, status: 404, clone(){ return this; } } }); await pedir(m, { url: U + "fotos/ferrol-1-480.webp" }); ok(m.puestas.length === 0, "NO guarda una foto propia con error");
  m = montar({ cachés: { "paradores-fotos-3": { "fotos/ferrol-1-480.webp": buena("guardada") } }, respuesta: buena("red") });
  let r = await pedir(m, { url: U + "fotos/ferrol-1-480.webp" }); ok(r.cuerpo === "guardada" && m.pedidas.length === 0, "una foto propia guardada sale sin ir a internet");

  // ---- La página sale de la caché de su versión, sin ir a internet
  const VER = codigo.match(/const CACHE = "(paradores-[^"]+)"/)[1];
  m = montar({ cachés: { [VER]: { "index.html": buena("pagina") } }, respuesta: buena("red") });
  r = await pedir(m, { url: U + "?u=123", mode: "navigate" }); ok(r.cuerpo === "pagina" && m.pedidas.length === 0, "la página se abre desde la caché, al momento y sin red (también con ?u=)");
  m = montar({ internet: { "": buena("red") } });
  r = await pedir(m, { url: U, mode: "navigate" }); ok(r.cuerpo === "red", "si por algún motivo no hubiera copia, se pide a la red");
  // la comprobación de versión no la toca el service worker
  m = montar({ respuesta: buena() }); const sinResp = await pedir(m, { url: U + "?v=123", mode: "navigate" }); ok(sinResp === "sin respuesta", "la comprobación ?v= va siempre a la red");

  // ---- Instalación: la página y los archivos con huella; si algo no llega, no se instala
  const lista = JSON.parse(codigo.match(/const ARCHIVOS = (\[.*?\]);/)[1]); const hashed = lista.filter(n => n !== "index.html");
  const todo = Object.fromEntries(lista.map(n => [n, buena("nuevo-" + n)]));
  m = montar({ internet: todo, respuesta: buena("icono") }); await m.escuchas.install({ waitUntil: p => m.esperar = p }); await m.esperar;
  ok(lista.every(n => m.almacen[VER].has(n)), "instala la página y los archivos con huella en la caché de la versión");
  ok(m.ctx.saltado === true, "la versión nueva no espera: se activa en cuanto está lista");
  m = montar({ internet: Object.assign({}, todo, { "index.html": { ok: false, status: 500 } }) });
  let fallo = false; await m.escuchas.install({ waitUntil: p => m.esperar = p }); try { await m.esperar; } catch(e){ fallo = true; } ok(fallo, "si la página no llega, la instalación falla (y se reintenta más tarde)");
  m = montar({ internet: Object.assign({}, todo, { [hashed[0]]: { ok: false, status: 404 } }) });
  fallo = false; await m.escuchas.install({ waitUntil: p => m.esperar = p }); try { await m.esperar; } catch(e){ fallo = true; } ok(fallo, "si un archivo con huella no llega, la instalación falla");
  // un archivo con huella que ya estaba en la versión anterior se copia, no se vuelve a bajar
  m = montar({ cachés: { "paradores-0.1": Object.fromEntries(hashed.map(n => [n, buena("viejo-" + n)])) }, internet: todo, respuesta: buena("icono") });
  await m.escuchas.install({ waitUntil: p => m.esperar = p }); await m.esperar;
  ok(hashed.every(n => !m.pedidas.includes(n)) && m.pedidas.includes("index.html"), "los archivos con huella que no han cambiado no se vuelven a bajar; la página sí");

  // ---- Activación: se borran las cachés viejas, pero no las de fotos
  m = montar({ cachés: { [VER]: {}, "paradores-0.1": {}, "paradores-fotos-2": {}, "paradores-fotos-3": {}, "otra-app": {} } });
  await m.escuchas.activate({ waitUntil: p => m.esperar = p }); await m.esperar;
  ok(m.borradas.length === 1 && m.borradas[0] === "paradores-0.1", "al activar solo se borra la caché de la versión anterior: " + m.borradas);
  ok(m.ctx.reclamado === true, "al activar toma el control de las páginas abiertas");
  console.log(`sw: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
})().catch(e => { console.log("  ✗ error: " + e.stack); process.exit(1); });
