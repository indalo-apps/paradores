// Pruebas de los datos y de la construcción (sin navegador). Uso: node pruebas/datos.js
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { execFileSync } = require("child_process");
const R = p => path.join(__dirname, "..", p), leer = p => fs.readFileSync(R(p), "utf8");
let mal = 0, bien = 0;
const ok = (c, t) => { if (c) bien++; else { mal++; console.log("  ✗ " + t); } };

const modulosApp = () => fs.readdirSync(R("src/modulos")).filter(f => f.endsWith(".js")).sort().map(f => leer("src/modulos/" + f)).join("");
const D = JSON.parse(leer("datos/paradores.json")), app = modulosApp();
const ids = D.map(p => p.id);
ok(D.length === 101, "hay 101 paradores (" + D.length + ")");
ok(new Set(ids).size === ids.length, "ids repetidos");
ok(D.filter(p => p.abierto && p.espana).length === 99, "99 abiertos en España");
ok(D.filter(p => !p.espana).length === 1 && D.filter(p => !p.abierto).length === 1, "uno en Portugal y uno sin abrir");
for (const p of D){
  ok(p.id && p.nom && p.prov && p.ccaa && p.ed && p.tipo, p.id + ": faltan campos");
  ok(typeof p.lat === "number" && typeof p.lon === "number", p.id + ": coordenadas");
  if (p.espana) ok(p.lat > 27 && p.lat < 44.5 && p.lon > -19 && p.lon < 5, p.id + ": coordenadas fuera de España");
  ok(typeof p.x === "number" && typeof p.y === "number", p.id + ": posición en el mapa");
  ok(p.anio >= 1928 && p.anio <= 2026, p.id + ": año de apertura");
  if (p.abierto) ok(p.web, p.id + ": sin enlace a paradores.es");
  for (const f of p.fotos){ ok(f.f && f.lic && f.aut, p.id + ": foto sin autor o licencia (" + f.f + ")"); ok(/^(CC|Free Art License)/.test(f.lic), p.id + ": licencia rara " + f.lic); }
}
const tipos = new Set([...app.match(/const TIPO_IC\s*=\s*\{([\s\S]*?)\n\};?/)[1].matchAll(/^\s*(\w+)\s*:/gm)].map(m => m[1]));
ok(D.every(p => tipos.has(p.tipo)), "todos los tipos tienen icono");
const ccaa = new Set([...app.match(/const CCAA_ORDEN = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map(m => m[1]));
ok(D.every(p => ccaa.has(p.ccaa)), "todas las comunidades salen en el pasaporte");
// Medallas y juego «¿Qué era antes?»: todos los tipos de edificio deben tener grupo y respuesta
const cubiertos = new Set([...app.match(/const GRUPOS_TIPO = \[([\s\S]*?)\n\];/)[1].matchAll(/\[("[a-z]+"(?:, "[a-z]+")*)\]/g)].flatMap(m => [...m[1].matchAll(/"([a-z]+)"/g)].map(x => x[1])));
ok(D.every(p => cubiertos.has(p.tipo)), "todos los tipos de edificio están en alguna colección de medallas: " + [...new Set(D.map(p => p.tipo))].filter(t => !cubiertos.has(t)));
const antesTipos = new Set([...app.match(/const ANTES = \{([\s\S]*?)\};/)[1].matchAll(/(\w+): "/g)].map(m => m[1]));
ok(D.every(p => p.tipo === "edificio" || antesTipos.has(p.tipo)), "todos los tipos tienen respuesta en «¿Qué era antes?»");
const H = JSON.parse(leer("datos/historias.json"));
for (const [id, h] of Object.entries(H)){
  ok(ids.includes(id), "historia de un parador que no existe: " + id);
  ok(h.t && h.t.length > 150 && h.t.length < 900, id + ": la historia debe tener entre 150 y 900 letras");
  ok(/^https:\/\/paradores\.es\//.test(h.f || ""), id + ": la fuente debe ser paradores.es");
}
const fn = D.flatMap(p => p.fotos.map(f => f.f)); ok(new Set(fn).size === fn.length, "fotos repetidas");

// Fotos propias: cada foto de datos/paradores.json tiene sus dos WebP y sus medidas
const LOC = JSON.parse(leer("datos/fotos-locales.json"));
for (const p of D) for (const f of p.fotos){
  const L = LOC[f.f];
  ok(L && /^[a-z0-9-]+$/.test(L.l) && L.an > 300 && L.al > 200, p.id + ": falta la foto propia de " + f.f);
  if (!L) continue;
  for (const w of [480, 960]){ const a = `fotos/${L.l}-${w}.webp`; ok(fs.existsSync(R(a)) && fs.statSync(R(a)).size > 3000 && fs.statSync(R(a)).size < 500000, "foto propia ausente o de tamaño raro: " + a); }
}
ok(new Set(Object.values(LOC).map(x => x.l)).size === Object.keys(LOC).length, "nombres de fotos propias repetidos");
ok(fs.readdirSync(R("fotos")).length === 2 * D.reduce((t, p) => t + p.fotos.length, 0), "en fotos/ hay exactamente dos archivos por foto (sin sobrantes)");

// Versiones y construcción
const v = leer("src/version.txt").trim();
ok(/^\d+\.\d+$/.test(v), "versión " + v);
ok(JSON.parse(leer("src/novedades.json"))[0][0] === v, "la primera novedad es la versión " + v);
ok(leer("sw.js").includes(`const CACHE = "paradores-${v}"`), "CACHE de sw.js = versión");
const idx = leer("index.html");
const arch = n => (idx.match(new RegExp(`(?:src|href)="(${n})"`)) || [])[1];
const nJs = arch("app\\.[0-9a-f]{8}\\.js"), nCss = arch("app\\.[0-9a-f]{8}\\.css"), nDatos = arch("datos\\.[0-9a-f]{8}\\.js");
ok(idx.includes(`<meta name="app-version" content="${v}">`), "index.html tiene la versión " + v);
ok(nJs && nCss && nDatos && [nJs, nCss, nDatos].every(n => fs.existsSync(R(n))), "index.html enlaza a archivos con huella que existen");
ok(nJs && leer(nJs).startsWith(`const VERSION = "${v}"`), "app.js tiene la versión " + v);
ok(idx.length < 6000, "index.html es pequeña (" + idx.length + " bytes)");
ok(!/^(app|datos)\.[0-9a-f]{8}\.(js|css)$/.test("") && fs.readdirSync(R(".")).filter(f => /^(app|datos)\.[0-9a-f]{8}\.(js|css)$/.test(f)).length === 3, "no sobran archivos con huella viejos");
ok(!app.includes("PENDIENTE@"), "el correo de contacto está puesto");
ok(/^[^@\s"]+@[^@\s"]+\.[a-z]{2,}$/i.test((app.match(/const CORREO = "([^"]*)"/) || [])[1] || ""), "el correo parece un correo");
try { execFileSync("node", [R("herramientas/construir.js"), "--ver"], {stdio: "pipe"}); ok(true, ""); } catch(e){ ok(false, "los archivos construidos no están al día: ejecuta node herramientas/construir.js"); }

// Iconos y archivos que exige la Guía
for (const a of ["manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-1024.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "og.png", "logo-paradores.svg", "README.md", "LICENSE", ".nojekyll"]) ok(fs.existsSync(R(a)), "falta " + a);
const sw = leer("sw.js");
for (const m of sw.match(/ICONOS = \[(.*?)\]/)[1].matchAll(/"([^"]+)"/g)) ok(fs.existsSync(R(m[1])), "sw.js guarda un archivo que no existe: " + m[1]);
const lista = JSON.parse(sw.match(/ARCHIVOS = (\[.*?\]);/)[1]);
ok(lista[0] === "index.html" && lista.length === 4 && lista.every(n => fs.existsSync(R(n))), "sw.js lista la página y los tres archivos con huella: " + lista);
ok(lista.includes(nJs) && lista.includes(nCss) && lista.includes(nDatos), "los archivos de sw.js son los que enlaza index.html");
// Mapa aligerado: pesa poco y no se ha movido (mismo rectángulo que el original, con unos 2 px como mucho de diferencia)
{
  const vm = require("vm"), ctx = {}; vm.createContext(ctx); vm.runInContext(leer(nDatos) + ";this.MAPA = MAPA;", ctx);
  const caja = d => { let x = 0, y = 0, a = 1e9, b = 1e9, c = -1e9, e = -1e9, n = 0;
    for (const sub of d.split(/(?=M)/).filter(Boolean)){ const rel = /^M[^l]*l/.test(sub);
      const nums = [...sub.matchAll(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g)].map(m => [+m[1], +m[2]]);
      let cx = 0, cy = 0; nums.forEach(([u, v], i) => { if (rel && i > 0){ cx += u; cy += v; } else { cx = u; cy = v; } a = Math.min(a, cx); b = Math.min(b, cy); c = Math.max(c, cx); e = Math.max(e, cy); n++; }); }
    return [a, b, c, e, n]; };
  const M0 = JSON.parse(leer("datos/mapa.json"));
  for (const k of ["tierra", "ccaa", "vec"]){
    const A = caja(M0[k]), B = caja(ctx.MAPA[k]);
    ok(A.slice(0, 4).every((v, i) => Math.abs(v - B[i]) < 2), `mapa.${k}: el rectángulo no se ha movido: ${A.slice(0, 4).map(Math.round)} / ${B.slice(0, 4).map(Math.round)}`);
    ok(B[4] < A[4] * .85, `mapa.${k}: tiene menos puntos (${A[4]} → ${B[4]})`);
  }
  const total = ["tierra", "ccaa", "vec", "marco"].reduce((t, k) => t + ctx.MAPA[k].length, 0);
  ok(total < 36000, "el mapa pesa menos de 36 KB (" + total + " bytes)");
  ok(/^M[\d.]+,[\d.]+l/.test(ctx.MAPA.tierra) && ctx.MAPA.tierra.endsWith("Z"), "la tierra sigue siendo un trazado cerrado (relativo)");
}
console.log(`datos: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
