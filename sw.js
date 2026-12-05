// © 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados.
// Service worker de Mis Paradores: la app se guarda entera al instalarse y se abre al momento, también con mala cobertura.
// - Cada versión tiene su caché (CACHE): la página, los archivos con huella en el nombre y los iconos. Se baja todo junto o no se instala.
//   Si un archivo con huella no ha cambiado, se copia de la versión anterior y no se vuelve a bajar.
// - La página sale siempre de la caché de su versión (así sus archivos son siempre los que toca). Las versiones nuevas llegan
//   cuando la app busca actualizaciones: se instalan por detrás y la app recarga cuando están listas.
// - Fotos propias (fotos/*.webp): caché aparte que no se borra al actualizar. Solo se guardan las respuestas buenas (r.ok).
// - Fotos de Wikimedia Commons (solo si falla una propia): otra caché que tampoco se borra; solo respuestas CORS buenas.
const CACHE = "paradores-2.0";
const FOTOS_PROPIAS = "paradores-fotos-3";
const FOTOS = "paradores-fotos-2";
const ARCHIVOS = ["index.html","app.fa158aa1.css","datos.5879329f.js","app.a9ed5f40.js"];
const ICONOS = ["manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-152.png", "icon-167.png", "icon-maskable-512.png", "favicon-32.png", "logo-paradores.svg", "tinta.png"];
self.addEventListener("install", e => {
  // Lo imprescindible (la página y sus archivos): si uno no llega, la instalación falla y se reintenta más tarde
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(ARCHIVOS.map(async u => {
      const previo = u === "index.html" ? null : await caches.match(u);
      if (previo){ await c.put(u, previo); return; }
      const r = await fetch(new Request(u, { cache: "reload" }));
      if (!r || !r.ok) throw new Error("no llega " + u);
      await c.put(u, r);
    }));
    await Promise.all(ICONOS.map(u => c.add(new Request(u, { mode: "same-origin" })).catch(() => {})));
  })());
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("paradores-") && k !== CACHE && k !== FOTOS && k !== FOTOS_PROPIAS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const buscarEn = async (nombre, req, opc) => (await caches.open(nombre)).match(req, opc);
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url), propio = url.origin === location.origin;
  if (req.method !== "GET") return;
  // Comprobación de versión nueva: siempre a la red
  if (propio && url.searchParams.has("v")) return;
  // La página: la de esta versión, al momento. Si no estuviera (no debería), la red
  if (req.mode === "navigate"){
    e.respondWith(buscarEn(CACHE, "index.html").then(r => r || fetch(req, { cache: "no-store" })));
    return;
  }
  // Fotos propias: primero la copia guardada; si no, la red y se guarda si llega bien
  if (propio && /\/fotos\//.test(url.pathname)){
    e.respondWith(caches.open(FOTOS_PROPIAS).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok) c.put(req.url, r.clone()).catch(() => {});
      return r;
    }))).catch(() => Response.error()));
    return;
  }
  // Fotos de Wikimedia Commons: primero la copia guardada. Se piden con CORS (crossorigin) para ver si la respuesta es buena
  if (url.hostname === "upload.wikimedia.org"){
    e.respondWith(caches.open(FOTOS).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok && r.type === "cors") c.put(req.url, r.clone()).catch(() => {});
      return r;
    }))).catch(() => Response.error()));
    return;
  }
  // Lo demás (archivos con huella, iconos): primero la copia de esta versión y, si no está, la red
  e.respondWith(buscarEn(CACHE, req, { ignoreSearch: propio }).then(hit => hit || fetch(req).then(r => {
    if (r && r.ok && propio){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});
