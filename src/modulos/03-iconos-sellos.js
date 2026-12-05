/* ---------- Iconos ---------- */
const IC = {
  ajustes: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>',
  mapa: '<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  libro: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><circle cx="12" cy="8.5" r="2"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  atras: '<path d="m14 5-7 7 7 7"/>',
  foto: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/>',
  pregunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17.2" r=".6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  corazon: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  cartas: '<rect x="3" y="6" width="11" height="14" rx="2"/><path d="M10 6V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  casa: '<path d="M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6"/>',
  der: '<path d="m10 5 7 7-7 7"/>',
  viajes: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/>',
  ruta: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  medalla: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7 5.5-3 5.5 3-2-7"/>',
  cifras: '<path d="M5 20V11M12 20V5M19 20v-7"/>',
  calendario: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
  compartir: '<path d="M12 15V4M8 8l4-4 4 4M6 12v7h12v-7"/>',
  castillo: '<path d="M4 20V9h3V6h2v3h2V6h2v3h2V6h2v3h3v11zM10 20v-4a2 2 0 0 1 4 0v4"/>',
  letras: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7.5 17 4.5-10 4.5 10M9.2 13.5h5.6"/>'
};
const ico = (n, extra = "") => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${IC[n]}</svg>`;

/* ---------- Sellos ---------- */
const TIPO_IC = {
  castillo: '<path d="M44 82V58h32v24M44 58v-7h6v7M57 58v-7h6v7M70 58v-7h6v7M55 82v-8a5 5 0 0 1 10 0v8"/>',
  palacio: '<path d="M38 60 60 46l22 14zM40 82h40M46 63v16M55 63v16M65 63v16M74 63v16"/>',
  convento: '<path d="M45 82V60l15-13 15 13v22M60 33v9M55.5 37h9M54 82v-9a6 6 0 0 1 12 0v9"/>',
  monasterio: '<path d="M40 82V64l10-8 10 8M60 82V58l10-9 10 9v24M40 82h40M70 37v8M66.5 40.5h7M65 82v-7a5 5 0 0 1 10 0v7"/>',
  hospital: '<path d="M60 80 43 61a19 19 0 0 1 34 0zM60 80l-9-24M60 80V52M60 80l9-24M60 80l-15-15M60 80l15-15"/>',
  casona: '<path d="M43 82V61l17-13 17 13v21zM55 82v-10h10v10M48 66h6v6h-6zM66 66h6v6h-6z"/>',
  pazo: '<path d="M40 82V62h40v20M38 62l22-12 22 12M54 82v-9a6 6 0 0 1 12 0v9M45 67h5v6h-5zM70 67h5v6h-5zM76 50v-6"/>',
  molino: '<circle cx="60" cy="64" r="14"/><circle cx="60" cy="64" r="3"/><path d="M60 50v28M46 64h28M50 54l20 20M70 54 50 74M44 82h32"/>',
  edificio: '<path d="M42 82V54h36v28M42 54l18-8 18 8M48 82v-8a4 4 0 0 1 8 0v8M64 82v-8a4 4 0 0 1 8 0v8M50 60h4v5h-4zM66 60h4v5h-4z"/>',
  moderno: '<path d="M44 82V52h32v30M40 82h40M50 58h6v5h-6zM64 58h6v5h-6zM50 68h6v5h-6zM64 68h6v5h-6zM57 82v-6h6v6"/>'
};
let selloN = 0;
function sello(p, opts = {}){
  const v = S.v[p.id], hecho = opts.forzar ?? !!v;
  const id = "sa" + (++selloN);
  const nombre = p.nom.toUpperCase();
  const fs = nombre.length > 22 ? 7.4 : nombre.length > 16 ? 8.6 : 10;
  const rot = hecho ? ((hash(p.id) % 17) - 8) : 0;
  const abajo = hecho ? (v && v.f ? fechaTexto(v.f).toUpperCase() : "✓ VISITADO") : (p.abierto ? "" : "PRÓXIMAMENTE");
  const color = hecho ? "var(--tinta-sello)" : "var(--suave)";
  const ft = hecho && opts.foto !== false ? fotosDel(p)[0] : null;   // con sello, el círculo se rellena con la foto del parador
  const insignia = hecho && opts.insignia !== false
    ? `<g aria-hidden="true"><circle cx="98" cy="98" r="15" fill="var(--tinta-sello)" stroke="var(--tarjeta)" stroke-width="3"/><path d="m90.5 98.5 5 5 9.5-10.5" fill="none" stroke="var(--tarjeta)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>` : "";
  // Fecha de abajo: con foto va en el arco de radio 51 (largo π·51). La insignia ✓ ocupa ese arco desde unos 117°
  // (0° = izquierda, 180° = derecha), así que la fecha tiene que acabar antes, contando el giro del sello
  let fsB = ft ? 6.6 : 7.2, offB = 50;
  if (abajo && ft && insignia){
    const arco = Math.PI * 51, lim = (112 - Math.max(0, -rot)) / 180 * arco, n = abajo.length;
    let L = n * (fsB * .72 + .8);
    if (L > lim - 6){ fsB = +(((lim - 6) / n - .8) / .72).toFixed(2); L = lim - 6; }
    offB = +(Math.min(arco / 2, lim - L / 2) / arco * 100).toFixed(1);
  }
  const svg = `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(hecho ? "Sello de " + titulo(p) + (v && v.f ? ", " + fechaTexto(v.f) : "") : titulo(p) + ", sin sello")}" class="sello${hecho ? " puesto" : ""}${hecho && opts.tinta ? " tinta" : ""}"${hecho && opts.tinta ? ` style="--tx:${hash(p.id + "x") % 100}%;--ty:${hash(p.id + "y") % 100}%"` : ""}>
    <g transform="rotate(${rot} 60 60)" fill="none" stroke="${color}" ${hecho ? "" : 'opacity=".5"'}>
      ${hecho ? `<circle cx="60" cy="60" r="55" fill="${color}" fill-opacity=".08" stroke="none"/>` : ""}
      <circle cx="60" cy="60" r="55" stroke-width="${hecho ? 4.2 : 1.6}" ${hecho ? "" : 'stroke-dasharray="5 4"'}/>
      <circle cx="60" cy="60" r="45" stroke-width="${hecho ? 1.6 : 1}"/>
      <path id="${id}t" d="${ft ? "M14 60a46 46 0 0 1 92 0" : "M18 60a42 42 0 0 1 84 0"}" stroke="none"/>
      <path id="${id}b" d="${ft ? "M9 60a51 51 0 0 0 102 0" : "M22 62a38 38 0 0 0 76 0"}" stroke="none"/>
      <text font-family="Georgia,serif" font-weight="700" font-size="${ft ? +(fs * .88).toFixed(1) : fs}" letter-spacing=".6" fill="${color}" stroke="none"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(nombre)}</textPath></text>
      ${abajo ? `<text class="s-fecha" font-family="Georgia,serif" font-size="${fsB}" font-weight="700" letter-spacing=".8" fill="${color}" stroke="none"><textPath href="#${id}b" startOffset="${offB}%" text-anchor="middle">${esc(abajo)}</textPath></text>` : ""}
      <g class="ic-tipo" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${abajo ? -2 : 2})">${TIPO_IC[p.tipo] || TIPO_IC.moderno}</g>
      <path d="M13 60h5M102 60h5" stroke-width="2"/>
    </g>${insignia}</svg>`;
  if (!ft) return svg;
  // La foto va debajo del anillo, del nombre y de la insignia ✓; si no carga, se ve el dibujo de siempre
  const W = opts.w || 330;
  return `<span class="sello-w"><img class="foto-sello" alt="" src="${fotoSrc(ft, W)}" data-wk="${fotoUrl(ft, W)}" crossorigin="anonymous" decoding="async" onload="this.parentNode.classList.add('con-img')" onerror="selloFalla(this)">${svg}</span>`;
}
// Si la foto propia del sello falla, se prueba la de Wikimedia (330 px y luego 500 px); si tampoco, se ve el dibujo del edificio
function selloFalla(img){
  if (img.dataset.wk && !img.dataset.probado){ img.dataset.probado = "1"; img.src = img.dataset.wk; return; }
  if (img.src.indexOf("upload.wikimedia.org") >= 0 && img.src.indexOf("/500px-") < 0){ img.src = img.src.replace(/\/\d+px-/, "/500px-"); return; }
  img.parentNode.classList.add("sin-img");
}
// En el pasaporte, «marcando» = un toque pone o quita el sello (sin abrir la ficha)
function selloBoton(p, desde, marcando){
  const v = S.v[p.id], marca = marcando && p.abierto;
  const sd = v && v.f ? fechaTexto(v.f) : (marca && v ? "✓ He estado" : "");
  const at = marca ? `data-marca="${p.id}" aria-pressed="${!!v}"` : `data-ir="#p/${p.id}" data-desde="${desde}"`;
  return `<button type="button" class="sello-btn${v ? " hecho" : ""}${marca ? " marcable" : ""}" data-id="${p.id}" ${at}>${sello(p)}<span class="sn">${esc(p.nom)}</span>${sd ? `<span class="sd">${esc(sd)}</span>` : ""}</button>`;
}

