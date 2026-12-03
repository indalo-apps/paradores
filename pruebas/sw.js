// Prueba la política de caché del service worker sin navegador: solo se guardan respuestas buenas. Uso: node pruebas/sw.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const codigo = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
let mal = 0, bien = 0; const ok = (c, t) => { if (c) bien++; else { mal++; console.log("  ✗ " + t); } };

function montar(respuesta){
  const puestas = [], escuchas = {};
  const cache = { match: async () => undefined, put: async (k, r) => { puestas.push(k); }, add: async () => {} };
  const ctx = { self: { addEventListener: (n, f) => escuchas[n] = f, skipWaiting(){}, clients: { claim(){} } },
    caches: { open: async () => cache, match: async () => undefined, keys: async () => [], delete: async () => true },
    fetch: async () => respuesta, Response: { error: () => ({ error: true }) }, Request: class { constructor(u){ this.url = u; } },
    URL, location: { origin: "https://indalo-apps.github.io" }, Promise, console };
  vm.createContext(ctx); vm.runInContext(codigo, ctx);
  return { puestas, escuchas };
}
async function pedir(respuesta, url = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/x.jpg/500px-x.jpg"){
  const { puestas, escuchas } = montar(respuesta); let out;
  escuchas.fetch({ request: { method: "GET", url, mode: "cors" }, respondWith: p => out = p });
  const r = await out; await new Promise(ok => setTimeout(ok, 5));
  return { r, puestas };
}
(async () => {
  const buena = { ok: true, type: "cors", clone(){ return this; } };
  let x = await pedir(buena); ok(x.puestas.length === 1, "guarda una foto buena (CORS, 200)");
  x = await pedir({ ok: false, type: "cors", status: 429, clone(){ return this; } }); ok(x.puestas.length === 0, "NO guarda un 429");
  x = await pedir({ ok: false, type: "cors", status: 404, clone(){ return this; } }); ok(x.puestas.length === 0, "NO guarda un 404");
  x = await pedir({ ok: false, type: "opaque", status: 0, clone(){ return this; } }); ok(x.puestas.length === 0, "NO guarda una respuesta opaca (no se sabe si es buena)");
  const m = montar(buena); const borradas = [];
  m.escuchas.fetch; ok(/FOTOS = "paradores-fotos-2"/.test(codigo), "la caché de fotos es la nueva (se descartan las opacas de la 1.0)");
  console.log(`sw: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
})();
