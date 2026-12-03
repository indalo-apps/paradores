// Pruebas de los datos y de la construcción (sin navegador). Uso: node pruebas/datos.js
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { execFileSync } = require("child_process");
const R = p => path.join(__dirname, "..", p), leer = p => fs.readFileSync(R(p), "utf8");
let mal = 0, bien = 0;
const ok = (c, t) => { if (c) bien++; else { mal++; console.log("  ✗ " + t); } };

const D = JSON.parse(leer("datos/paradores.json")), app = leer("src/app.js");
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

// Versiones y construcción
const v = leer("src/version.txt").trim();
ok(/^\d+\.\d+$/.test(v), "versión " + v);
ok(JSON.parse(leer("src/novedades.json"))[0][0] === v, "la primera novedad es la versión " + v);
ok(leer("sw.js").includes(`const CACHE = "paradores-${v}"`), "CACHE de sw.js = versión");
const idx = leer("index.html");
ok(idx.includes(`<meta name="app-version" content="${v}">`) && idx.includes(`const VERSION = "${v}"`), "index.html tiene la versión " + v);
ok(!app.includes("PENDIENTE@"), "el correo de contacto está puesto");
ok(/^[^@\s"]+@[^@\s"]+\.[a-z]{2,}$/i.test((app.match(/const CORREO = "([^"]*)"/) || [])[1] || ""), "el correo parece un correo");
try { execFileSync("node", [R("herramientas/construir.js"), "--ver"], {stdio: "pipe"}); ok(true, ""); } catch(e){ ok(false, "index.html no está al día: ejecuta node herramientas/construir.js"); }

// Iconos y archivos que exige la Guía
for (const a of ["manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-1024.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "og.png", "logo-paradores.svg", "README.md", "LICENSE", ".nojekyll"]) ok(fs.existsSync(R(a)), "falta " + a);
const sw = leer("sw.js"); for (const m of sw.match(/PRECACHE = \[(.*?)\]/)[1].matchAll(/"([^"]+)"/g)) if (m[1] !== "./") ok(fs.existsSync(R(m[1])), "sw.js guarda un archivo que no existe: " + m[1]);
console.log(`datos: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
