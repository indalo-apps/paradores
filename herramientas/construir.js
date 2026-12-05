// Junta las partes de src/ y los datos y deja en la raíz: index.html (pequeña), app.<huella>.css, app.<huella>.js y datos.<huella>.js.
// Cada archivo lleva en el nombre la huella de su contenido: si no cambia, el móvil no lo vuelve a bajar al actualizar.
// También pone la versión y la lista de archivos en sw.js.  Uso: node herramientas/construir.js [--ver]
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const R = p => path.join(__dirname, "..", p);
const leer = p => fs.readFileSync(R(p), "utf8");
const huella = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);

const VERSION = leer("src/version.txt").trim();
const NOV = JSON.parse(leer("src/novedades.json"));

// ---- Módulos de src/modulos/ en orden (01-, 02-…). Se juntan sin más: el programa es el mismo que si fuera un solo archivo.
const modulos = fs.readdirSync(R("src/modulos")).filter(f => f.endsWith(".js")).sort();
const codigoApp = modulos.map(f => leer("src/modulos/" + f)).join("");
if (codigoApp.includes("PENDIENTE@") && !process.argv.includes("--permitir-pendiente")){ console.error("Falta poner el correo de contacto (CORREO en src/modulos)."); process.exit(2); }

// ---- Datos: paradores (con la carpeta de Wikimedia y, si existen, las fotos propias) e historias
const D = JSON.parse(leer("datos/paradores.json"));
const LOCALES = fs.existsSync(R("datos/fotos-locales.json")) ? JSON.parse(leer("datos/fotos-locales.json")) : {};
for (const p of D) for (const f of p.fotos){
  const md5 = crypto.createHash("md5").update(f.f.replace(/ /g, "_")).digest("hex"); f.h = md5[0] + "/" + md5.slice(0, 2);
  const L = LOCALES[f.f]; if (L){ f.l = L.l; f.an = L.an; f.al = L.al; }   // l = nombre de la foto propia (fotos/<l>-480.webp y -960.webp); an/al = ancho y alto
}
const H = JSON.parse(leer("datos/historias.json"));
for (const p of D) if (H[p.id]) p.hist = H[p.id];

// ---- Mapa: se aligeran los trazados (Ramer–Douglas–Peucker). El original de datos/mapa.json no se toca.
const TOL_MAPA = 0.5;                 // en unidades del mapa (1000 de ancho): con el máximo acercamiento son ~1 px
function simplificar(pts, tol){
  const n = pts.length; if (n < 3) return pts;
  const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1;
  const pila = [[0, n - 1]];
  while (pila.length){
    const [a, b] = pila.pop(); let dmax = 0, im = -1;
    const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++){
      const [x, y] = pts[i]; let d;
      if (!L2) d = Math.hypot(x - x1, y - y1);
      else { const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L2)); d = Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy)); }
      if (d > dmax){ dmax = d; im = i; }
    }
    if (dmax > tol && im > 0){ keep[im] = 1; pila.push([a, im], [im, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
function aligerarRuta(d, tol){
  // Cada subtrazado queda como «Mx,y l dx,dy dx,dy…» con una décima de precisión (los saltos se calculan sobre lo ya redondeado, sin acumular error)
  const num = v => (+v.toFixed(1)).toString().replace(/^(-?)0\./, "$1.");
  return d.split(/(?=M)/).filter(Boolean).map(sub => {
    const cierra = /Z\s*$/.test(sub);
    let pts = [...sub.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map(m => [+m[1], +m[2]]);
    if (cierra && pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts = pts.slice(0, -1);
    const q = simplificar(pts, tol).map(([x, y]) => [Math.round(x * 10), Math.round(y * 10)]);
    let s = "M" + num(q[0][0] / 10) + "," + num(q[0][1] / 10);
    if (q.length > 1) s += "l" + q.slice(1).map(([x, y], i) => num((x - q[i][0]) / 10) + "," + num((y - q[i][1]) / 10)).join(" ");
    return s + (cierra ? "Z" : "");
  }).join("");
}
const M = JSON.parse(leer("datos/mapa.json"));
const MAPA = {W: M.W, H: M.H, tierra: aligerarRuta(M.tierra, TOL_MAPA), ccaa: aligerarRuta(M.ccaa, TOL_MAPA), marco: M.marco, vec: aligerarRuta(M.vec, TOL_MAPA)};

// ---- Archivos que salen
const css = leer("src/kit.css") + "\n" + leer("src/app.css");
const js = `const VERSION = ${JSON.stringify(VERSION)};\nconst NOVEDADES = ${JSON.stringify(NOV)};\n` + leer("src/kit.js") + "\n" + codigoApp;
const datosJs = "const PARADORES = " + JSON.stringify(D) + ";\nconst MAPA = " + JSON.stringify(MAPA) + ";\n";
const nCss = `app.${huella(css)}.css`, nJs = `app.${huella(js)}.js`, nDatos = `datos.${huella(datosJs)}.js`;
const html = leer("src/plantilla.html")
  .replace(/@VERSION@/g, VERSION)
  .replace("@CSS@", nCss).replace("@JS@", nJs).replace("@DATOS@", nDatos);
const archivos = {[nCss]: css, [nJs]: js, [nDatos]: datosJs, "index.html": html};
const ARCHIVOS = ["index.html", nCss, nDatos, nJs];
const sw = leer("sw.js")
  .replace(/const CACHE = "paradores-[^"]+"/, `const CACHE = "paradores-${VERSION}"`)
  .replace(/const ARCHIVOS = \[.*?\];/, `const ARCHIVOS = ${JSON.stringify(ARCHIVOS)};`);
archivos["sw.js"] = sw;

const viejos = () => fs.readdirSync(R(".")).filter(f => /^(app|datos)\.[0-9a-f]{8}\.(css|js)$/.test(f) && !(f in archivos));
if (process.argv.includes("--ver")){
  const mal = Object.entries(archivos).filter(([n, c]) => !fs.existsSync(R(n)) || leer(n) !== c).map(([n]) => n).concat(viejos().map(n => "sobra " + n));
  console.log(mal.length ? "NO está al día: " + mal.join(", ") : "los archivos están al día"); process.exit(mal.length ? 1 : 0);
}
for (const f of viejos()) fs.unlinkSync(R(f));
for (const [n, c] of Object.entries(archivos)) fs.writeFileSync(R(n), c);
const kb = s => (Buffer.byteLength(s) / 1024).toFixed(0) + " KB";
console.log(`versión ${VERSION}: index.html ${kb(html)}, ${nCss} ${kb(css)}, ${nJs} ${kb(js)}, ${nDatos} ${kb(datosJs)} (mapa ${kb(JSON.stringify(MAPA))})`);
