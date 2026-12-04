// © 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados.
// Service worker de Mis Paradores: permite usarla sin conexión.
// Al subir una versión nueva, cambia el nombre de la caché y se borra la anterior.
// Las fotos de los paradores (Wikimedia Commons) van en otra caché que no se borra al actualizar.
// Solo se guardan las respuestas buenas (r.ok): un error de Wikimedia (429, 404…) no se queda guardado.
const CACHE = "paradores-1.20";
const FOTOS = "paradores-fotos-2";
const PRECACHE = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-152.png", "icon-167.png", "icon-maskable-512.png", "favicon-32.png", "logo-paradores.svg"];
self.addEventListener("install", e => {
  // La página es imprescindible: si no llega, la instalación falla y se reintenta más tarde
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.add(new Request("index.html", { cache: "reload" }));
    await Promise.all(PRECACHE.map(u => c.add(new Request(u, { mode: "same-origin" })).catch(() => {})));
  }));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("paradores-") && k !== CACHE && k !== FOTOS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  // Comprobación de versión nueva: siempre a la red
  if (url.origin === location.origin && url.searchParams.has("v")) return;
  // La página: primero la red (lo último) y, sin conexión, la copia guardada (solo se guarda si llega bien)
  if (req.mode === "navigate") {
    e.respondWith(fetch(req, { cache: "no-store" }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put("index.html", cp)); } return r; })
      .catch(() => caches.match("index.html").then(r => r || caches.match("./"))));
    return;
  }
  // Fotos de Wikimedia Commons: primero la copia guardada. Se piden con CORS (crossorigin) para ver si la respuesta es buena
  if (url.hostname === "upload.wikimedia.org") {
    e.respondWith(caches.open(FOTOS).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok && r.type === "cors") c.put(req.url, r.clone()).catch(() => {});
      return r;
    }))).catch(() => Response.error()));
    return;
  }
  // Lo demás (iconos): primero la copia guardada y, si no está, la red
  e.respondWith(caches.match(req, { ignoreSearch: url.origin === location.origin }).then(hit => hit || fetch(req).then(r => {
    if (r && r.ok && url.origin === location.origin) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});
