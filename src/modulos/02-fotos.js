/* ---------- Fotos (propias, con Wikimedia Commons de respaldo) ---------- */
// Fotos propias: van dentro de la app (fotos/<nombre>-480.webp y -960.webp), así no dependen de Wikimedia ni de la cobertura.
// Si una foto propia no está o falla, se usa la de Wikimedia Commons (fotoUrl) y, si tampoco, un hueco que lo explica.
function fotoUrl(f, w){ const e = encodeURIComponent(f.f.replace(/ /g, "_")); return `https://upload.wikimedia.org/wikipedia/commons/thumb/${f.h}/${e}/${w}px-${e}`; }
const tamLocal = w => w <= 500 ? 480 : 960;
const fotoLocal = (f, w) => f.l ? `fotos/${f.l}-${tamLocal(w)}.webp` : null;
const fotoSrc = (f, w) => fotoLocal(f, w) || fotoUrl(f, w);
function fotoPagina(f){ return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.f.replace(/ /g, "_")); }
function credito(f){
  const aut = f.aut === "Paradores de Turismo" ? "Paradores de Turismo" : f.aut;
  return `${f.pie ? esc(f.pie) + ". " : ""}Foto: <a href="${fotoPagina(f)}" target="_blank" rel="noopener">${esc(aut)} · ${esc(f.lic)}</a>, en Wikimedia Commons`;
}
const fotosDel = p => p.fotos.filter(f => !f.pie);    // fotos del propio parador (no las de su pueblo)
function imgFoto(f, w, alt, cls = ""){
  const medidas = f.an ? ` width="${f.an}" height="${f.al}"` : "";
  const srcset = f.l ? ` srcset="${fotoLocal(f, 480)} 480w, ${fotoLocal(f, 960)} 960w" sizes="(min-width: 640px) 520px, 100vw"` : "";
  return `<img class="${cls}" src="${fotoSrc(f, w)}"${srcset}${medidas} data-wk="${fotoUrl(f, w)}" alt="${esc(alt)}" crossorigin="anonymous" loading="lazy" decoding="async" onerror="fotoFalla(this)">`;
}
// Si una foto no carga, se prueba una vez en 500 px; si tampoco, se pone un hueco que lo explica (nunca la imagen rota)
function fotoFalla(img){
  if (img.dataset.wk && !img.dataset.probado){ img.dataset.probado = "1"; img.removeAttribute("srcset"); img.src = img.dataset.wk; return; }   // la foto propia falla: se prueba la de Wikimedia
  if (img.src.indexOf("upload.wikimedia.org") >= 0 && img.src.indexOf("/500px-") < 0){ img.src = img.src.replace(/\/\d+px-/, "/500px-"); return; }
  img.onerror = null;
  const s = document.createElement("span");
  s.className = "foto-falta " + img.className; s.setAttribute("role", "img");
  s.setAttribute("aria-label", (img.alt ? img.alt + ". " : "") + "No se ha podido cargar");
  s.innerHTML = `${ico("foto")}<span>${navigator.onLine === false ? "Sin conexión. La foto se verá cuando vuelva internet." : "Esta foto no se ha podido cargar ahora."}</span>`;
  img.replaceWith(s);
  document.dispatchEvent(new CustomEvent("foto-falla", {detail: s}));
}
// ¿Está ya guardada esta foto para verla sin conexión? (la guarda el service worker la primera vez que se ve)
async function fotoGuardada(f, w){
  try { return !!(await caches.match(fotoSrc(f, w)) || await caches.match(fotoUrl(f, w)) || await caches.match(fotoUrl(f, 500))); } catch(e){ return false; }
}

