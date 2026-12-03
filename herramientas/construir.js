// Junta las partes de src/ y los datos en index.html. Uso: node herramientas/construir.js [--ver]
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const R = p => path.join(__dirname, "..", p);
const leer = p => fs.readFileSync(R(p), "utf8");
const VERSION = leer("src/version.txt").trim();
const NOV = JSON.parse(leer("src/novedades.json"));
const D = JSON.parse(leer("datos/paradores.json"));
for (const p of D) for (const f of p.fotos){ const md5 = crypto.createHash("md5").update(f.f.replace(/ /g, "_")).digest("hex"); f.h = md5[0] + "/" + md5.slice(0, 2); }
const H = JSON.parse(leer("datos/historias.json"));
for (const p of D) if (H[p.id]) p.hist = H[p.id];
const M = JSON.parse(leer("datos/mapa.json"));
if (leer("src/app.js").includes("PENDIENTE@") && !process.argv.includes("--permitir-pendiente")){ console.error("Falta poner el correo de contacto (CORREO en src/app.js)."); process.exit(2); }
const html = leer("src/plantilla.html")
  .replace("@CSS@", () => leer("src/kit.css") + "\n" + leer("src/app.css"))
  .replace("@JS@", () => leer("src/kit.js") + "\n" + leer("src/app.js"))
  .replace(/@VERSION@/g, VERSION)
  .replace("@NOVEDADES@", () => JSON.stringify(NOV))
  .replace("@DATOS@", () => JSON.stringify(D))
  .replace("@MAPA@", () => JSON.stringify({W: M.W, H: M.H, tierra: M.tierra, ccaa: M.ccaa, marco: M.marco, vec: M.vec}));
if (process.argv.includes("--ver")){
  const ok = fs.existsSync(R("index.html")) && leer("index.html") === html;
  console.log(ok ? "index.html está al día" : "index.html NO está al día"); process.exit(ok ? 0 : 1);
}
fs.writeFileSync(R("index.html"), html);
const sw = leer("sw.js").replace(/const CACHE = "paradores-[^"]+"/, `const CACHE = "paradores-${VERSION}"`);
fs.writeFileSync(R("sw.js"), sw);
console.log("index.html", (html.length / 1024).toFixed(0) + " KB, versión " + VERSION);
