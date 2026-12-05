// Pruebas en el navegador: pantallas, accesibilidad (axe), tamaños, copias de seguridad, fotos y juegos.
// Uso: node pruebas/navegador.js   (hace falta `npm install` y Chromium de Playwright)
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), { execFileSync } = require("child_process");
let chromium; try { ({ chromium } = require("playwright")); } catch(e){ ({ chromium } = require(path.join(process.env.NODE_PATH || "/opt/npm-tools/node_modules", "playwright"))); }
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const RAIZ = path.join(__dirname, "..");

// Copia del proyecto, construida aunque el correo siga pendiente, para no tocar index.html
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "paradores-"));
for (const f of fs.readdirSync(RAIZ)) if (!["node_modules", ".git"].includes(f)) fs.cpSync(path.join(RAIZ, f), path.join(TMP, f), { recursive: true });
execFileSync("node", [path.join(TMP, "herramientas/construir.js"), "--permitir-pendiente"], { stdio: "pipe" });
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json", ".webp": "image/webp", ".jpg": "image/jpeg" };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const f = path.join(TMP, u === "/" ? "index.html" : u);
  fs.readFile(f, (e, b) => { if (e){ r.writeHead(404); r.end(); } else { r.writeHead(200, { "content-type": TIPOS[path.extname(f)] || "application/octet-stream" }); r.end(b); } }); });

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
let mal = 0, bien = 0; const ok = (c, t) => { if (c) bien++; else { mal++; console.log("  ✗ " + t); } };
const ESTADO = n => ({ nombre: "Ana", quiero: {}, rec: {}, v: Object.fromEntries(["ferrol", "gredos", "cadiz", "ronda", "granada", "cuenca"].slice(0, n).map((id, i) => [id, { f: "2024-0" + (i + 1), con: i % 2 ? "Juan" : "María", nota: "Una nota", t: Date.now() - i * 1000 }])) });

async function pagina(browser, { vp = { width: 390, height: 844 }, tema = "light", estado = null, pref = null, nuevo = false } = {}){
  const ctx = await browser.newContext({ viewport: vp, colorScheme: tema, serviceWorkers: "block", acceptDownloads: true });
  await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }));
  await ctx.addInitScript(([e, p, nuevo]) => { if (!localStorage.getItem("paradores-v1")) { if (e || !nuevo) localStorage.setItem("paradores-v1", JSON.stringify(e || { nombreAsk: true })); } if (p && !localStorage.getItem("paradores-pref")) localStorage.setItem("paradores-pref", JSON.stringify(p)); }, [estado, pref, nuevo]);
  const pg = await ctx.newPage(); pg.errores = [];
  pg.on("pageerror", e => pg.errores.push(e.message)); pg.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) pg.errores.push(m.text()); });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/#inicio`); await pg.waitForSelector("h1");
  return pg;
}
const ir = async (pg, h) => { await pg.evaluate(h => { location.hash = h; }, h); await pg.waitForTimeout(250); };
const aviso = pg => pg.$eval("#aviso-vivo", e => e.textContent).catch(() => "");
const fotosBD = pg => pg.evaluate(() => new Promise(ok => { const r = indexedDB.open("paradores", 1); r.onsuccess = () => { const q = r.result.transaction("fotos").objectStore("fotos").getAll(); q.onsuccess = () => ok(q.result.map(f => ({ pid: f.pid, ok: f.b instanceof Blob && f.b.size > 0 }))); }; r.onupgradeneeded = () => r.result.createObjectStore("fotos", { keyPath: "k", autoIncrement: true }).createIndex("pid", "pid"); }));
const ponerFotosBD = (pg, L) => pg.evaluate(L => new Promise(async ok => {
  const jpg = await new Promise(r => { const c = document.createElement("canvas"); c.width = c.height = 8; c.getContext("2d").fillRect(0, 0, 8, 8); c.toBlob(r, "image/jpeg"); });
  const r = indexedDB.open("paradores", 1); r.onupgradeneeded = () => r.result.createObjectStore("fotos", { keyPath: "k", autoIncrement: true }).createIndex("pid", "pid");
  r.onsuccess = () => { const t = r.result.transaction("fotos", "readwrite"); L.forEach(x => t.objectStore("fotos").add({ pid: x.pid, fecha: 1, b: x.malo ? null : jpg })); t.oncomplete = ok; }; }), L);

const lum = ([r, g, b]) => { const f = c => (c /= 255) <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

(async () => {
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {});
  try {
    // 1. Pantallas: sin errores, axe, tamaños, desbordes, en claro y oscuro y en dos móviles
    for (const vp of [{ width: 375, height: 667 }, { width: 390, height: 844 }]) for (const tema of ["light", "dark"]) {
      const et = `${vp.width}×${vp.height} ${tema}`;
      const pg = await pagina(browser, { vp, tema, estado: ESTADO(4) });
      await pg.addScriptTag({ content: AXE });
      const pantallas = [["#inicio", "inicio"], ["#pasaporte", "pasaporte"], ["#mapa", "mapa"], ["#jugar", "jugar"], ["#p/ferrol", "ficha"], ["#juego/foto", "juego de fotos"], ["#viajes", "mis viajes"], ["#medallas", "medallas"], ["#cifras", "cifras"], ["#juego/detalle", "un detalle"], ["#juego/antes", "qué era antes"], ["#juego/parejas", "parejas"], ["#juego/sopa", "sopa de letras"], ["#juego/recuerdos", "te acuerdas"], ["#p/gredos", "ficha con sello"]];
      for (const [h, nombre] of [...pantallas, ["ajustes", "ajustes"], ["form", "formulario del sello"]]) {
        if (h === "ajustes"){ await ir(pg, "#inicio"); await pg.click("#abrir-ajustes"); }
        else if (h === "form"){ await pg.keyboard.press("Escape"); await ir(pg, "#p/cuenca"); await pg.click("#poner"); await pg.waitForFunction(() => !document.querySelector(".estampa"), null, { timeout: 4000 }); await pg.click("#editar"); }
        else await ir(pg, h);
        await pg.waitForTimeout(200);
        const r = await pg.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] })).violations.map(v => v.id + " (" + v.nodes.length + "): " + v.nodes[0].target.join(" ")));
        ok(!r.length, `axe en ${nombre} [${et}]: ${r.join(" | ")}`);
        const peq = await pg.evaluate(() => [...document.querySelectorAll("button, input:not([type=file]), select, textarea, label.btn, a.btn")].filter(e => !e.closest(".sr-only") && !e.classList.contains("sr-only") && e.offsetParent !== null).map(e => [e, e.getBoundingClientRect()]).filter(([e, b]) => (b.width < 43.5 || b.height < 43.5) && b.width > 0).map(([e, b]) => (e.id || e.className || e.tagName) + " " + Math.round(b.width) + "×" + Math.round(b.height)));
        ok(!peq.length, `tamaños < 44 px en ${nombre} [${et}]: ${peq.slice(0, 4).join(", ")}`);
        const anc = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        ok(anc <= 1, `se sale por los lados en ${nombre} [${et}]: ${anc}px`);
      }
      ok(!pg.errores.length, `errores de JavaScript [${et}]: ${pg.errores.join(" | ")}`);
      await pg.context().close();
    }

    // 2. Letra muy grande: nada se sale
    { const pg = await pagina(browser, { vp: { width: 375, height: 667 }, estado: ESTADO(4), pref: { letra: "muy", tema: "auto" } });
      for (const h of ["#inicio", "#pasaporte", "#mapa", "#jugar", "#viajes", "#medallas", "#cifras", "#juego/detalle", "#p/ferrol", "#juego/foto"]){ await ir(pg, h); const a = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(a <= 1, `letra muy grande se sale en ${h}: ${a}px`); }
      await pg.context().close(); }

    // 3. Logotipo y fotos con CORS
    { const pg = await pagina(browser); const l = await pg.$eval(".logo-mini", i => i.complete && i.naturalWidth > 0); ok(l, "se ve el logotipo en el inicio");
      await ir(pg, "#p/ferrol"); await pg.waitForTimeout(400);
      await pg.waitForTimeout(400); const f = await pg.$$eval(".fotos img", L => L.filter(i => i.getBoundingClientRect().left < innerWidth).map(i => i.crossOrigin + ":" + (i.complete && i.naturalWidth > 0))); ok(f.length > 0 && f.every(x => x === "anonymous:true"), "las fotos se piden con CORS y cargan: " + f.join(","));
      await pg.click("#abrir-ajustes"); ok((await pg.textContent(".dlg-c")).includes("se usa con su autorización"), "Ajustes dice que el logotipo se usa con autorización");
      const mail = await pg.$eval('a[href^="mailto:"]', a => a.href); ok(/mailto:.+@.+\?subject=Mis%20Paradores%20\d/.test(mail), "el contacto es un mailto: " + mail);
      ok(!(await pg.content()).includes("github.com/indalo-apps/paradores/issues"), "ya no hay enlace a GitHub issues");
      await pg.context().close(); }

    // 4. Contraste de los bordes de los controles (WCAG 1.4.11: 3:1)
    for (const tema of ["light", "dark"]) {
      const pg = await pagina(browser, { tema, estado: ESTADO(4) });
      const medir = sel => pg.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const col = s => { const m = s.match(/[\d.]+/g).map(Number); return m.slice(0, 3).concat(m[3] ?? 1); };
        const fondo = el => { for (let x = el; x; x = x.parentElement){ const c = col(getComputedStyle(x).backgroundColor); if (c[3] > .9) return c; } return col(getComputedStyle(document.body).backgroundColor); };
        return { borde: col(getComputedStyle(e).borderTopColor), fondo: fondo(e.parentElement) }; }, sel);
      const lista = [["#inicio", ".acciones-inicio .btn-2"], ["#pasaporte", ".filtros button"], ["#pasaporte", ".buscar"], ["#mapa", ".mapa-zoom button"], ["#jugar", ".juego-card"], ["#juego/foto", ".respuestas button"]];
      for (const [h, sel] of lista){ await ir(pg, h); const m = await medir(sel); ok(m && cr(m.borde, m.fondo) >= 3, `borde de ${sel} [${tema}]: ${m ? cr(m.borde, m.fondo).toFixed(2) : "no está"}:1`); }
      await ir(pg, "#p/cuenca"); await pg.click("#poner"); await pg.click("#editar"); const m = await medir(".campo input"); ok(m && cr(m.borde, m.fondo) >= 3, `borde de los campos [${tema}]: ${m ? cr(m.borde, m.fondo).toFixed(2) : "no está"}:1`);
      await pg.keyboard.press("Escape"); await pg.click("#abrir-ajustes"); const o = await medir(".opciones button"); ok(o && cr(o.borde, o.fondo) >= 3, `borde de los botones de Ajustes [${tema}]: ${o ? cr(o.borde, o.fondo).toFixed(2) : "no está"}:1`);
      await pg.context().close();
    }

    // 5. Recuperar una copia: valida antes y no estropea nada si falla
    const subirCopia = async (pg, obj) => { await pg.click("#abrir-ajustes"); await pg.setInputFiles("#aj-recuperar", { name: "copia.json", mimeType: "application/json", buffer: Buffer.from(typeof obj === "string" ? obj : JSON.stringify(obj)) }); await pg.waitForTimeout(300); };
    const jpgB64 = pg => pg.evaluate(async () => (await new Promise(r => { const c = document.createElement("canvas"); c.width = c.height = 8; c.getContext("2d").fillRect(0, 0, 8, 8); c.toBlob(r, "image/jpeg"); }).then(b => new Promise(o => { const f = new FileReader(); f.onload = () => o(f.result.split(",")[1]); f.readAsDataURL(b); }))));
    { const pg = await pagina(browser, { estado: ESTADO(2) }); await ponerFotosBD(pg, [{ pid: "ferrol" }]);
      await subirCopia(pg, "esto no es json"); ok((await pg.textContent("#aj-msg")).includes("no es una copia"), "rechaza un archivo que no es JSON");
      ok(Object.keys(JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))).v).length === 2 && (await fotosBD(pg)).length === 1, "tras rechazarlo, todo sigue igual");
      await pg.setInputFiles("#aj-recuperar", { name: "c.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ app: "otra" })) }); await pg.waitForTimeout(200);
      ok((await pg.textContent("#aj-msg")).includes("no es una copia"), "rechaza una copia de otra app");
      await pg.context().close(); }
    { const pg = await pagina(browser, { estado: ESTADO(1) }); const j = await jpgB64(pg);
      const copia = { app: "paradores", version: "1.0", fecha: new Date().toISOString(), datos: { nombre: "Ana", v: { ferrol: { f: "2024-05", con: "Juan", nota: "Bonito", t: 5 }, gredos: { f: "malo", con: 7, nota: null }, noexiste: { f: "2020" }, cadiz: "x" }, quiero: { ronda: 1, noexiste: 1 }, rec: { foto: "7 de 10", parejas: "<script>", otro: "9 de 9" }, extra: "x" },
        fotos: [{ pid: "ferrol", fecha: 1, jpg: j }, { pid: "ferrol", fecha: 2, jpg: "AAAA" }, { pid: "noexiste", fecha: 3, jpg: j }, { pid: "gredos", fecha: 4, jpg: j }] };
      await subirCopia(pg, copia); ok((await pg.textContent(".dlg-c")).includes("tiene 2 sellos y 4 fotos"), "cuenta sellos válidos: " + (await pg.textContent(".dlg-c")).slice(0, 120));
      await pg.click("#si-rec"); await pg.waitForTimeout(500);
      const S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1")));
      ok(Object.keys(S.v).sort().join() === "ferrol,gredos", "solo quedan sellos de paradores que existen: " + Object.keys(S.v));
      ok(S.v.gredos.f === "" && S.v.gredos.con === "" && S.v.ferrol.f === "2024-05", "se limpian los campos mal formados");
      ok(Object.keys(S.quiero).join() === "ronda" && S.rec.foto === "7 de 10" && !S.rec.parejas && !S.rec.otro && !S.extra, "se limpian «quiero ir», récords y campos sobrantes");
      const fb = await fotosBD(pg); ok(fb.length === 2 && fb.every(f => f.ok), "solo se guardan las fotos buenas: " + JSON.stringify(fb));
      ok((await aviso(pg)).includes("2 fotos no se pudieron leer"), "avisa de las fotos que no se pudieron leer: " + await aviso(pg));
      ok(!!(await pg.evaluate(() => localStorage.getItem("paradores-v1-antes"))), "guarda lo anterior por si hay que volver atrás");
      await pg.context().close(); }
    { const pg = await pagina(browser, { estado: ESTADO(2) }); const j = await jpgB64(pg); await ponerFotosBD(pg, [{ pid: "ferrol" }, { pid: "cadiz" }]);
      await subirCopia(pg, { app: "paradores", fecha: new Date().toISOString(), datos: { v: { gredos: { f: "2021" } } }, fotos: [{ pid: "gredos", fecha: 1, jpg: j }] });
      await pg.evaluate(() => { IDBObjectStore.prototype.add = function(){ throw new Error("fallo de prueba"); }; });   // el iPhone se queda sin espacio, por ejemplo
      await pg.click("#si-rec"); await pg.waitForTimeout(500);
      const S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1")));
      ok(Object.keys(S.v).join() === "ferrol,gredos" || Object.keys(S.v).sort().join() === "ferrol,gredos", "si falla, los sellos de antes siguen: " + Object.keys(S.v));
      await pg.evaluate(() => { delete IDBObjectStore.prototype.add; });
      const fb = await fotosBD(pg); ok(fb.length === 2, "si falla, las fotos de antes siguen: " + JSON.stringify(fb));
      ok((await aviso(pg)).includes("No se ha cambiado nada"), "avisa de que no se ha cambiado nada: " + await aviso(pg));
      await pg.context().close(); }

    // 6. Fotos propias
    { const pg = await pagina(browser); await ir(pg, "#p/ferrol");
      await pg.evaluate(() => { window.__tb = HTMLCanvasElement.prototype.toBlob; HTMLCanvasElement.prototype.toBlob = function(cb){ cb(null); }; });
      await pg.setInputFiles("#subir-fotos", { name: "f.png", mimeType: "image/png", buffer: PNG }); await pg.waitForTimeout(500);
      ok((await aviso(pg)).includes("No se ha podido guardar"), "si el iPhone no puede reducir la foto, lo dice: " + await aviso(pg)); ok((await fotosBD(pg)).length === 0, "no se guarda una foto nula");
      await pg.evaluate(() => { HTMLCanvasElement.prototype.toBlob = window.__tb; });
      await pg.setInputFiles("#subir-fotos", { name: "f.png", mimeType: "image/png", buffer: PNG }); await pg.waitForTimeout(500);
      ok((await fotosBD(pg)).length === 1 && (await pg.$$("#mis-fotos button")).length === 1, "una foto buena se guarda y se ve");
      await ponerFotosBD(pg, [{ pid: "ferrol", malo: true }]); await ir(pg, "#inicio"); await ir(pg, "#p/ferrol"); await pg.waitForTimeout(400);
      ok((await pg.$$("#mis-fotos button")).length === 1, "una foto estropeada no rompe la galería");
      ok((await fotosBD(pg)).every(f => f.ok), "la foto estropeada se limpia");
      await pg.context().close(); }

    // 7. «¿A cuál fuiste antes?» solo cuando el orden está claro; el juego se abre con 3 sellos
    { const e = ESTADO(3); e.v.ferrol.f = "2024"; e.v.gredos.f = "2024-03"; e.v.cadiz.f = "2023-06";
      const pg = await pagina(browser, { estado: e });
      const r = await pg.evaluate(() => { let malas = 0, conCadiz = 0, total = 0; for (let i = 0; i < 300; i++) for (const q of preguntasRecuerdos()) if (q.t.startsWith("¿A cuál")){ total++; const ids = q.op.map(o => o).join("|"); if (ids.includes("Ferrol") && ids.includes("Gredos")) malas++; if (ids.includes("Cádiz")) conCadiz++; } return { malas, conCadiz, total }; });
      ok(r.malas === 0 && r.conCadiz > 0, "no pregunta «antes» entre 2024 y 2024-03 (y sí con 2023): " + JSON.stringify(r));
      await ir(pg, "#jugar"); ok((await pg.getAttribute('.juego-card[data-ir="#juego/recuerdos"]', "aria-disabled")) === null, "con 3 sellos se abre «¿Te acuerdas?»");
      await ir(pg, "#juego/recuerdos"); ok((await pg.$$(".respuestas button")).length >= 2, "salen preguntas");
      await pg.context().close();
      const p2 = await pagina(browser, { estado: ESTADO(2) }); await ir(p2, "#jugar");
      ok((await p2.getAttribute('.juego-card[data-ir="#juego/recuerdos"]', "aria-disabled")) === "true", "con 2 sellos sigue bloqueado"); await p2.context().close(); }

    // 8. Copia de seguridad: recordatorio y archivo
    { const pg = await pagina(browser, { estado: ESTADO(4) });
      ok(!!(await pg.$("#ir-copia")), "con 4 sellos y sin copia, el inicio recuerda hacerla");
      await ponerFotosBD(pg, [{ pid: "ferrol" }, { pid: "gredos" }, { pid: "ferrol", malo: true }]);
      await pg.evaluate(() => Object.defineProperty(navigator, "canShare", { value: undefined, configurable: true }));
      await pg.click("#ir-copia"); await pg.waitForSelector("#cp-guardar");
      ok((await pg.textContent(".dlg-c")).includes("Lleva 4 sellos y 2 fotos"), "la copia se prepara y dice qué lleva: " + (await pg.textContent(".dlg-c")).slice(0, 90));
      ok(!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))), "hasta que no se guarda, no se apunta la copia");
      const [d] = await Promise.all([pg.waitForEvent("download"), pg.click("#cp-guardar")]);
      const J = JSON.parse(fs.readFileSync(await d.path(), "utf8"));
      ok(J.app === "paradores" && J.fotos.length === 2 && Object.keys(J.datos.v).length === 4, "el archivo trae 4 sellos y 2 fotos (sin la estropeada): " + J.fotos.length);
      await pg.waitForTimeout(300); ok(!!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))), "se apunta cuándo se hizo la copia");
      ok(!(await pg.$("#dlg")), "al guardar la copia se cierra la ventana");
      await ir(pg, "#pasaporte"); await ir(pg, "#inicio"); ok(!(await pg.$("#ir-copia")), "después de la copia ya no insiste");
      await pg.context().close(); }

    // 8b. Copia con «Guardar en Archivos» (hoja de compartir del iPhone): cancelar no cuenta como copia hecha
    { const pg = await pagina(browser, { estado: ESTADO(4) });
      await pg.evaluate(() => { window.__comp = []; Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
        Object.defineProperty(navigator, "share", { value: async d => { window.__comp.push(d.files[0].name); if (window.__cancela){ const e = new Error("x"); e.name = "AbortError"; throw e; } }, configurable: true }); window.__cancela = true; });
      await pg.click("#ir-copia"); await pg.waitForSelector("#cp-guardar");
      ok((await pg.textContent(".dlg-c")).includes("Guardar en Archivos"), "explica que hay que elegir «Guardar en Archivos»");
      await pg.click("#cp-guardar"); await pg.waitForTimeout(200);
      ok((await pg.textContent("#cp-res")).includes("Todavía no se ha guardado") && !!(await pg.$("#cp-guardar")), "si cancela la hoja, lo dice y deja volver a intentarlo");
      ok(!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))), "cancelar no apunta la copia");
      await pg.evaluate(() => { window.__cancela = false; }); await pg.click("#cp-guardar"); await pg.waitForTimeout(300);
      ok((await pg.evaluate(() => window.__comp.length)) === 3 && /copia .*\.json$/.test(await pg.evaluate(() => window.__comp[2])), "se comparte un archivo .json (1.ª vez directa y cancelada, 2.ª con el botón y cancelada, 3.ª buena)");
      ok(!!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))) && !(await pg.$("#dlg")), "al guardar de verdad se apunta y se cierra");
      await pg.context().close(); }

    // 8b1. Un solo toque: si el iPhone deja compartir enseguida, la copia se guarda sin segunda ventana
    { const pg = await pagina(browser, { estado: ESTADO(4) });
      await pg.evaluate(() => { window.__comp = []; Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
        Object.defineProperty(navigator, "share", { value: async d => { window.__comp.push(d.files[0].name); }, configurable: true }); });
      await pg.click("#ir-copia"); await pg.waitForTimeout(600);
      ok((await pg.evaluate(() => window.__comp.length)) === 1 && !(await pg.$("#cp-guardar")) && !(await pg.$("#dlg")), "con un solo toque se abre la hoja de compartir y no sale segunda ventana");
      ok((await aviso(pg)).includes("Copia guardada") && !!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))), "avisa «Copia guardada» y apunta la copia");
      await pg.context().close(); }
    // 8b1b. Si el iPhone no deja compartir sin otro toque (NotAllowedError), sale la ventana de siempre con el botón
    { const pg = await pagina(browser, { estado: ESTADO(4) });
      await pg.evaluate(() => { window.__comp = []; Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
        Object.defineProperty(navigator, "share", { value: async d => { window.__comp.push(1); if (window.__comp.length === 1){ const e = new Error("gesto"); e.name = "NotAllowedError"; throw e; } }, configurable: true }); });
      await pg.click("#ir-copia"); await pg.waitForSelector("#cp-guardar");
      ok(!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))) && !(await pg.textContent("#cp-res")).trim(), "sin permiso para compartir al instante, sale «Guardar la copia» y no se apunta nada");
      await pg.click("#cp-guardar"); await pg.waitForTimeout(300);
      ok((await pg.evaluate(() => window.__comp.length)) === 2 && !!(await pg.evaluate(() => localStorage.getItem("paradores-copia"))), "con el botón sí se comparte y se apunta");
      await pg.context().close(); }

    // 8b2. Con sello, el círculo se rellena con la foto del parador; sin sello, no
    { const pg = await pagina(browser, { estado: ESTADO(2) }); await ir(pg, "#pasaporte"); await pg.waitForTimeout(300);
      ok((await pg.$$('.sello-btn[data-id="ferrol"] .sello-w img.foto-sello')).length === 1, "el sello de Ferrol lleva la foto del parador");
      ok((await pg.$$('.sello-btn[data-id="cadiz"] .sello-w')).length === 0, "un parador sin sello no lleva foto");
      ok(await pg.$eval('.sello-btn[data-id="ferrol"] .ic-tipo', e => getComputedStyle(e).display === "none"), "con foto se oculta el dibujo del tipo de edificio");
      await pg.$eval('.sello-btn[data-id="ferrol"] .foto-sello', e => { e.onerror = null; e.parentNode.classList.add("sin-img"); });
      ok(await pg.$eval('.sello-btn[data-id="ferrol"] .ic-tipo', e => getComputedStyle(e).display !== "none"), "si la foto no carga, vuelve el dibujo");
      await pg.context().close(); }
    // 8c. «Deshacer» el último sello marcado con un toque
    { const pg = await pagina(browser, { estado: ESTADO(0) }); await ir(pg, "#pasaporte"); await pg.click("#marcar");
      const nSellos = () => pg.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("paradores-v1")).v).length);
      await pg.click('.sello-btn[data-marca="ferrol"]'); await pg.waitForTimeout(200);
      ok((await nSellos()) === 1 && !!(await pg.$("#aviso-deshacer")), "al poner un sello aparece «Deshacer»");
      await pg.click("#aviso-deshacer"); await pg.waitForTimeout(200);
      ok((await nSellos()) === 0, "«Deshacer» quita el sello recién puesto");
      await pg.click('.sello-btn[data-marca="ferrol"]'); await pg.waitForTimeout(200); await pg.click('.sello-btn[data-marca="ferrol"]'); await pg.waitForTimeout(200);
      ok((await nSellos()) === 0 && !!(await pg.$("#aviso-deshacer")), "al quitar un sello sin datos también sale «Deshacer»");
      await pg.click("#aviso-deshacer"); await pg.waitForTimeout(200); ok((await nSellos()) === 1, "«Deshacer» recupera el sello quitado");
      await pg.context().close();
      const p2 = await pagina(browser, { estado: ESTADO(2) }); await ir(p2, "#pasaporte"); await p2.click("#marcar");
      await p2.click('.sello-btn[data-marca="ferrol"]'); await p2.click("#si-quitar"); await p2.waitForTimeout(200);
      const ns2 = () => p2.evaluate(() => JSON.parse(localStorage.getItem("paradores-v1")).v);
      ok(!(await ns2()).ferrol, "con datos apuntados, se quita tras confirmar");
      await p2.click("#aviso-deshacer"); await p2.waitForTimeout(200);
      const v2 = (await ns2()).ferrol; ok(v2 && v2.con === "María" && v2.nota === "Una nota" && v2.f === "2024-01", "«Deshacer» devuelve el sello con su fecha, compañía y recuerdo: " + JSON.stringify(v2));
      await p2.context().close(); }

    // 9. Barra de abajo, marcado rápido, saltos, mapa, galería y Mis viajes (versión 1.2)
    { const pg = await pagina(browser, { estado: ESTADO(0) });
      const tabs = async () => pg.$$eval("#tabs button", L => L.map(b => b.textContent.trim() + (b.getAttribute("aria-current") ? "*" : "")).join("|"));
      ok((await tabs()) === "Inicio*|Pasaporte|Mapa|Jugar", "barra de abajo en el inicio: " + await tabs());
      await pg.click('#tabs button:has-text("Mapa")'); await pg.waitForTimeout(250); ok((await tabs()) === "Inicio|Pasaporte|Mapa*|Jugar", "pulsar «Mapa» lo marca: " + await tabs());
      await pg.click('#mapa-lista button[data-ir="#p/ferrol"]'); await pg.waitForTimeout(250); ok((await tabs()).includes("Mapa*"), "la ficha mantiene la sección desde la que se entró: " + await tabs());
      const cab = await pg.$eval("#cab", e => e.getBoundingClientRect().bottom), alt = await pg.$eval("#tabs", e => e.getBoundingClientRect().height); ok(alt >= 64 && cab > 40, "la barra de abajo mide " + Math.round(alt));
      // inicio: botón principal y vacío
      await ir(pg, "#inicio"); ok((await pg.textContent("#ini-marcar")).includes("primer sello"), "con 0 sellos, el botón dice «Poner mi primer sello»");
      ok(!(await pg.$(".acciones-inicio .btn-2")), "con 0 sellos no sale «Mis viajes»");
      const foto = await pg.evaluate(() => { const e = document.querySelector(".sueno"); return e ? e.getBoundingClientRect().top : 9999; }); ok(foto < 700, "«Un parador para soñar» se ve sin deslizar (top " + Math.round(foto) + ")");
      // marcado rápido
      await pg.click("#ini-marcar"); await pg.waitForTimeout(300);
      ok((await pg.evaluate(() => location.hash)) === "#pasaporte" && !!(await pg.$("#fin-marcar")), "«Poner mi primer sello» abre el pasaporte en modo marcar");
      await pg.click('.sello-btn[data-marca="ferrol"]'); await pg.waitForTimeout(200);
      let S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(!!S.v.ferrol && S.v.ferrol.f === "", "un toque pone el sello: " + Object.keys(S.v));
      ok((await pg.getAttribute('.sello-btn[data-id="ferrol"]', "aria-pressed")) === "true", "el botón queda marcado");
      ok((await pg.textContent("#pas-sub")).startsWith("1 de 99"), "se actualiza el contador: " + await pg.textContent("#pas-sub"));
      ok((await pg.evaluate(() => document.activeElement.dataset.id)) === "ferrol", "el foco se queda en el parador marcado");
      await pg.click('.sello-btn[data-marca="ferrol"]'); await pg.waitForTimeout(200);
      S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(!S.v.ferrol, "otro toque lo quita (si no tenía nada apuntado)");
      // con datos apuntados pregunta antes
      await pg.evaluate(() => { S.v.gredos = { f: "2022-05", con: "Juan", nota: "", t: 5 }; guardar(); }); await pg.reload(); await pg.waitForSelector("h1");
      await ir(pg, "#pasaporte"); await pg.click("#marcar"); await pg.click('.sello-btn[data-marca="gredos"]'); await pg.waitForTimeout(200);
      ok((await pg.textContent(".dlg-c")).includes("¿Quitar el sello?"), "si tenía fecha o recuerdos, pregunta antes de quitar");
      await pg.click("[data-cierra] >> text=No, dejarlo"); S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(S.v.gredos && S.v.gredos.con === "Juan", "«No, dejarlo» no borra nada");
      await pg.click("#fin-marcar"); await pg.waitForTimeout(200); ok(!!(await pg.$("#marcar")) && !(await pg.$("#fin-marcar")), "«Ya he terminado» sale del modo marcar");
      // salto de comunidad y filtros
      const filtros = await pg.$$eval(".filtros button", L => L.map(b => Math.round(b.getBoundingClientRect().top)).join()); const tops = new Set(filtros.split(",")); ok(tops.size === 2, "los 4 filtros van en 2 filas de 2: " + filtros);
      await pg.selectOption("#ir-ccaa", { label: "Andalucía" }); await pg.waitForFunction(() => document.querySelector("#g-0").getBoundingClientRect().top < 160, null, { timeout: 4000 }).catch(() => {});
      const y = await pg.evaluate(() => Math.round(document.querySelector("#g-0").getBoundingClientRect().top)); ok(y >= 0 && y < 160, "«Ir a una comunidad» lleva a Andalucía (top " + y + ")");
      ok((await pg.$eval("#ir-ccaa", e => e.value)) === "", "el desplegable vuelve a «Elige una comunidad»");
      const sticky = await pg.evaluate(() => { scrollTo(0, document.querySelector("#g-0").offsetTop + 300); return getComputedStyle(document.querySelector(".grupo")).position; }); ok(sticky === "sticky", "los títulos de comunidad se quedan fijos");
      await pg.fill("#buscar-pas", "ronda"); await pg.waitForTimeout(150); ok(!(await pg.$("#ir-ccaa")), "con una sola comunidad no sale el salto");
      // sin sello no pone SIN SELLO escrito en el dibujo, pero sí en su descripción
      await pg.fill("#buscar-pas", ""); await pg.waitForTimeout(150);
      const lab = await pg.$eval('.sello-btn[data-id="ronda"] svg', e => e.getAttribute("aria-label") + "|" + e.textContent); ok(lab.includes("sin sello") && !/SIN SELLO/.test(lab.split("|")[1]), "el sello vacío es más limpio pero sigue describiéndose: " + lab.slice(0, 80));
      ok(!!(await pg.$('.sello-btn[data-id="gredos"] svg g[aria-hidden] path')), "los sellos puestos llevan ✓ dibujado (no solo color)");
      await pg.context().close(); }
    { // Veruela (aún sin abrir) no se marca con un toque
      const pg = await pagina(browser, { estado: ESTADO(0) }); await ir(pg, "#pasaporte"); await pg.click("#marcar");
      ok(!!(await pg.$('.sello-btn[data-id="veruela"]:not([data-marca])')), "un parador sin abrir no se puede marcar con un toque");
      await pg.context().close(); }
    { // Mapa: zona, puntos y nombres
      const pg = await pagina(browser, { estado: ESTADO(2) }); await ir(pg, "#mapa");
      const vb0 = await pg.$eval("#mapa-svg", e => e.viewBox.baseVal.width);
      const r0 = await pg.$$eval("#m-puntos .m-p:not(.v) circle", L => L[0].getBoundingClientRect().width); ok(r0 >= 16, "los puntos sin sello miden al menos 16 px: " + r0.toFixed(1));
      await pg.selectOption("#mapa-zona", "Galicia"); await pg.waitForTimeout(250);
      const vb1 = await pg.$eval("#mapa-svg", e => e.viewBox.baseVal.width); ok(vb1 < vb0 / 2, "«Ver una zona» acerca el mapa: " + vb0.toFixed(0) + " → " + vb1.toFixed(0));
      ok((await pg.$$("#m-puntos .m-t")).length > 3, "al acercar salen los nombres");
      await pg.selectOption("#mapa-zona", "Ceuta"); await pg.waitForTimeout(250); ok((await pg.$$eval("#m-puntos .m-t", L => L.map(t => t.textContent))).includes("Ceuta"), "Ceuta se ve y se nombra");
      await pg.click("#z-todo"); await pg.waitForTimeout(150); ok((await pg.$eval("#mapa-zona", e => e.value)) === "" && (await pg.$$("#m-puntos .m-t")).length === 0, "«Ver toda España» quita nombres y deja «Toda España»");
      ok(!(await pg.content()).includes("Para ver mejor una zona, toca"), "ya no está el texto largo de ayuda del mapa");
      // Mapa con países vecinos y dibujos de edificios al acercar (versión 1.15)
      ok((await pg.$eval(".m-vec", e => e.getAttribute("d").length)) > 5000 && (await pg.$$(".m-rot text")).length >= 6, "el mapa dibuja los países de alrededor y sus nombres");
      ok((await pg.$$("#m-puntos .ic")).length === 0, "con toda España los puntos van sin dibujo");
      await pg.selectOption("#mapa-zona", "Andalucía"); await pg.waitForTimeout(250);
      ok((await pg.$$("#m-puntos .m-p .ic")).length > 5, "al acercar, cada parador lleva el dibujo de su edificio");
      await pg.click("#z-todo"); await pg.waitForTimeout(150);

      await pg.context().close(); }
    { // Ficha: galería y foto grande
      const pg = await pagina(browser, { estado: ESTADO(1) }); await ir(pg, "#p/ferrol"); await pg.waitForTimeout(300);
      ok((await pg.textContent("#f-cuenta")) === "Foto 1 de 4", "contador de fotos: " + await pg.textContent("#f-cuenta"));
      await pg.click("#f-sig"); await pg.waitForTimeout(900); ok((await pg.textContent("#f-cuenta")) === "Foto 2 de 4", "«Siguiente» pasa a la foto 2: " + await pg.textContent("#f-cuenta"));
      await pg.click("#f-ant"); await pg.waitForTimeout(900); ok((await pg.textContent("#f-cuenta")) === "Foto 1 de 4", "«Anterior» vuelve a la 1");
      const w = await pg.$eval(".fotos figure", e => e.getBoundingClientRect().width); ok(w >= 350, "la foto ocupa casi todo el ancho: " + Math.round(w));
      await pg.click('.foto-btn[data-i="0"]'); await pg.waitForTimeout(200); ok(!!(await pg.$(".dlg .foto-grande")) && (await pg.textContent(".dlg-c")).includes("Foto 1 de 4"), "tocar la foto la abre a pantalla completa");
      await pg.click("#v-sig"); await pg.waitForTimeout(150); ok((await pg.textContent(".dlg-c")).includes("Foto 2 de 4"), "en la foto grande, «Siguiente» funciona");
      await pg.click(".dlg-c >> text=Cerrar"); ok(!(await pg.$(".dlg")), "se cierra");
      ok((await pg.$$eval(".enlaces a.btn-3", L => L.length)) === 3, "«Ver en la web», «Cómo llegar» y «Ver en Google Maps» son enlaces discretos");
      ok(((await pg.$eval('.enlaces a[href*="google.com/maps"]', e => e.href)) || "").includes("query=Parador%20de%20Ferrol"), "el enlace de Google Maps busca el parador por su nombre");
      await pg.context().close(); }
    { // ¿Te acuerdas? bloqueado: dice cuántos faltan y lleva a poner sellos
      const pg = await pagina(browser, { estado: ESTADO(1) }); await ir(pg, "#jugar");
      const t = await pg.textContent('.juego-card[aria-disabled="true"]'); ok(t.includes("faltan 2 sellos"), "dice cuántos sellos faltan: " + t.slice(0, 80));
      await pg.click("#j-poner"); await pg.waitForTimeout(250); ok(!!(await pg.$("#fin-marcar")), "«Poner sellos» abre el pasaporte en modo marcar");
      await pg.context().close(); }
    { // Mis viajes
      const e = ESTADO(4); e.v.ferrol.f = "2024-03"; e.v.gredos.f = "2022"; e.v.cadiz.f = ""; e.v.ronda.f = "2024-09"; e.v.ronda.nota = "Una comida estupenda";
      const pg = await pagina(browser, { estado: e }); await ponerFotosBD(pg, [{ pid: "ronda" }]); await ir(pg, "#viajes"); await pg.waitForTimeout(400);
      const años = await pg.$$eval("#viajes-lista .grupo h2", L => L.map(x => x.textContent)); ok(años.join() === "2024,2022,Sin fecha", "agrupa por año, y «Sin fecha» al final: " + años);
      const orden = await pg.$$eval(".viaje b", L => L.map(x => x.textContent)); ok(orden[0].includes("Ronda") && orden[1].includes("Ferrol"), "dentro del año, lo más reciente primero: " + orden.join(" | "));
      ok(!!(await pg.$('.viaje[data-id="ronda"] .vi-f')), "si hay foto propia, se ve al lado");
      ok((await pg.textContent("#viajes-lista")).includes("Una comida estupenda"), "se ve el recuerdo");
      ok((await pg.$$eval(".viaje", L => L.every(b => b.getBoundingClientRect().height >= 64))), "las filas miden al menos 64 px");
      await pg.click('.viaje[data-id="gredos"]'); await pg.waitForTimeout(250); ok((await pg.evaluate(() => location.hash)) === "#p/gredos" && (await pg.textContent(".volver")).includes("Mis viajes"), "desde la ficha se vuelve a «Mis viajes»");
      await pg.context().close();
      const v = await pagina(browser, { estado: ESTADO(0) }); await ir(v, "#viajes"); ok((await v.textContent("#main")).includes("Aún no hay viajes") && !!(await v.$("#v-marcar")), "sin sellos, explica y ofrece ponerlos"); await v.context().close(); }
    { // Sello estampado: frase de ánimo y respeta «reducir movimiento»
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", serviceWorkers: "block" });
      await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/#p/cuenca`); await pg.waitForSelector("h1");
      await pg.click("#poner"); await pg.waitForTimeout(200);
      ok((await pg.textContent(".estampa p")) === "¡Tu primer sello!", "la animación dice «¡Tu primer sello!»: " + await pg.textContent(".estampa p"));
      const anim = await pg.$eval(".estampa svg", e => getComputedStyle(e).animationName); ok(anim === "none", "con «reducir movimiento» no hay animación: " + anim);
      await ctx.close(); }

    // 10. Versión 1.13: medallas, cifras y tarjeta, top 5, rincón y plato, próximo parador y juegos nuevos
    { // Medallas
      const pg = await pagina(browser, { estado: ESTADO(4) });
      ok((await pg.$$(".atajos .btn")).length === 3, "con sellos, el inicio tiene tres atajos (viajes, medallas, cifras)");
      const C = await pg.evaluate(() => colecciones().map(c => [c.id, c.hechos, c.tot]));
      const g = id => C.find(c => c[0] === id);
      ok(g("h1")[1] === 1 && g("h10")[1] === 4 && g("h10")[2] === 10, "metas por número de sellos: " + JSON.stringify([g("h1"), g("h10")]));
      ok(g("cc-Galicia")[1] === 1 && g("cc-Andalucía")[1] === 2 && g("cc-Galicia")[2] > 5, "colecciones por comunidad: " + JSON.stringify([g("cc-Galicia"), g("cc-Andalucía")]));
      ok(g("hcc5")[1] === 3 && g("htipos")[1] >= 2, "«Viajera» cuenta comunidades distintas y «de cada tipo» cuenta tipos: " + JSON.stringify([g("hcc5"), g("htipos")]));
      const suma = await pg.evaluate(() => GRUPOS_TIPO.reduce((s, g) => s + ABIERTOS.filter(p => g[2].includes(p.tipo)).length, 0)); ok(suma === 99, "los grupos de tipos suman los 99 paradores: " + suma);
      await ir(pg, "#medallas"); ok((await pg.$$(".fila-med")).length === C.length, "salen todas las medallas: " + (await pg.$$(".fila-med")).length);
      ok((await pg.textContent(".sub")).includes("Tienes 1 medalla"), "dice cuántas medallas tiene: " + await pg.textContent(".sub"));
      ok(await pg.$eval(".fila-med.hecha", e => e.textContent.includes("Conseguida")), "la medalla conseguida dice «Conseguida» (no solo color)");
      await pg.click('[data-med="cc-Galicia"]'); await pg.waitForTimeout(150);
      ok((await pg.textContent(".dlg-c")).includes("Llevas 1 de") && (await pg.$$(".dlg-c .lista button")).length > 5, "tocar una colección lista sus paradores");
      const prim = await pg.$eval(".dlg-c .lista button", e => e.textContent); ok(prim.includes("te falta"), "primero salen los que faltan: " + prim.slice(0, 60));
      await pg.click(".dlg-c .lista button"); await pg.waitForTimeout(250); ok((await pg.textContent(".volver")).includes("Medallas"), "desde la ficha se vuelve a «Medallas»");
      await pg.context().close();
      // al completar una colección sale el aviso de la medalla
      const e2 = ESTADO(0); e2.v.ronda = { f: "", con: "", nota: "", t: 1 };
      const p2 = await pagina(browser, { estado: e2 }); await ir(p2, "#pasaporte"); await p2.click("#marcar"); await p2.click('.sello-btn[data-marca="gijon"]'); await p2.waitForTimeout(200);
      ok((await aviso(p2)).includes("Nueva medalla: Edificios singulares"), "al completar una colección avisa de la medalla: " + await aviso(p2));
      await p2.click("#aviso-deshacer"); await p2.waitForTimeout(200);
      await p2.click('.sello-btn[data-marca="gijon"]'); await p2.waitForTimeout(200); ok((await aviso(p2)).includes("Nueva medalla"), "y otra vez si se vuelve a completar");
      await p2.context().close();
      // desde la ficha (con la animación) también
      const p3 = await pagina(browser, { estado: e2 }); await ir(p3, "#p/gijon"); await p3.click("#poner"); await p3.waitForTimeout(200);
      ok((await p3.textContent(".estampa")).includes("Nueva medalla: Edificios singulares"), "la animación del sello muestra la medalla nueva");
      await p3.context().close(); }

    { // Cifras y tarjeta
      const e = ESTADO(4); e.v.ferrol.f = "2024-03"; e.v.gredos.f = "2023-06"; e.v.cadiz.f = "2024-09"; e.v.ronda.f = "2024-10"; e.v.cadiz.con = "María"; e.v.ronda.con = "maría";
      const pg = await pagina(browser, { estado: e }); await ir(pg, "#cifras");
      const t = await pg.textContent(".cifras"); ok(t.includes("4 de 99") && /Comunidades\s*3 de \d+/.test(t) && /Provincias\s*4 de \d+/.test(t), "cifras: paradores, comunidades y provincias: " + t.replace(/\s+/g, " ").slice(0, 160));
      ok(t.includes("Parador de Ferrol") && t.includes("Más al norte") && t.includes("Más al sur"), "salen el más al norte y el más al sur");
      ok(/Más veces con\s*María\s*3 paradores/.test(t), "«Más veces con» junta María y maría: " + t.replace(/\s+/g, " ").slice(-90));
      ok((await pg.$$(".anios li")).length === 2 && (await pg.textContent(".cifras")).includes("Mejor año"), "paradores por año y mejor año");
      await pg.selectOption("#c-anio", "2024"); await pg.waitForTimeout(150); ok((await pg.textContent(".cifras")).includes("3 parador") && !(await pg.$(".anios")), "al elegir un año salen solo sus sellos: " + (await pg.textContent(".cifras")).replace(/\s+/g, " ").slice(0, 50));
      await pg.evaluate(() => { window.__comp = []; Object.defineProperty(navigator, "canShare", { value: f => !!(f && f.files && f.files[0] && f.files[0].type === "image/png"), configurable: true });
        Object.defineProperty(navigator, "share", { value: async d => { window.__comp.push([d.files[0].name, d.files[0].type, d.files[0].size]); }, configurable: true }); });
      await pg.click("#c-compartir"); await pg.waitForSelector("#tj-compartir:not([disabled])", { timeout: 8000 });
      ok((await pg.textContent("#tj-compartir")) === "Compartir la tarjeta" && !!(await pg.$(".tarjeta-prev svg")), "la tarjeta se prepara y se ve");
      await pg.click("#tj-compartir"); await pg.waitForTimeout(300);
      const c = await pg.evaluate(() => window.__comp[0]); ok(c && /2024\.png$/.test(c[0]) && c[1] === "image/png" && c[2] > 3000, "se comparte un PNG con datos: " + JSON.stringify(c));
      ok(!(await pg.$("#dlg")), "al compartir se cierra la ventana");
      await pg.context().close();
      const v = await pagina(browser, { estado: ESTADO(0) }); await ir(v, "#cifras"); ok(!!(await v.$("#c-marcar")) && !(await v.$("#c-compartir")), "sin sellos, ofrece ponerlos y no hay tarjeta"); await v.context().close(); }

    { // Rincón favorito, lo mejor que comí y top 5
      const pg = await pagina(browser, { estado: ESTADO(3) }); await ir(pg, "#p/ferrol");
      await pg.click("#editar"); await pg.fill("#fv-rin", "La terraza"); await pg.fill("#fv-plato", "El pulpo"); await pg.click('button[type="submit"]'); await pg.waitForTimeout(200);
      ok((await pg.textContent("#caja-visita")).includes("La terraza") && (await pg.textContent("#caja-visita")).includes("El pulpo"), "la ficha enseña el rincón y el plato");
      await pg.click("#top5"); await pg.waitForTimeout(150); ok((await pg.$$("#dlg [data-pos]")).length === 1, "con el top 5 vacío solo sale el puesto 1");
      await pg.click('#dlg [data-pos="0"]'); await pg.waitForTimeout(150);
      let S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(S.top.join() === "ferrol", "queda en el puesto 1: " + S.top + " / " + await aviso(pg));
      ok((await pg.textContent("#top5")).includes("Mi nº 1"), "el botón dice «Mi nº 1»");
      await ir(pg, "#p/gredos"); await pg.click("#top5"); await pg.waitForTimeout(150); ok((await pg.$$("#dlg [data-pos]")).length === 2, "con uno en la lista salen dos puestos");
      await pg.click('#dlg [data-pos="0"]'); await pg.waitForTimeout(150);
      S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(S.top.join() === "gredos,ferrol", "al ponerlo el primero, el otro baja: " + S.top);
      await ir(pg, "#viajes"); await pg.waitForTimeout(250);
      const lis = await pg.$$eval(".top5 li", L => L.map(x => x.textContent.replace(/\s+/g, " "))); ok(lis.length === 2 && lis[0].includes("Gredos") && lis[1].includes("Ferrol") && lis[1].includes("La terraza"), "«Mis viajes» enseña el top 5 en orden: " + lis.join(" | "));
      ok((await pg.textContent("#viajes-lista")).includes("El pulpo"), "y el plato en el viaje");
      await ir(pg, "#p/gredos"); await pg.click("#top5"); await pg.click("#top-quitar"); await pg.waitForTimeout(150);
      S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(S.top.join() === "ferrol", "«Quitar de mi top 5» lo quita: " + S.top);
      // si se quita el sello de uno del top, no sale
      await pg.evaluate(() => { delete S.v.ferrol; guardar(); }); ok(await pg.evaluate(() => topValido().length) === 0, "un parador sin sello no cuenta en el top 5");
      await pg.context().close();
      // seis candidatos: el sexto no cabe
      const e = ESTADO(6); e.top = ["ferrol", "gredos", "cadiz", "ronda", "granada"];
      const p6 = await pagina(browser, { estado: e }); await ir(p6, "#p/cuenca"); await p6.click("#top5"); await p6.waitForTimeout(150);
      ok((await p6.$$("#dlg [data-pos]")).length === 5 && (await p6.textContent("#dlg")).includes("sale de la lista"), "con 5 ya puestos avisa de que el último sale");
      await p6.context().close(); }

    { // Próximo parador
      const iso = d => { const z = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
      const en = k => { const d = new Date(); d.setDate(d.getDate() + k); return iso(d); };
      const pg = await pagina(browser, { estado: ESTADO(1) }); await ir(pg, "#p/cuenca");
      ok(!(await pg.$(".proximo")), "sin próximo parador, el inicio no enseña nada");
      await pg.click("#prox"); await pg.fill("#pr-f", en(10)); await pg.click('#f-prox button[type="submit"]'); await pg.waitForTimeout(200);
      ok((await pg.textContent("#prox")).includes("✓ Mi próximo parador"), "la ficha marca el próximo parador");
      await ir(pg, "#inicio"); const t = await pg.textContent(".proximo"); ok(t.includes("Cuenca") && t.includes("Faltan 10 días"), "el inicio cuenta los días: " + t.replace(/\s+/g, " ").slice(0, 120));
      ok(await pg.$eval('.proximo a[href*="paradores.es"]', a => a.href.startsWith("https://paradores.es/es/")), "hay enlace a paradores.es para reservar");
      await pg.click("#prox-cambiar"); await pg.fill("#pr-f", en(1)); await pg.click('#f-prox button[type="submit"]'); await pg.waitForTimeout(250);
      ok((await pg.textContent(".proximo")).includes("¡Es mañana!"), "cambiar la fecha se nota en el inicio");
      await pg.click("#prox-cambiar"); await pg.fill("#pr-f", en(-3)); await pg.click('#f-prox button[type="submit"]'); await pg.waitForTimeout(250);
      ok((await pg.textContent(".proximo")).includes("Era hace 3 días") && (await pg.textContent(".proximo")).includes("¿Ya has estado?") && !!(await pg.$("#prox-sello")), "si la fecha pasó, pregunta si ya ha estado");
      await pg.click("#prox-sello"); await pg.waitForTimeout(300);
      const S = JSON.parse(await pg.evaluate(() => localStorage.getItem("paradores-v1"))); ok(S.v.cuenca && S.v.cuenca.f === en(-3).slice(0, 7), "«Sí, poner el sello» lo pone con el mes de la fecha: " + JSON.stringify(S.v.cuenca));
      ok(!(await pg.$(".proximo")), "con el sello puesto ya no es el próximo");
      await pg.context().close();
      const p2 = await pagina(browser, { estado: ESTADO(1) }); await ir(p2, "#p/cuenca"); await p2.click("#prox"); await p2.click('#f-prox button[type="submit"]'); await p2.waitForTimeout(200); await ir(p2, "#inicio");
      ok((await p2.textContent(".proximo")).includes("sin fecha todavía") && (await p2.textContent("#prox-cambiar")).includes("Poner la fecha"), "también se puede dejar sin fecha");
      await p2.click("#prox-cambiar"); await p2.click("#pr-quitar"); await p2.waitForTimeout(250); ok(!(await p2.$(".proximo")), "«Ya no es mi próximo» lo quita");
      await ir(p2, "#p/ferrol"); ok(!(await p2.$("#prox")), "un parador con sello no ofrece «próximo»");
      await p2.context().close(); }

    { // Juegos nuevos
      const pg = await pagina(browser, { estado: ESTADO(0) }); await ir(pg, "#jugar");
      ok((await pg.$$(".juego-card")).length === 7, "ahora hay siete juegos: " + (await pg.$$(".juego-card")).length);
      const r = await pg.evaluate(() => { let mal = 0, n = 0; for (let i = 0; i < 100; i++) { const Q = preguntasAntes(); n += Q.length; for (const q of Q) if (q.op.length !== 4 || new Set(q.op).size !== 4 || !q.op.includes(q.ok) || !q.exp || !q.foto) mal++; if (Q.length !== 10) mal++; } return { mal, n }; });
      ok(r.mal === 0, "«¿Qué era antes?» siempre da 10 preguntas con 4 opciones distintas y explicación: " + JSON.stringify(r));
      await ir(pg, "#juego/antes"); ok(!!(await pg.$(".q-foto")) && (await pg.textContent(".pregunta")).includes("antes de ser parador"), "sale foto y pregunta");
      const t0 = await pg.evaluate(() => { const q = juegoActivo.Q[0]; return q.ok; });
      await pg.click(`.respuestas button[data-o="${t0}"]`); await pg.waitForTimeout(150);
      ok((await pg.textContent("#fb")).includes("¡Muy bien!") && /Parador|parador/.test(await pg.textContent(".fb-exp")), "acertar enseña qué era el edificio: " + (await pg.textContent("#fb")).slice(0, 100));
      await ir(pg, "#juego/detalle"); ok(!!(await pg.$("#detalle")) && !(await pg.$("#detalle.entera")), "«Un detalle» enseña un trozo ampliado");
      const esc0 = await pg.$eval("#detalle img", i => getComputedStyle(i).transform); ok(esc0 !== "none", "la foto está ampliada: " + esc0);
      const z0 = await pg.$eval("#detalle", e => e.style.getPropertyValue("--zx") + "," + e.style.getPropertyValue("--zy"));
      let cambio = false; for (let i = 0; i < 6 && !cambio; i++) { await pg.click("#otro-trozo"); cambio = (await pg.$eval("#detalle", e => e.style.getPropertyValue("--zx") + "," + e.style.getPropertyValue("--zy"))) !== z0; }
      ok(cambio, "«Ver otro trozo» cambia el trozo");
      const ok1 = await pg.evaluate(() => juegoActivo.Q[0].ok); await pg.click(`.respuestas button[data-o="${ok1}"]`); await pg.waitForTimeout(200);
      ok(!!(await pg.$("#detalle.entera")) && (await pg.$eval("#otro-caja", e => e.hidden)), "al responder se ve la foto entera y desaparece «Ver otro trozo»");
      await pg.context().close(); }
    { // Sopa de letras (1.14)
      const pg = await pagina(browser, { estado: ESTADO(0) });
      const g = await pg.evaluate(() => { let mal = 0; for (let i = 0; i < 300; i++){ const s = generarSopa(); if (!s || s.pon.length !== 6){ mal++; continue; } for (const q of s.pon){ const t = q.cel.map(([r, c]) => s.G[r][c]).join(""); if (t !== q.w) mal++; } } return mal; });
      ok(g === 0, "la sopa siempre tiene 6 palabras bien colocadas: " + g + " fallos");
      await ir(pg, "#juego/sopa");
      ok((await pg.$$(".sp-c")).length === 49 && (await pg.$$(".sp-lista li")).length === 6, "tablero 7×7 y seis palabras");
      const min = await pg.$$eval(".sp-c", bs => Math.min(...bs.map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))));
      ok(min >= 43.5, "las letras miden al menos 44 px: " + min.toFixed(1));
      const tocar = async ([r, c]) => pg.click(`.sp-c[data-r="${r}"][data-c="${c}"]`);
      // un intento fallido (dos letras que no forman línea ni palabra) no encuentra nada
      const q0 = await pg.evaluate(() => juegoActivo.pon[0].cel);
      await tocar(q0[0]); await tocar(q0[q0.length - 1]);
      ok((await pg.textContent("#sp-hechas")).startsWith("1 de 6") && !!(await pg.$(".sp-lista li.hecha")), "tocar la primera y la última letra encuentra la palabra");
      ok((await pg.$$(".sp-c.hecha")).length >= q0.length, "las letras quedan marcadas");
      // la palabra también vale al revés
      const q1 = await pg.evaluate(() => juegoActivo.pon.find(q => !juegoActivo.hechas.has(q.w)).cel);
      await tocar(q1[q1.length - 1]); await tocar(q1[0]);
      ok((await pg.textContent("#sp-hechas")).startsWith("2 de 6"), "también vale de la última a la primera");
      const antes = await pg.textContent("#sp-int");
      await tocar([0, 0]); await tocar([0, 0]); ok((await pg.textContent("#sp-int")) === antes, "tocar dos veces la misma letra cancela y no cuenta intento");
      ok(!!(await pg.evaluate(() => enJuego())), "la actualización no corta una sopa a medias");
      await pg.click("#sp-pista"); ok(!!(await pg.$(".sp-c.pista")) && (await pg.textContent("#fb")).includes("empieza"), "la pista marca una casilla");
      const resto = await pg.evaluate(() => juegoActivo.pon.filter(q => !juegoActivo.hechas.has(q.w)).map(q => q.cel));
      for (const c of resto){ await tocar(c[0]); await tocar(c[c.length - 1]); }
      ok((await pg.textContent("#fb")).includes("todas") && !!(await pg.$("#otra")), "al acabar sale el mensaje y «Jugar otra vez»");
      ok(/^\d+ intentos$/.test(await pg.evaluate(() => S.rec.sopa)), "se guarda el mejor resultado");
      ok(!(await pg.evaluate(() => enJuego())), "terminada, ya no bloquea la actualización");
      await pg.context().close(); }
    { // Pregunta del nombre al empezar (1.16)
      const pg = await pagina(browser, { nuevo: true });
      await pg.waitForSelector("#f-nombre");
      ok((await pg.textContent("#dlg h2")).includes("bienvenida") && (await pg.$eval("#nb-n", e => e.getBoundingClientRect().height)) >= 44, "la primera vez pregunta el nombre, con campo de al menos 44 px");
      ok((await pg.textContent("h1.hola")).trim() === "Hola", "mientras no hay nombre, el saludo es «Hola» sin inventar uno");
      await pg.fill("#nb-n", "   "); await pg.click("#f-nombre .btn-1"); ok(!!(await pg.$("#f-nombre")), "un nombre en blanco no cierra la ventana");
      await pg.fill("#nb-n", "Lola"); await pg.click("#f-nombre .btn-1"); await pg.waitForTimeout(200);
      ok(!(await pg.$("#dlg")) && (await pg.textContent("h1.hola")).trim() === "Hola, Lola", "al guardar, el inicio saluda por su nombre");
      await pg.reload(); await pg.waitForSelector("h1"); await pg.waitForTimeout(900);
      ok(!(await pg.$("#dlg")) && (await pg.textContent("h1.hola")).trim() === "Hola, Lola", "al volver a abrir, no se pregunta otra vez");
      await pg.context().close(); }
    { const pg = await pagina(browser, { nuevo: true });
      await pg.waitForSelector("#f-nombre"); await pg.click("#dlg .btn-3"); await pg.waitForTimeout(200);
      ok(!(await pg.$("#dlg")) && (await pg.textContent("h1.hola")).trim() === "Hola", "«Ahora no» cierra y deja el saludo sin nombre");
      await pg.reload(); await pg.waitForSelector("h1"); await pg.waitForTimeout(900);
      ok(!(await pg.$("#dlg")), "tras «Ahora no» no vuelve a preguntar");
      await pg.context().close(); }
    { const pg = await pagina(browser, { estado: ESTADO(2) }); await pg.waitForTimeout(900);
      ok(!(await pg.$("#f-nombre")) && (await pg.textContent("h1.hola")).trim() === "Hola, Ana", "quien ya tiene nombre guardado no ve la pregunta");
      await pg.click("#abrir-ajustes"); const aj = await pg.textContent(".dlg-c");
      ok(aj.includes("Carlos Moreno Otto") && aj.includes("Adela Moreno Vega") && (await pg.$eval('meta[name="author"]', e => e.content)).includes("Adela Moreno Vega"), "Ajustes y la meta de autor nombran a Carlos Moreno Otto y a Adela Moreno Vega");
      await pg.context().close(); }

    { // 12. Versión 1.19: «Mi sello» arriba en la ficha; «He estado aquí» sella al momento, sin ventana, con «Deshacer»
      const pg = await pagina(browser, { estado: ESTADO(2) }); await ir(pg, "#p/cuenca");
      const orden = await pg.evaluate(() => { const c = document.querySelector("#caja-visita"), f = document.querySelector("#fotos");
        return { antesFotos: !!(c && f && (c.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING)), texto: c.textContent.replace(/\s+/g, " ").trim() }; });
      ok(orden.antesFotos, "«Mi sello» va arriba, antes de las fotos");
      ok(orden.texto === "Mi sello ⭐ He estado aquí", "«Mi sello» sin la frase: " + orden.texto);
      await pg.click("#poner"); await pg.waitForTimeout(250);
      ok(!(await pg.$("#dlg")), "al pulsar «He estado aquí» no se abre ninguna ventana");
      ok(await pg.evaluate(() => !!S.v.cuenca && JSON.parse(localStorage.getItem("paradores-v1")).v.cuenca), "el sello queda puesto y guardado al momento");
      ok(!!(await pg.$("#caja-visita svg.sello.puesto")) && (await pg.textContent("#editar")).includes("Apuntar cuándo y con quién"), "se ve el sello y la opción de apuntar cuándo y con quién");
      ok(!!(await pg.$("#aviso-deshacer")), "sale el aviso con «Deshacer»");
      await pg.click("#aviso-deshacer"); await pg.waitForTimeout(250);
      ok(await pg.evaluate(() => !S.v.cuenca && !JSON.parse(localStorage.getItem("paradores-v1")).v.cuenca), "«Deshacer» quita el sello");
      ok(!!(await pg.$("#poner")) && /Sello quitado/.test(await aviso(pg)), "tras deshacer vuelve el botón «He estado aquí»");
      await pg.click("#poner"); await pg.waitForTimeout(200); await pg.click("#editar"); await pg.selectOption("#fv-a", "2019"); await pg.click('button[type="submit"]'); await pg.waitForTimeout(200);
      ok((await pg.evaluate(() => S.v.cuenca.f)) === "2019" && (await pg.textContent("#editar")).includes("Cambiar lo apuntado"), "luego se puede apuntar la fecha");
      await pg.context().close(); }
    { // 13. Versión 1.20: la foto del sello nunca se sale del anillo (animación, ficha, inicio, pasaporte, Mis viajes)
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", reducedMotion: "reduce" });
      const JPG = Buffer.from(execFileSync("python3", ["-c", "import io,sys;from PIL import Image;b=io.BytesIO();Image.new('RGB',(330,248),(70,130,180)).save(b,'JPEG');sys.stdout.buffer.write(b.getvalue())"]));
      await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/jpeg" }, body: JPG }));
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(3));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/#p/cuenca`); await pg.waitForSelector("h1"); await pg.waitForTimeout(500);
      const medir = sel => pg.evaluate(sel => [...document.querySelectorAll(sel + " .sello-w")].filter(w => w.querySelector("img.foto-sello") && !w.classList.contains("sin-img")).map(w => {
        const s = w.querySelector("svg").getBoundingClientRect(), f = w.querySelector("img").getBoundingClientRect(), c = w.getBoundingClientRect();
        return { prop: f.width / s.width, dx: Math.abs((f.left + f.width / 2) - (s.left + s.width / 2)), dy: Math.abs((f.top + f.height / 2) - (s.top + s.height / 2)), ancho: c.width / s.width };
      }), sel);
      const malos = L => L.filter(x => x.prop > .72 || x.dx > 1.5 || x.dy > 1.5 || x.ancho > 1.02);
      await pg.click("#poner"); await pg.waitForTimeout(300);
      for (const [n, sel] of [["la animación", ".estampa"], ["la ficha", "#caja-visita"]]){ const L = await medir(sel); ok(L.length && !malos(L).length, `la foto no se sale del sello en ${n}: ` + JSON.stringify(malos(L)[0] || L.length)); }
      for (const [h, n] of [["#inicio", "el inicio"], ["#pasaporte", "el pasaporte"], ["#viajes", "Mis viajes"]]){ await ir(pg, h); await pg.waitForTimeout(400); const L = await medir("main"); ok(L.length && !malos(L).length, `la foto no se sale del sello en ${n}: ` + JSON.stringify(malos(L)[0] || L.length)); }
      await ctx.close(); }
    { // 14. Versión 1.21: el sello nunca queda vacío mientras carga la foto; la ficha y la animación usan la foto ya cargada; botón «Quitar el sello»
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", reducedMotion: "reduce" });
      await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }));
      await ctx.route("**/fotos/*-480.webp", () => {});                         // la foto pequeña propia no llega nunca (se queda esperando)
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(2));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/#pasaporte`, { waitUntil: "domcontentloaded" }); await pg.waitForSelector("h1"); await pg.waitForTimeout(400);
      ok(await pg.$eval('.sello-btn[data-id="ferrol"] .ic-tipo', e => getComputedStyle(e).display !== "none"), "mientras la foto del sello no llega, se ve el dibujo (el sello no queda vacío)");
      await ir(pg, "#p/cuenca"); await pg.click("#poner"); await pg.waitForTimeout(400);
      const src = await pg.evaluate(() => [".estampa", "#caja-visita"].map(s => (document.querySelector(s + " .foto-sello") || {}).src || ""));
      ok(src.every(u => /-960\.webp$/.test(u)), "la ficha y la animación usan la foto grande propia, la que ya se ve en la ficha: " + src.map(u => u.split("/").pop()).join(", "));
      ok(await pg.$eval("#caja-visita .sello-w", e => e.classList.contains("con-img")), "con la foto cargada, el sello de la ficha se rellena con ella");
      await pg.waitForFunction(() => !document.querySelector(".estampa"), null, { timeout: 4000 });
      ok((await pg.textContent("#quitar-sello")).includes("Quitar el sello"), "en «Mi sello» hay un botón para quitar el sello");
      await pg.click("#quitar-sello"); await pg.waitForTimeout(250);
      ok(!(await pg.$("#dlg")) && await pg.evaluate(() => !S.v.cuenca) && !!(await pg.$("#poner")), "sin nada apuntado, quita el sello sin preguntar");
      await pg.click("#aviso-deshacer"); await pg.waitForTimeout(250);
      ok(await pg.evaluate(() => !!S.v.cuenca) && !!(await pg.$("#quitar-sello")), "«Deshacer» vuelve a poner el sello");
      await ir(pg, "#p/ferrol"); await pg.click("#quitar-sello"); await pg.waitForTimeout(200);
      ok(!!(await pg.$("#si-quitar")), "con cosas apuntadas, antes de quitar pregunta");
      await pg.click("#si-quitar"); await pg.waitForTimeout(200); await pg.click("#aviso-deshacer"); await pg.waitForTimeout(200);
      ok(await pg.evaluate(() => S.v.ferrol && S.v.ferrol.nota === "Una nota"), "«Deshacer» recupera también lo apuntado");
      await ctx.close(); }
    // 11. Versión 1.18: sopa más difícil, el ✓ no tapa la fecha, botones del mapa fuera, fotos que no cargan y juegos sin conexión
    { const pg = await pagina(browser, { estado: ESTADO(6) });
      const sp = await pg.evaluate(() => { let misma = 0, entera = 0, diag = 0, tot = 0;
        for (let i = 0; i < 300; i++){ const s = generarSopa(); const ds = s.pon.map(q => q.cel[1][0] === q.cel[0][0] ? "h" : q.cel[1][1] === q.cel[0][1] ? "v" : "d");
          if (new Set(ds).size === 1) misma++; if (ds.includes("d")) diag++; entera += s.pon.filter(q => q.w.length >= SOPA_N).length; tot++; }
        return { misma, entera, diag, tot }; });
      ok(sp.misma === 0, "en la sopa nunca van todas las palabras en la misma dirección: " + sp.misma);
      ok(sp.entera === 0, "ninguna palabra de la sopa ocupa una fila o columna entera: " + sp.entera);
      ok(sp.diag === sp.tot, "toda sopa tiene al menos una palabra en diagonal: " + sp.diag + " de " + sp.tot);
      // Fecha del sello frente a la insignia ✓: ningún punto de la fecha dentro del círculo del ✓, en todos los meses y giros
      const choque = await pg.evaluate(() => { const malos = [];
        const meses = ["01","02","03","04","05","06","07","08","09","10","11","12"];
        for (const p of ABIERTOS.filter(p => fotosDel(p).length)) for (const mes of meses){
          S.v[p.id] = { f: "2018-" + mes, t: 1 };
          const d = document.createElement("div"); d.style.cssText = "position:fixed;left:0;top:0;width:240px"; d.innerHTML = sello(p); document.body.appendChild(d);
          const svg = d.querySelector("svg.sello"), t = svg.querySelector(".s-fecha"), tp = t.firstElementChild, ins = svg.querySelector("g[aria-hidden] > circle");
          const m = t.getCTM(), ms = svg.getScreenCTM().inverse().multiply(t.getScreenCTM());
          const cx = +ins.getAttribute("cx"), cy = +ins.getAttribute("cy"), r = +ins.getAttribute("r") + 1.5;
          const n = tp.getNumberOfChars();
          for (let i = 0; i < n; i++){ for (const pt of [tp.getStartPositionOfChar(i), tp.getEndPositionOfChar(i)]){
            const q = new DOMPoint(pt.x, pt.y).matrixTransform(ms); if (Math.hypot(q.x - cx, q.y - cy) < r){ malos.push(p.id + " " + mes); i = n; break; } } }
          const ini = new DOMPoint(tp.getStartPositionOfChar(0).x, tp.getStartPositionOfChar(0).y).matrixTransform(ms);
          if (ini.x < 6) malos.push(p.id + " " + mes + " (se sale por la izquierda)");
          d.remove(); delete S.v[p.id];
        }
        return malos; });
      ok(!choque.length, "el ✓ no tapa la fecha de ningún sello: " + choque.slice(0, 5).join(", "));
      // Botones del mapa: fuera del dibujo, con su nombre
      await ir(pg, "#mapa"); await pg.waitForTimeout(300);
      const zm = await pg.evaluate(() => { const c = document.querySelector("#mapa-caja").getBoundingClientRect(), z = document.querySelector(".mapa-zoom").getBoundingClientRect();
        return { fuera: z.top >= c.bottom - 1, textos: [...document.querySelectorAll(".mapa-zoom button")].map(b => b.textContent.trim()) }; });
      ok(zm.fuera, "los botones del mapa no tapan el mapa");
      ok(zm.textos.join("|") === "+ Acercar|− Alejar|Toda España", "los botones del mapa llevan su nombre: " + zm.textos.join("|"));
      await pg.context().close(); }
    { // Una foto que no carga: hueco con aviso, nunca la imagen rota; y en un juego se cambia la pregunta
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
      await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 429, body: "" }));
      await ctx.route("**/fotos/*", r => r.fulfill({ status: 404, body: "" }));
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(2));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/#p/ferrol`); await pg.waitForSelector("h1"); await pg.waitForTimeout(800);
      const ff = await pg.evaluate(() => ({ rotas: [...document.querySelectorAll(".fotos img")].filter(i => i.getBoundingClientRect().left < innerWidth).length, huecos: document.querySelectorAll(".fotos .foto-falta").length, txt: (document.querySelector(".foto-falta") || {}).textContent || "" }));
      ok(ff.rotas === 0 && ff.huecos > 0 && /no se ha podido cargar/.test(ff.txt), "una foto que no carga deja un hueco con aviso: " + JSON.stringify(ff));
      await ir(pg, "#juego/foto"); await pg.waitForTimeout(1500);
      const jf = await pg.evaluate(() => ({ cambios: juegoActivo.cambios, hueco: !!document.querySelector(".foto-falta.q-foto"), botones: document.querySelectorAll(".respuestas button").length }));
      ok(jf.cambios >= 1 && jf.cambios <= 4 && jf.botones === 4, "en el juego, si la foto falla se cambia la pregunta (y para a las 3): " + JSON.stringify(jf));
      // Sin conexión y sin fotos guardadas: explica qué juegos sí funcionan
      await ctx.setOffline(true); await ir(pg, "#jugar"); await ir(pg, "#juego/antes"); await pg.waitForTimeout(800);
      ok(/necesita fotos/.test(await pg.textContent("main")), "sin conexión y sin fotos guardadas, el juego de fotos lo explica");
      await ir(pg, "#jugar"); await ir(pg, "#juego/parejas"); await pg.waitForTimeout(800);
      ok(/necesita fotos/.test(await pg.textContent("main")), "sin conexión, parejas también lo explica");
      await ctx.close(); }
    { // Textos y detalles
      const pg = await pagina(browser, { estado: { nombreAsk: true, v: {} } });
      ok((await pg.textContent(".cuenta-t span")).includes("Marca los que conoces (hay"), "el inicio sin sellos dice «Marca los que conoces (hay …)»");
      await pg.context().close();
      const p2 = await pagina(browser, { nuevo: true }); await p2.waitForSelector("#f-nombre");
      const h2 = await p2.evaluate(() => { const h = document.querySelector("#dlg h2"); return { t: h.textContent, o: getComputedStyle(h).outlineStyle, foco: document.activeElement === h }; });
      ok(h2.t.includes("Te damos la bienvenida") && h2.foco && h2.o === "none", "bienvenida sin «Bienvenido» y sin recuadro en el título: " + JSON.stringify(h2));
      await p2.context().close();
      const p3 = await pagina(browser, { vp: { width: 320, height: 568 }, estado: ESTADO(2) });
      const cab = await p3.evaluate(() => { const m = document.querySelector(".cab .marca"); return m.getBoundingClientRect().height; });
      ok(cab < 48, "a 320 px «Mis Paradores» cabe en una línea: " + cab);
      for (const letra of [null, "muy"]){ if (letra){ await p3.evaluate(() => { document.documentElement.dataset.letra = "muy"; }); await p3.waitForTimeout(100); }
        const cortes = await p3.evaluate(() => [...document.querySelectorAll(".atajos .btn span")].filter(s => s.getBoundingClientRect().height > parseFloat(getComputedStyle(s).lineHeight) * 1.5 || s.scrollWidth > s.parentNode.clientWidth).map(s => s.textContent));
        ok(!cortes.length, "a 320 px" + (letra ? " y letra muy grande" : "") + " no se parte ninguna palabra de los atajos: " + cortes.join(", ")); }
      await p3.context().close(); }

    // ===== Versión 2.0 =====
    const PUERTO = () => srv.address().port;
    const contextoFotos = async (vp, extra = {}) => { const ctx = await browser.newContext(Object.assign({ viewport: vp || { width: 390, height: 844 }, serviceWorkers: "block", reducedMotion: "reduce" }, extra)); return ctx; };
    { // 15a. Fotos propias: dentro de la app, con medidas, y sin pedir nada a Wikimedia
      const ctx = await contextoFotos(); const wiki = [];
      await ctx.route("https://upload.wikimedia.org/**", r => { wiki.push(r.request().url()); r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }); });
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(2));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${PUERTO()}/#p/ferrol`); await pg.waitForSelector("h1"); await pg.waitForTimeout(900);
      const im = await pg.evaluate(() => [...document.querySelectorAll(".fotos img")].map(i => ({ src: i.getAttribute("src"), w: +i.getAttribute("width"), h: +i.getAttribute("height"), ss: i.getAttribute("srcset") || "", carga: i.complete && i.naturalWidth > 0 })));
      ok(im.length >= 3 && im.every(x => /^fotos\/ferrol-\d-960\.webp$/.test(x.src)), "las fotos de la ficha son las propias (fotos/…-960.webp): " + im.map(x => x.src).join(", "));
      ok(im.every(x => x.w > 0 && x.h > 0 && /480w/.test(x.ss) && /960w/.test(x.ss)), "llevan ancho, alto y srcset de 480 y 960");
      ok(im[0].carga, "la primera foto propia carga de verdad");
      for (const h of ["#inicio", "#pasaporte", "#mapa", "#jugar"]){ await ir(pg, h); await pg.waitForTimeout(400); }
      const sel = await pg.evaluate(() => 0); await ir(pg, "#pasaporte"); await pg.waitForTimeout(500);
      const ss = await pg.$$eval(".sello-btn.hecho img.foto-sello", L => L.map(i => i.getAttribute("src")));
      ok(ss.length === 2 && ss.every(u => /^fotos\/.*-480\.webp$/.test(u)), "los sellos usan la foto propia pequeña: " + ss.join(", "));
      ok(wiki.length === 0, "con las fotos propias no se pide nada a Wikimedia: " + wiki.length);
      await ctx.close(); }
    { // 15b. Si la foto propia falla, se usa la de Wikimedia (y nunca queda un hueco si esa sí llega)
      const ctx = await contextoFotos(); const wiki = [];
      await ctx.route("https://upload.wikimedia.org/**", r => { wiki.push(r.request().url()); r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }); });
      await ctx.route("**/fotos/*", r => r.fulfill({ status: 404, body: "" }));
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(2));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${PUERTO()}/#p/ferrol`); await pg.waitForSelector("h1"); await pg.waitForTimeout(1200);
      const r = await pg.evaluate(() => ({ huecos: document.querySelectorAll(".fotos .foto-falta").length, wk: [...document.querySelectorAll(".fotos img")].filter(i => /upload\.wikimedia\.org/.test(i.src)).length, sello: (document.querySelector("#caja-visita .foto-sello") || {}).src || "" }));
      ok(r.huecos === 0 && r.wk >= 1 && wiki.length >= 1, "foto propia caída: sale la de Wikimedia, sin huecos: " + JSON.stringify(r));
      ok(/upload\.wikimedia\.org/.test(r.sello) && await pg.$eval("#caja-visita .sello-w", e => e.classList.contains("con-img")), "el sello también cae a Wikimedia y se rellena: " + r.sello.slice(0, 60));
      await ctx.close(); }
    { // 15c. Esquema versionado
      let pg = await pagina(browser, { estado: ESTADO(2) });
      let r = await pg.evaluate(() => ({ esq: S.esq, ESQ: ESQUEMA, g: JSON.parse(localStorage.getItem("paradores-v1")), b: JSON.parse(localStorage.getItem("paradores-v1-esq1") || "null") }));
      ok(r.esq === r.ESQ && r.ESQ >= 2 && r.g.esq === r.ESQ, "datos sin esquema (de la 1.x) se ponen al día y se guardan con su esquema: " + JSON.stringify([r.esq, r.g.esq]));
      ok(r.b && r.b.esq === undefined && Object.keys(r.b.v).length === 2 && r.b.v.ferrol.nota === "Una nota", "antes de migrar se guarda aparte lo que había");
      await pg.context().close();
      pg = await pagina(browser, { estado: Object.assign(ESTADO(2), { esq: 99, campoNuevo: "x" }) });
      r = await pg.evaluate(() => ({ esq: S.esq, g: JSON.parse(localStorage.getItem("paradores-v1")), b: localStorage.getItem("paradores-v1-esq99") }));
      ok(r.esq === 99 && r.g.esq === 99 && r.g.campoNuevo === "x" && !r.b, "datos de un esquema más nuevo no se tocan");
      await pg.evaluate(() => { S.nombre = "Luis"; guardar(); });
      r = await pg.evaluate(() => JSON.parse(localStorage.getItem("paradores-v1"))); ok(r.esq === 99 && r.campoNuevo === "x" && r.nombre === "Luis", "al guardar, no se pierde lo que no se conoce ni se baja el esquema");
      await subirCopia(pg, { app: "paradores", version: "9.9", fecha: new Date().toISOString(), datos: { esq: 99, nombre: "A", v: {} }, fotos: [] });
      ok((await pg.textContent("#aj-msg")).includes("versión más nueva") && !(await pg.$("#si-rec")), "una copia de un esquema más nuevo se rechaza con un aviso claro");
      await pg.context().close();
      pg = await pagina(browser, { estado: ESTADO(1) });
      await subirCopia(pg, { app: "paradores", version: "1.0", fecha: new Date().toISOString(), datos: { nombre: "Ana", v: { ferrol: { f: "2024-05", con: "Juan", nota: "Bonito", t: 5 } } }, fotos: [] });
      await pg.click("#si-rec"); await pg.waitForTimeout(400);
      r = await pg.evaluate(() => ({ esq: S.esq, g: JSON.parse(localStorage.getItem("paradores-v1")).esq, v: Object.keys(S.v).join() }));
      ok(r.esq === 2 && r.g === 2 && r.v === "ferrol", "una copia antigua (sin esquema) se recupera y queda con el esquema actual: " + JSON.stringify(r));
      await pg.context().close(); }
    { // 15d. Protección de los datos
      const ctx = await contextoFotos();
      await ctx.addInitScript(() => { window.__persist = 0; window.__sipersist = true; window.__ya = false;
        Object.defineProperty(navigator, "storage", { configurable: true, value: { persist: async () => { window.__persist++; return window.__sipersist; }, persisted: async () => window.__ya } }); });
      await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); }, ESTADO(2));
      const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${PUERTO()}/#inicio`); await pg.waitForSelector("h1"); await pg.waitForTimeout(300);
      const p0 = await pg.evaluate(() => window.__persist); ok(p0 >= 1, "al abrir la app pide al iPhone que proteja los datos");
      await pg.evaluate(() => { S.nombre = "Luis"; guardar(); guardar(); guardar(); });
      const p1 = await pg.evaluate(() => window.__persist); ok(p1 - p0 <= 1, "al guardar lo pide como mucho una vez más por sesión: " + (p1 - p0));
      await pg.click("#abrir-ajustes"); await pg.waitForTimeout(300);
      ok((await pg.textContent("#aj-proteccion")).includes("marcado tus datos como protegidos") && !(await pg.textContent("#aj-proteccion")).includes("todavía no"), "Ajustes dice que los datos están protegidos cuando el iPhone lo concede");
      await pg.evaluate(() => { window.__sipersist = false; }); await pg.keyboard.press("Escape"); await pg.click("#abrir-ajustes"); await pg.waitForTimeout(300);
      ok((await pg.textContent("#aj-proteccion")).includes("todavía no ha marcado"), "y avisa con claridad cuando no los protege");
      await ctx.close(); }
    { // 15e. Mapa: círculos con número al alejar, el próximo parador y la leyenda
      const pg = await pagina(browser, { estado: ESTADO(2) }); await ir(pg, "#mapa"); await pg.waitForTimeout(400);
      const c = await pg.evaluate(() => ({ g: document.querySelectorAll("#m-puntos .m-g").length, suma: [...document.querySelectorAll("#m-puntos .m-g")].reduce((t, g) => t + +g.dataset.n, 0), sueltos: document.querySelectorAll("#m-puntos .m-p").length, total: P.filter(p => p.x != null).length }));
      ok(c.g > 0 && c.suma + c.sueltos === c.total, "con toda España hay círculos con número y no se pierde ningún parador: " + JSON.stringify(c));
      const vb0 = await pg.$eval("#mapa-svg", e => e.viewBox.baseVal.width);
      const caja = await pg.$eval("#m-puntos .m-g circle.f", e => { e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
      await pg.mouse.click(caja[0], caja[1]); await pg.waitForTimeout(250);
      const vb1 = await pg.$eval("#mapa-svg", e => e.viewBox.baseVal.width); ok(vb1 < vb0 * .8, "tocar un círculo con número acerca el mapa a esos paradores: " + vb0.toFixed(0) + " → " + vb1.toFixed(0));
      const c2 = await pg.evaluate(() => ({ g: document.querySelectorAll("#m-puntos .m-g").length, suma: [...document.querySelectorAll("#m-puntos .m-g")].reduce((t, g) => t + +g.dataset.n, 0) }));
      ok(c2.suma < c.suma || c2.g < c.g || c2.suma === 0, "al acercar, los paradores se van separando: " + JSON.stringify([c, c2]));
      await pg.click("#z-todo"); await pg.waitForTimeout(150);
      ok(!(await pg.textContent(".leyenda")).includes("Mi próximo parador"), "sin próximo parador, la leyenda no lo nombra");
      await pg.evaluate(() => { S.prox = { id: "cuenca", f: "" }; }); await ir(pg, "#mapa"); await pg.evaluate(() => render()); await pg.waitForTimeout(200);
      ok((await pg.$$("#m-puntos .m-p.prox .px, #m-puntos .m-g.prox")).length === 1 && (await pg.textContent(".leyenda")).includes("Mi próximo parador"), "el próximo parador lleva un rombo dorado y sale en la leyenda");
      await pg.evaluate(() => { VB = [0, 0, MAPA.W / 6, MAPA.H / 6]; puntosMapa(); });
      ok(await pg.evaluate(() => [...document.querySelectorAll("#m-puntos .m-g")].every(g => +g.dataset.n >= 2)), "con el máximo acercamiento solo quedan círculos si hay paradores en el mismo sitio");
      await pg.context().close(); }
    { // 15f. Transición entre pantallas (y sin ella con «Reducir movimiento»)
      for (const reducir of [false, true]){
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", reducedMotion: reducir ? "reduce" : "no-preference" });
        await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }));
        await ctx.addInitScript(e => { if (!localStorage.getItem("paradores-v1")) localStorage.setItem("paradores-v1", JSON.stringify(e)); window.__vt = []; const o = document.startViewTransition && document.startViewTransition.bind(document);
          if (o) document.startViewTransition = f => { window.__vt.push(document.documentElement.dataset.dir); return o(f); }; }, ESTADO(2));
        const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:${PUERTO()}/#inicio`); await pg.waitForSelector("h1");
        await ir(pg, "#pasaporte"); await pg.waitForTimeout(500); await ir(pg, "#p/ferrol"); await pg.waitForTimeout(500); await ir(pg, "#pasaporte"); await pg.waitForTimeout(500);
        const vt = await pg.evaluate(() => ({ llamadas: window.__vt, h1: document.querySelector("main h1").textContent, dir: document.documentElement.dataset.dir || "", soporta: !!document.startViewTransition }));
        if (reducir) ok(vt.llamadas.length === 0 && /Mi pasaporte/.test(vt.h1), "con «Reducir movimiento» no hay transición y la navegación funciona: " + JSON.stringify(vt));
        else if (vt.soporta){ ok(vt.llamadas.join() === "adelante,atras" && /Mi pasaporte/.test(vt.h1) && vt.dir === "", "sin «Reducir movimiento»: transición hacia delante al entrar en la ficha y hacia atrás al volver; ninguna entre pestañas; no queda nada colgado: " + JSON.stringify(vt));
          await ir(pg, "#pasaporte"); await pg.evaluate(() => render()); ok((await pg.evaluate(() => window.__vt.length)) === 2, "repintar la misma pantalla no lleva transición"); }
        await ctx.close(); } }
    { // 15g. Tinta del sello y portada del pasaporte
      const pg = await pagina(browser, { estado: ESTADO(2) }); await ir(pg, "#p/ferrol"); await pg.waitForTimeout(300);
      const t = await pg.evaluate(() => { const s = document.querySelector("#caja-visita svg.sello"), cs = getComputedStyle(s); return { cls: s.classList.contains("tinta"), mask: cs.maskImage || cs.webkitMaskImage || "" }; });
      ok(t.cls && /tinta\.png/.test(t.mask), "el sello de la ficha lleva la textura de tinta: " + JSON.stringify(t));
      await ir(pg, "#pasaporte"); await pg.waitForTimeout(300);
      ok((await pg.$$(".sello-btn svg.tinta")).length === 0, "en las listas no hay textura (para que el desplazamiento vaya fluido)");
      const po = await pg.evaluate(() => ({ h1: document.querySelector(".portada h1").textContent, n: document.querySelector(".portada-c b").textContent, nom: document.querySelector(".portada-n").textContent, pags: document.querySelectorAll(".grupo .pag-n").length, sub: !!document.querySelector("#pas-sub") }));
      ok(po.h1 === "Mi pasaporte" && po.n === "2" && /Ana/.test(po.nom) && po.pags > 5 && po.sub, "portada del pasaporte con su título, el nombre y los sellos, y páginas numeradas: " + JSON.stringify(po));
      await pg.click('.sello-btn[data-id="cadiz"]'); await pg.waitForTimeout(100);
      await pg.context().close(); }
    { // 15h. Textos hostiles de la usuaria: nunca se convierten en código
      const X = '"><img src=x onerror="window.__xss=1"><svg onload="window.__xss=1"><b id="inyectado">x</b>&amp;<script>window.__xss=1</script>';
      const reg = () => ({ f: "2024-05", con: X, nota: X, rin: X, plato: X, t: Date.now() });
      const estado = { nombre: X, nombreAsk: true, quiero: {}, rec: {}, top: ["ferrol"], prox: null, v: Object.fromEntries(["ferrol", "gredos", "cadiz", "ronda", "granada", "cuenca"].map(id => [id, reg()])) };
      const pg = await pagina(browser, { estado });
      for (const h of ["#inicio", "#pasaporte", "#mapa", "#viajes", "#medallas", "#cifras", "#p/ferrol", "#jugar", "#juego/recuerdos", "#juego/antes", "#juego/donde"]){
        await ir(pg, h); await pg.waitForTimeout(350);
        const r = await pg.evaluate(() => ({ x: window.__xss === 1, iny: !!document.getElementById("inyectado"), imgs: document.querySelectorAll("img[src='x'], [onerror*='__xss'], [onload*='__xss']").length }));
        ok(!r.x && !r.iny && !r.imgs, `texto hostil en ${h}: no se ejecuta ni se inserta (${JSON.stringify(r)})`); }
      await pg.click("#abrir-ajustes"); await pg.waitForTimeout(250);
      ok((await pg.$eval("#aj-nombre", e => e.value)) === X && !(await pg.$("#dlg #inyectado")), "en Ajustes el nombre hostil queda como texto");
      await pg.keyboard.press("Escape"); await ir(pg, "#p/ferrol"); await pg.click("#editar"); await pg.waitForTimeout(250);
      const ed = await pg.evaluate(() => ({ iny: !!document.getElementById("inyectado"), x: window.__xss === 1, vals: [...document.querySelectorAll("#dlg input, #dlg textarea")].map(e => e.value).filter(v => v === '"><img src=x onerror="window.__xss=1"><svg onload="window.__xss=1"><b id="inyectado">x</b>&amp;<script>window.__xss=1</script>').length }));
      ok(!ed.iny && !ed.x && ed.vals >= 3, "al editar la ficha, los campos conservan el texto tal cual y no se inserta nada: " + JSON.stringify(ed));
      await pg.keyboard.press("Escape");
      const tj = await pg.evaluate(() => { const d = cifras(null), svg = tarjetaSVG(d), doc = new DOMParser().parseFromString(svg, "image/svg+xml");
        return { error: !!doc.querySelector("parsererror"), raros: doc.querySelectorAll("img, script, [onload], [onerror]").length, texto: doc.documentElement.textContent.includes("El pasaporte de ") }; });
      ok(!tj.error && tj.raros === 0 && tj.texto, "la tarjeta para compartir sigue siendo un SVG válido con el nombre hostil: " + JSON.stringify(tj));
      ok(!(await pg.evaluate(() => window.__xss === 1)) && pg.errores.length === 0, "nada se ha ejecutado ni ha dado errores: " + pg.errores.join(" | "));
      await pg.context().close(); }
    { // 15i. Service worker de verdad: se instala, la app se abre sin conexión y las fotos guardadas salen sin red
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "allow" });
      await ctx.route("https://upload.wikimedia.org/**", r => r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "image/png" }, body: PNG }));
      const pg = await ctx.newPage(); pg.errores = []; pg.on("pageerror", e => pg.errores.push(e.message));
      await pg.goto(`http://127.0.0.1:${PUERTO()}/#pasaporte`); await pg.waitForSelector("h1");
      await pg.evaluate(async () => { await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready; });
      await pg.reload(); await pg.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 8000 });
      const cs = await pg.evaluate(async () => { const k = await caches.keys(), c = await caches.open(k.find(x => /^paradores-\d/.test(x))); return { k, n: (await c.keys()).map(r => r.url.split("/").pop()) }; });
      ok(cs.n.includes("index.html") && cs.n.some(x => /^app\.[0-9a-f]{8}\.js$/.test(x)) && cs.n.some(x => /^datos\.[0-9a-f]{8}\.js$/.test(x)) && cs.n.some(x => /^app\.[0-9a-f]{8}\.css$/.test(x)), "al instalarse guarda la página y sus tres archivos con huella: " + cs.n.join(", "));
      await pg.evaluate(() => fetch("fotos/ferrol-1-480.webp").then(r => r.blob()));
      await ctx.setOffline(true);
      await pg.reload(); await pg.waitForSelector("h1", { timeout: 8000 });
      ok(/Mi pasaporte/.test(await pg.textContent("main h1")), "sin conexión la app se abre desde la copia guardada");
      ok((await pg.evaluate(() => fetch("fotos/ferrol-1-480.webp").then(r => r.ok).catch(() => false))), "una foto propia ya vista sale sin conexión");
      ok((await pg.evaluate(() => fetch("fotos/ferrol-2-960.webp").then(r => r.ok).catch(() => false))) === false, "una foto que no se ha visto no sale sin conexión (y no se inventa)");
      ok(pg.errores.length === 0, "sin errores de la página: " + pg.errores.join(" | "));
      await ctx.close(); }
  } catch(e){ mal++; console.log("  ✗ la prueba se ha parado: " + (e.stack || e)); }
  await browser.close(); srv.close(); fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`navegador: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
})();
