const VERSION = "2.0";
const NOVEDADES = [["2.0",["📷 Las fotos de los paradores ya están dentro de la app: se ven más rápido, y funcionan aunque la web de donde venían falle o cambie. En Ajustes puedes bajarlas todas para verlas sin conexión (unos 25 MB).","🛟 Tus sellos están más protegidos: la app pide al iPhone que no borre sus datos y, al guardar la copia, se abre directamente el menú de compartir (Archivos, iCloud…). Si en algún momento cambia la forma de guardar, tus sellos se adaptan solos.","🗺️ En el mapa, los paradores que están muy juntos se agrupan en un círculo con su número: tócalo y se acerca. Tu próximo parador sale como un rombo dorado.","📖 El pasaporte tiene portada y las comunidades se dividen en páginas. Los sellos grandes tienen un entintado irregular, como de sello de verdad.","✨ Al abrir un parador o volver atrás hay una transición suave (no si tienes «Reducir movimiento»). La app abre más rápido y se actualiza sola en segundo plano."]],["1.21",["🖼️ El sello se rellena enseguida con la foto del parador (usa la misma foto que ya ves en la ficha). Mientras la foto carga, el sello muestra el dibujo del edificio en vez de quedarse vacío.","↩ En «Mi sello» hay un botón «Quitar el sello» por si lo pusiste sin querer. Y al quitarlo, el aviso trae «Deshacer» para volver a ponerlo."]],["1.20",["🖼️ Arreglado: al poner un sello, la foto del parador se salía del sello en la animación. Ahora queda dentro del círculo."]],["1.19",["⭐ En cada parador, «Mi sello» está ahora arriba, nada más abrirlo. Al pulsar «He estado aquí» el sello se pone al momento, sin ventanas; si fue sin querer, toca «Deshacer» en el aviso. La fecha, con quién fuiste y tus recuerdos se apuntan después, si quieres, con «Apuntar cuándo y con quién»."]],["1.18",["🔤 Sopa de letras más entretenida: nombres más cortos, repartidos en horizontal, en vertical y siempre alguno en diagonal.","✅ La marca ✓ de los sellos ya no tapa la fecha.","🗺️ Los botones del mapa («Acercar», «Alejar», «Toda España») van ahora debajo, con su nombre, y ya no tapan ningún parador. En modo oscuro, los nombres de mares y países se leen mejor.","📷 Si una foto no puede cargar (por ejemplo, sin internet), sale un aviso en su lugar. Los juegos de fotos cambian esa pregunta por otra y, sin conexión, usan las fotos que ya están guardadas en el iPhone.","✨ Pequeños retoques: la bienvenida, el texto del inicio, los botones «Viajes», «Medallas» y «Cifras» y las barras de «Paradores por año»."]],["1.17",["✍️ En Ajustes, «Acerca de», la app ya nombra también a Adela Moreno Vega como autora."]],["1.16",["👋 Al abrir la app por primera vez, te pregunta cómo te llamas para saludarte y poner tu nombre en la tarjeta del pasaporte. Si no quieres, pulsa «Ahora no»; puedes cambiarlo cuando quieras en Ajustes."]],["1.15",["🗺️ Mapa nuevo, más bonito: papel antiguo con olas en el mar, rosa de los vientos y los países de alrededor (Portugal, Francia, Andorra, Marruecos y Argelia). Al acercar el mapa, cada parador lleva el dibujo de su edificio (castillo, convento, palacio…), el mismo de su sello; con sello va en granate y con una marca verde ✓."]],["1.14",["🔤 Nuevo juego: «Sopa de letras». Busca seis nombres de paradores entre las letras: toca la primera y la última letra de cada palabra. Hay una pista si te atascas, y no hay reloj."]],["1.13",["🏅 Nuevo: «Mis medallas». Cada vez que completas una colección (los castillos, Galicia, las islas…) o llegas a una meta (10, 25, 50 paradores) ganas una medalla.","📊 Nuevo: «Mis cifras», con tus comunidades y provincias, el parador más antiguo y el más al norte y al sur, y tu año con más viajes. Puedes crear una tarjeta para enseñarla por WhatsApp.","🏆 En cada parador con sello, apunta tu rincón favorito y lo mejor que comiste, y ponlo en tu top 5. Tus cinco favoritos salen en «Mis viajes».","📅 En los paradores que aún no conoces, «Es mi próximo parador»: sale en el inicio con los días que faltan y un enlace para reservar en la web de Paradores.","🎮 Dos juegos nuevos: «Un detalle» (adivina el parador por un trozo de la foto) y «¿Qué era antes?» (castillo, convento, palacio…)."]],["1.12",["🖼️ Arreglado: en «Mi sello» de la ficha, la foto salía estirada; ahora sale redonda."]],["1.11",["🖼️ Al poner el sello a un parador, el círculo del sello se llena con la foto de ese parador (en el pasaporte, el inicio, el mapa y «Mis viajes»). Si la foto no carga, se ve el dibujo de siempre."]],["1.10",["🇵🇹 Portugal ya no sale como si fuera una comunidad: va al final de las listas, como «Portugal (otro país)»."]],["1.9",["🔤 Las comunidades del mapa y del pasaporte salen ahora por orden alfabético (Andalucía, Aragón, Asturias, Baleares…), con el nombre corto: Madrid, Murcia, Valencia.","🔤 Dentro de cada comunidad, los paradores también salen por orden alfabético de nombre, y no por provincias."]],["1.8",["↩️ Nuevo botón «Deshacer» al poner o quitar un sello: si te equivocas de toque, lo dejas como estaba, con su fecha y recuerdos.","💾 Copia de seguridad más fácil: el botón ahora es «Guardar mis recuerdos», sale directamente desde el inicio, y te explica paso a paso cómo guardarla en Archivos (iCloud Drive). Hasta que no se guarda de verdad, no cuenta como hecha."]],["1.7",["🗺️ En la ficha de cada parador, nuevo botón «Ver en Google Maps», junto a «Cómo llegar» (Mapas de Apple)."]],["1.6",["📖 «Su historia» ya está también en los paradores de Aragón (Bielsa, Alcañiz, Teruel y Sos del Rey Católico), Carmona, Casa da Ínsua y Lerma: 29 en total. Irán entrando más."]],["1.5",["📖 Nuevo apartado «Su historia» en la ficha de 22 paradores (por ahora): quién lo fundó, qué fue antes y qué se conserva, con el enlace a la web oficial de Paradores de donde sale. Irán entrando más.","🗓️ Corregido el año en que Santiago de Compostela (1954) y León (1986) pasaron a ser parador."]],["1.4",["⭐ «Marcar los que conozco»: en el pasaporte, un toque pone o quita el sello, sin abrir cada ficha. Lo que ya habías apuntado no se borra sin preguntarte.","🧭 Barra de abajo con Inicio, Pasaporte, Mapa y Jugar, siempre a mano.","📖 Pasaporte más claro: salto directo a cada comunidad, nombre de la comunidad fijo al deslizar, sellos con ✓ y filtros más grandes.","🗺️ Mapa con puntos más grandes, nombres al acercar y «Ver una zona» para ir a cada comunidad.","🖼️ Fichas con fotos más grandes: toca para verlas a pantalla completa y pasa de una a otra con «Anterior» y «Siguiente».","🧳 Nueva pantalla «Mis viajes», con tus paradores por fecha y recuerdos, que se puede imprimir o guardar en PDF.","🎉 El sello se estampa con una pequeña animación y un mensaje de ánimo; el inicio se ve más compacto."]],["1.3",["🏷️ Nuevo icono de la app con el emblema y el logotipo de Paradores."]],["1.2",["📷 Más fotos de Molina de Aragón y de Costa da Morte (Muxía)."]],["1.1",["🏷️ El logotipo de Paradores en la portada y en Ajustes.","💾 Tus sellos y fotos están más protegidos: la app pide al iPhone que no los borre y te recuerda hacer una copia de seguridad.","♻️ Recuperar una copia ya no puede estropear lo que tienes: se revisa antes y, si algo falla, no se cambia nada.","📷 Mejoras con las fotos: las que no se pueden guardar ya no estropean la galería, y las de los paradores no se quedan en blanco por un fallo de internet.","✉️ Contacto por correo en Ajustes, letra más grande en los créditos y bordes más claros en botones y campos."]],["1.0",["🎉 Primera versión: el pasaporte con un sello por parador, el mapa de España con todos los paradores y cuatro juegos.","📷 Fotos de cada parador (casi todas de Paradores de Turismo) y tus propias fotos en cada ficha.","💾 Copia de seguridad de tus sellos, recuerdos y fotos en Ajustes."]]];
/* ===== Kit común de las apps de indalo-apps (copiado de la Tabla periódica) =====
   Ayuda para instalar según el móvil, aviso para instalar y búsqueda de versión.
   Uso: IK.init({nombre, clave, version, onBuscar, esInicio})                        */
const IK = (function(){
  const UA = navigator.userAgent;
  const IS_IPAD = /iPad/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_IOS = /iPhone|iPad|iPod/.test(UA) || IS_IPAD;
  const IS_ANDROID = /Android/.test(UA);
  const IN_APP = /FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)|GSA\//.test(UA);
  const IOS_OTHER = IS_IOS && /CriOS|FxiOS|EdgiOS/.test(UA);
  const EN_WEB = /\.github\.io$/.test(location.hostname) || location.hostname === "localhost";
  let cfg = {nombre: document.title, clave: "app", version: "dev"};
  let deferred = null;
  const st = {
    get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  // Versión de iOS: Safari 26 deja fija la del sistema en 18_x, así que se usa «Version/NN» cuando está
  function iosVersion(){
    const sv = UA.match(/Version\/(\d+)(?:\.(\d+))?.*Safari/);
    if (sv && !IOS_OTHER) return [+sv[1], +(sv[2] || 0)];
    const os = UA.match(/OS (\d+)_(\d+)/); return os ? [+os[1], +os[2]] : [0, 0];
  }
  function instalada(){ try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch(e){ return false; } }
  const SHARE = '<svg class="ik-ic" viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  const DOTS = '<svg class="ik-ic" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
  const MENU3 = '<svg class="ik-ic" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h10"/></svg>';
  const HDOTS = '<svg class="ik-ic" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>';
  const PLUS = '<svg class="ik-ic" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';

  function pasos(){
    const n = cfg.nombre;
    if (IN_APP) return tr(`<p>Has abierto el enlace dentro de otra app. Para instalarla, ábrela primero en el navegador:</p>
      <ol class="ik-steps"><li>Toca el menú ${DOTS} o el botón ${SHARE} de esta pantalla.</li>
      <li>Elige <b>«Abrir en ${IS_IOS ? "Safari" : "Chrome"}»</b> (o «Abrir en el navegador»).</li>
      <li>Allí, vuelve a <b>Ajustes → Cómo añadirla a la pantalla de inicio</b>.</li></ol>`,
      `<p>You opened the link inside another app. To install it, first open it in the browser:</p>
      <ol class="ik-steps"><li>Tap the ${DOTS} menu or the ${SHARE} button on this screen.</li>
      <li>Choose <b>“Open in ${IS_IOS ? "Safari" : "Chrome"}”</b> (or “Open in browser”).</li>
      <li>There, go back to <b>Settings → How to add it to the Home Screen</b>.</li></ol>`);
    if (IS_IOS){
      const [maj, min] = iosVersion(), dev = IS_IPAD ? "iPad" : "iPhone";
      const ver = maj ? tr(`<p class="ik-nota">Tu ${dev} tiene <b>iOS ${maj}${min ? "." + min : ""}</b>. Estos son los pasos para esa versión.</p>`,
        `<p class="ik-nota">Your ${dev} has <b>iOS ${maj}${min ? "." + min : ""}</b>. These are the steps for that version.</p>`) : "";
      const fin = tr(`<li>Si aparece <b>«Abrir como app web»</b>, déjalo activado y pulsa <span class="ik-kbd">Añadir</span> (arriba a la derecha).</li>
        <li>Listo: el icono <b>${n}</b> aparecerá en tu pantalla de inicio. Ábrela siempre desde ahí.</li>`,
        `<li>If you see <b>“Open as Web App”</b>, leave it on and tap <span class="ik-kbd">Add</span> (top right).</li>
        <li>Done: the <b>${n}</b> icon will appear on your Home Screen. Always open it from there.</li>`);
      const ADD = tr("«Añadir a pantalla de inicio»", "“Add to Home Screen”");
      if (maj && (maj < 16 || (maj === 16 && min < 4)) && IOS_OTHER)
        return ver + tr(`<p>En esta versión de iOS solo se puede instalar desde <b>Safari</b>:</p>`, `<p>On this iOS version it can only be installed from <b>Safari</b>:</p>`) +
          `<ol class="ik-steps"><li>${tr("Copia el enlace y ábrelo en <b>Safari</b>.", "Copy the link and open it in <b>Safari</b>.")} <button class="ik-btn ik-ghost" data-ik="copiar">${tr("Copiar enlace", "Copy link")}</button></li>
          <li>${tr(`Toca el botón <b>Compartir</b> ${SHARE} de la barra de abajo.`, `Tap the <b>Share</b> button ${SHARE} in the bottom bar.`)}</li>
          <li>${tr("Elige", "Choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      if (IOS_OTHER)
        return ver + `<p>${tr("Desde este navegador (o desde Safari):", "From this browser (or from Safari):")}</p>
          <ol class="ik-steps"><li>${tr(`Toca el botón <b>Compartir</b> ${SHARE}, en la barra de direcciones (arriba a la derecha) o en el menú del navegador.`, `Tap the <b>Share</b> button ${SHARE}, in the address bar (top right) or in the browser menu.`)}</li>
          <li>${tr("Elige", "Choose")} <b>${ADD}</b> ${PLUS}. ${tr("Si no está, toca <b>«Más»</b> o baja en la lista.", "If it isn't there, tap <b>“More”</b> or scroll down the list.")}</li>${fin}</ol>`;
      if (maj >= 27 && !IS_IPAD)
        return ver + `<ol class="ik-steps">
          <li>${tr(`Toca el botón ${MENU3} de tres rayas que está a la izquierda, dentro de la barra de la dirección (abajo).`, `Tap the three-line button ${MENU3} on the left, inside the address bar (at the bottom).`)}</li>
          <li>${tr(`Toca <b>«Compartir»</b> ${SHARE}.`, `Tap <b>“Share”</b> ${SHARE}.`)}</li>
          <li>${tr("Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige", "Tap <b>“View More”</b> if needed, scroll down and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      if (maj >= 26)
        return ver + `<ol class="ik-steps">
          <li>${tr(`Toca el botón ${HDOTS} que está a la derecha de la barra de la dirección${IS_IPAD ? " (arriba)" : " (abajo)"}.`, `Tap the ${HDOTS} button to the right of the address bar${IS_IPAD ? " (at the top)" : " (at the bottom)"}.`)}</li>
          <li>${tr(`Toca <b>«Compartir»</b> ${SHARE}.`, `Tap <b>“Share”</b> ${SHARE}.`)}</li>
          <li>${tr("Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige", "Tap <b>“View More”</b> if needed, scroll down and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      return ver + `<ol class="ik-steps">
        <li>${tr(`Toca el botón <b>Compartir</b> ${SHARE}${IS_IPAD ? ", arriba a la derecha." : ", en el centro de la barra de abajo. Si no ves la barra, desliza un poco la página hacia arriba."}`, `Tap the <b>Share</b> button ${SHARE}${IS_IPAD ? ", at the top right." : ", in the middle of the bottom bar. If you can't see the bar, scroll the page up a little."}`)}</li>
        <li>${tr("Baja en la lista y elige", "Scroll down the list and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
    }
    if (IS_ANDROID) return tr(`<p>En el móvil o la tablet Android, con Chrome:</p>
      <ol class="ik-steps"><li>Toca el menú ${DOTS} (arriba a la derecha).</li>
      <li>Elige <b>«Añadir a pantalla de inicio»</b> o <b>«Instalar aplicación»</b>.</li>
      <li>Pulsa <span class="ik-kbd">Instalar</span>. El icono aparecerá en tu pantalla de inicio.</li></ol>`,
      `<p>On an Android phone or tablet, with Chrome:</p>
      <ol class="ik-steps"><li>Tap the ${DOTS} menu (top right).</li>
      <li>Choose <b>“Add to Home screen”</b> or <b>“Install app”</b>.</li>
      <li>Tap <span class="ik-kbd">Install</span>. The icon will appear on your Home screen.</li></ol>`);
    return tr(`<p>Está pensada para el móvil o la tablet: abre este mismo enlace allí y sigue los pasos que salen.</p>
      <ol class="ik-steps"><li>En el ordenador también se puede instalar con Chrome o Edge: busca el icono de instalar ${PLUS} a la derecha de la barra de direcciones.</li></ol>`,
      `<p>It is designed for phones and tablets: open this same link there and follow the steps shown.</p>
      <ol class="ik-steps"><li>On a computer you can also install it with Chrome or Edge: look for the install icon ${PLUS} at the right of the address bar.</li></ol>`);
  }

  function cerrar(){ const s = document.getElementById("ik-sheet"); if (s) s.remove(); }
  function abrir(html, etiqueta){
    cerrar();
    const s = document.createElement("div");
    s.id = "ik-sheet"; s.className = "ik-bg";
    s.innerHTML = `<div class="ik-sheet" role="dialog" aria-modal="true" aria-label="${etiqueta}"><button class="ik-x" data-ik="cerrar" aria-label="${tr("Cerrar","Close")}">✕</button>${html}</div>`;
    s.addEventListener("click", ev => {
      if (ev.target === s || ev.target.closest('[data-ik="cerrar"]')) { cerrar(); return; }
      const b = ev.target.closest("[data-ik]"); if (!b) return;
      if (b.dataset.ik === "ya") instalarYa();
      if (b.dataset.ik === "copiar"){
        const u = location.origin + location.pathname;
        (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { b.textContent = tr("✓ Enlace copiado", "✓ Link copied"); }).catch(() => { b.textContent = u; });
      }
    });
    document.body.appendChild(s);
    const x = s.querySelector(".ik-x"); if (x) x.focus();
  }
  async function instalarYa(){
    if (!deferred) return;
    deferred.prompt(); try { await deferred.userChoice; } catch(e){}
    deferred = null; cerrar();
  }
  function abrirInstalar(){
    if (instalada()){ abrir(tr(`<h2>Ya está instalada</h2><p>✓ Ya la estás usando como app instalada. Ábrela siempre desde su icono.</p><div class="ik-nav"><button class="ik-btn" data-ik="cerrar">Entendido</button></div>`,
      `<h2>Already installed</h2><p>✓ You are already using it as an installed app. Always open it from its icon.</p><div class="ik-nav"><button class="ik-btn" data-ik="cerrar">Got it</button></div>`), tr("Instalar", "Install")); return; }
    if (deferred && !IS_IOS && !IN_APP){ instalarYa(); return; }
    abrir(`<div class="ik-head"><img src="icon-192.png" alt=""><div><h2>${tr("Instalar la app", "Install the app")}</h2><span class="ik-muted">${tr("Gratis, sin tienda y sin registrarse", "Free, no app store, no sign-up")}</span></div></div>
      ${pasos()}
      <p class="ik-muted">${tr("Una vez instalada se abre a pantalla completa, funciona sin conexión y se actualiza sola.", "Once installed it opens full screen, works offline and updates itself.")}</p>
      <div class="ik-nav">${deferred ? `<button class="ik-btn" data-ik="ya">${tr("Instalar ahora", "Install now")}</button>` : `<button class="ik-btn" data-ik="cerrar">${tr("Entendido", "Got it")}</button>`}</div>`, tr("Instalar en el móvil", "Install on your phone"));
  }

  // El aviso amarillo va fijo abajo: la página deja su alto libre al final para que no tape nada (v2.15)
  let roAviso = null;
  function sitioAviso(b){
    const poner = () => document.documentElement.style.setProperty("--ik-alto", b && b.isConnected ? (b.offsetHeight + 24) + "px" : "0px");
    if (roAviso) { roAviso.disconnect(); roAviso = null; }
    if (b && window.ResizeObserver) { roAviso = new ResizeObserver(poner); roAviso.observe(b); }
    poner();
  }
  // Aviso amarillo «Instálala en tu móvil» (solo en móvil o tablet, si no está instalada y no se ha cerrado)
  function pintarAviso(){
    const viejo = document.getElementById("ik-banner");
    const toca = !instalada() && !st.get(cfg.clave + "-install-hide", 0) && (IS_IOS || IS_ANDROID || deferred)
      && (!cfg.esInicio || cfg.esInicio());
    if (!toca){ if (viejo) viejo.remove(); sitioAviso(null); return; }
    if (viejo) return;
    const b = document.createElement("div");
    b.id = "ik-banner"; b.className = "ik-banner"; b.setAttribute("role", "region"); b.setAttribute("aria-label", tr("Instalar la app", "Install the app"));
    b.innerHTML = `<img src="icon-192.png" alt=""><div><b>📲 ${tr("Instálala en tu", "Install it on your")} ${IS_IPAD ? "iPad" : tr("móvil", "phone")}</b>${tr("Tenla en la pantalla de inicio, como una app.", "Keep it on your Home Screen, like an app.")}</div>
      <button class="ik-btn" data-b="ver">${deferred && !IS_IOS ? tr("Instalar", "Install") : tr("Ver cómo", "Show me how")}</button><button class="ik-bx" data-b="x" aria-label="${tr("No mostrar más", "Don't show again")}">×</button>`;
    b.addEventListener("click", ev => {
      const t = ev.target.closest("[data-b]"); if (!t) return;
      if (t.dataset.b === "ver") abrirInstalar();
      else { st.set(cfg.clave + "-install-hide", 1); b.remove(); sitioAviso(null); }
    });
    // 3.16 (Mosaicos): si la página tiene un hueco para el aviso (#ik-sitio), va ahí, dentro de la página, y no tapa nada
    const hueco = document.getElementById("ik-sitio");
    if (hueco && hueco.offsetParent !== null){ b.classList.add("ik-en-linea"); hueco.appendChild(b); sitioAviso(null); return; }
    document.body.appendChild(b); sitioAviso(b);
  }

  // Comprueba la versión publicada leyendo el <meta name="app-version"> de la página
  const verCmp = (a, b) => { const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (let i = 0; i < 3; i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
  async function versionPublicada(){
    if (!EN_WEB) return null;
    try {
      const txt = await (await fetch(location.pathname + "?v=" + Date.now(), {cache: "no-store"})).text();
      const m = txt.match(/name="app-version" content="([^"]+)"/);
      return m ? m[1] : null;
    } catch(e){ return null; }
  }
  // Botón «Buscar actualizaciones»: escribe el resultado en el elemento msg
  async function buscar(boton, msg){
    if (boton) boton.disabled = true;
    if (msg) msg.textContent = tr("Comprobando…", "Checking…");
    const v = await versionPublicada();
    if (boton) boton.disabled = false;
    if (!msg) return v;
    if (!EN_WEB) msg.textContent = tr("Solo se puede comprobar en la app publicada.", "This can only be checked in the published app.");
    else if (v == null) msg.textContent = tr("No se ha podido comprobar. ¿Tienes conexión a internet?", "Couldn't check. Are you connected to the internet?");
    else if (verCmp(v, cfg.version) > 0){ msg.textContent = tr(`Hay una versión nueva (${v}). Se instalará en cuanto cierres esta ventana.`, `There is a new version (${v}). It will be installed as soon as you close this window.`); if (cfg.onNueva) cfg.onNueva(v); }
    else msg.textContent = tr(`✓ Tienes la última versión (${cfg.version}).`, `✓ You have the latest version (${cfg.version}).`);
    return v;
  }

  // ---- Actualización automática (3.10, común a las cuatro páginas) ----
  // Busca la versión publicada al abrir, al volver a la app y cada 90 s. Fuera de un dibujo (portada, listas) recarga sola;
  // dentro de un dibujo saca un aviso con «Actualizar» y «Más tarde»: con «Más tarde», se actualiza al salir del dibujo
  // o al dejar la app en segundo plano. Nunca con una ventana abierta ni con el dedo sobre la pantalla.
  function autoActualizar(o){
    let pulsando = false, nueva = null, forzar = false, aplazada = false;
    addEventListener("pointerdown", () => pulsando = true, true); addEventListener("pointerup", () => pulsando = false, true); addEventListener("pointercancel", () => pulsando = false, true);
    const seguro = () => !document.querySelector(".dlg:not([hidden])") && !document.getElementById("ik-sheet") && !pulsando && !(document.activeElement && document.activeElement.type === "color");
    const quitarAviso = () => { const a = document.getElementById("ik-nueva"); if (a) a.remove(); };
    // Con service worker, la página sale de la caché de su versión: antes de recargar hay que esperar (máx. 10 s)
    // a que la versión nueva esté instalada y activa; si no, la recarga volvería a enseñar la vieja.
    async function swListo(){
      try {
        if (!("serviceWorker" in navigator)) return;
        const reg = await navigator.serviceWorker.getRegistration(); if (!reg) return;
        await reg.update().catch(() => {});
        const w = reg.installing || reg.waiting; if (!w || w.state === "activated") return;
        await new Promise(ok => { const t = setTimeout(ok, 10000); w.addEventListener("statechange", () => { if (w.state === "activated" || w.state === "redundant"){ clearTimeout(t); ok(); } }); });
      } catch(e){}
    }
    function recargar(){
      quitarAviso(); const b = document.getElementById("barra-act"); if (b) b.hidden = false;
      swListo().then(() => setTimeout(() => location.replace(location.pathname + "?u=" + Date.now() + location.hash), 900));
    }
    function aviso(){
      if (document.getElementById("ik-nueva") || aplazada) return;
      const d = document.createElement("div"); d.id = "ik-nueva"; d.className = "ik-nueva"; d.setAttribute("role", "status");
      d.innerHTML = `<span class="ik-nueva-t"><b>${tr("Hay una versión nueva", "A new version is available")}</b> <span>${nueva ? "(" + nueva + ")" : ""}</span><small>${tr("Lo que llevas hecho está guardado.", "Your work is saved.")}</small></span>`
        + `<button type="button" class="ik-nueva-no" data-a="no">${tr("Más tarde", "Later")}</button><button type="button" class="ik-nueva-si" data-a="si">${tr("Actualizar", "Update")}</button>`;
      d.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return;
        if (b.dataset.a === "si") recargar(); else { aplazada = true; quitarAviso(); } });
      document.body.appendChild(d);
    }
    // decide qué hacer con la versión nueva según dónde se está
    function aplicar(){
      if (!nueva) return;
      if (!seguro()) return;
      if (forzar || document.visibilityState === "hidden" || !o.enDibujo()) recargar(); else aviso();
    }
    function actualizar(v, f){ if (v) nueva = v; else if (!nueva) nueva = "?"; if (f) forzar = true; aplicar(); }
    async function buscarVersion(){ const v = await versionPublicada(); if (v && verCmp(v, o.version) > 0) actualizar(v); }
    if (/[?&]u=\d/.test(location.search)) history.replaceState(null, "", location.pathname + location.search.replace(/[?&]u=\d+/, "").replace(/^&/, "?") + location.hash);
    new MutationObserver(() => { if (nueva && !document.getElementById("ik-nueva")) aplicar(); }).observe(document.body, {subtree: true, attributes: true, childList: true, attributeFilter: ["hidden"]});
    addEventListener("pointerup", () => setTimeout(() => { if (nueva && (forzar || !o.enDibujo())) aplicar(); }, 300));
    addEventListener("hashchange", () => setTimeout(() => { if (nueva && !o.enDibujo()) aplicar(); }, 50));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") buscarVersion(); else if (nueva) aplicar(); });
    addEventListener("focus", buscarVersion);
    setInterval(buscarVersion, 90 * 1000);
    setTimeout(buscarVersion, 3000);
    return actualizar;
  }

  function init(c){
    Object.assign(cfg, c);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.getElementById("ik-sheet")) cerrar(); });
    addEventListener("beforeinstallprompt", ev => { ev.preventDefault(); deferred = ev; pintarAviso(); });
    addEventListener("appinstalled", () => { deferred = null; st.set(cfg.clave + "-install-hide", 1); pintarAviso(); cerrar(); });
    let pend = false;
    if (cfg.esInicio) new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; pintarAviso(); }, 250); }).observe(document.body, {subtree: true, attributes: true, attributeFilter: ["class", "hidden"]});
    setTimeout(pintarAviso, 1200);
    // Enlace directo a las instrucciones: …/?instalar
    if (/[?&]instalar\b/.test(location.search)){ history.replaceState(history.state, "", location.pathname); if (!instalada()) setTimeout(abrirInstalar, 500); }
  }
  return {init, abrirInstalar, buscar, versionPublicada, verCmp, instalada, EN_WEB, autoActualizar};
})();

// © 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados. Mis Paradores.
"use strict";
function tr(es){ return es; }           // el kit común es bilingüe; esta app va solo en español
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
};
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const ordenAZ = (a, b) => a.localeCompare(b, "es", {ignorePunctuation: true, sensitivity: "base"});
const P = PARADORES.sort((a, b) => ordenAZ(a.nom, b.nom));      // datos (se insertan al construir), por orden alfabético de nombre
const PID = Object.fromEntries(P.map(p => [p.id, p]));
const ABIERTOS = P.filter(p => p.abierto && p.espana); // los que cuentan para el total
const TOTAL = ABIERTOS.length;
// Comunidades por orden alfabético, con el nombre corto con el que se busca (Madrid, no «Comunidad de Madrid»)
const CCAA_NOM = {"Comunidad de Madrid": "Madrid", "Comunidad Valenciana": "Valencia", "Región de Murcia": "Murcia", "Islas Baleares": "Baleares"};
const ccNom = c => c === "Portugal" ? "Portugal (otro país)" : CCAA_NOM[c] || c;
const CCAA_ORDEN = ["Galicia","Asturias","Cantabria","País Vasco","Navarra","La Rioja","Aragón","Cataluña","Castilla y León","Comunidad de Madrid","Castilla-La Mancha","Extremadura","Comunidad Valenciana","Región de Murcia","Andalucía","Islas Baleares","Canarias","Ceuta","Melilla","Portugal"].sort((a, b) => (a === "Portugal") - (b === "Portugal") || ordenAZ(ccNom(a), ccNom(b)));   // Portugal no es una comunidad: va al final

/* ---------- Lo guardado ---------- */
const CLAVE = "paradores-v1";
// Versión del esquema de lo guardado (S). Si algún día cambia su forma, se sube este número y se añade un paso en MIGRACIONES:
// cada paso lleva los datos de la forma n a la n+1. Antes de migrar se guarda una copia aparte (CLAVE + "-esqN").
// Datos de un esquema MÁS NUEVO que este (los guardó una versión más reciente de la app) no se tocan.
const ESQUEMA = 2;
const MIGRACIONES = {
  1: d => d                                    // 1 → 2: los datos son los mismos; solo se empieza a anotar la versión del esquema
};
function migrar(d){
  let n = Number.isInteger(d.esq) && d.esq >= 1 ? d.esq : 1;
  if (n > ESQUEMA) return d;
  while (n < ESQUEMA) d = MIGRACIONES[n++](d);
  d.esq = ESQUEMA; return d;
}
const guardadoCrudo = store.get(CLAVE, {});
let S = migrar(Object.assign({nombre: "", v: {}, quiero: {}, rec: {}, top: [], prox: null}, guardadoCrudo));
if (guardadoCrudo && Object.keys(guardadoCrudo).length && !(guardadoCrudo.esq >= ESQUEMA)){   // había datos de un esquema anterior: copia de seguridad y se anota el nuevo
  const n = Number.isInteger(guardadoCrudo.esq) ? guardadoCrudo.esq : 1;
  if (store.get(CLAVE + "-esq" + n, null) === null) store.set(CLAVE + "-esq" + n, guardadoCrudo);
  store.set(CLAVE, S);
}
const PREF = Object.assign({letra: "grande", tema: "auto"}, store.get("paradores-pref", {}));
function guardar(){
  if (!store.set(CLAVE, S)) aviso("No se ha podido guardar. Puede que el iPhone tenga poco espacio.");
  else if (!protegerPedido){ protegerPedido = true; protegerDatos(); }       // al guardar por primera vez en esta sesión, se pide proteger los datos
}
function guardarPref(){ store.set("paradores-pref", PREF); aplicarPref(); }
function aplicarPref(){
  const r = document.documentElement;
  r.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : "";
  if (PREF.tema === "auto") delete r.dataset.tema; else r.dataset.tema = PREF.tema;
  const oscuro = PREF.tema === "oscuro" || (PREF.tema === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", oscuro ? "#1a1613" : "#7a1f2b"));
}
aplicarPref();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", aplicarPref);

const visitado = p => !!S.v[p.id];
const nVisitados = () => ABIERTOS.filter(visitado).length;
// Pide al iPhone que no borre lo guardado (Safari puede limpiar lo de una web que no está instalada)
let protegerPedido = false;
function protegerDatos(){ try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch(e){} }
protegerDatos();
const CLAVE_COPIA = "paradores-copia";
const ultimaCopia = () => store.get(CLAVE_COPIA, null);
function apuntarCopia(){ store.set(CLAVE_COPIA, {t: Date.now(), n: nVisitados()}); }
function haceFaltaCopia(){
  const n = nVisitados(); if (n < 3) return false;
  const c = ultimaCopia();
  return !c || Date.now() - c.t > 30 * 864e5 || n - (c.n || 0) >= 5;
}
const CORREO = "bufete@abogadosmoreno.com";
function titulo(p){ return /^(Castillo|Casa|Costa)\b/.test(p.nom) ? "Parador " + p.nom : "Parador de " + p.nom; }
function urlGoogleMaps(p){
  const q = p.abierto ? titulo(p) + ", " + p.prov : p.lat + "," + p.lon;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function fechaTexto(f){
  if (!f) return "";
  const [a, m] = f.split("-");
  return m ? MESES[+m - 1] + " de " + a : a;
}
function anioDe(v){ return v && v.f ? +v.f.slice(0, 4) : null; }
function hash(s){ let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
function barajar(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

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

/* ---------- Rutas ---------- */
let desde = store.get("paradores-desde", "#inicio");
const NOMBRE_RUTA = {"#inicio": "Inicio", "#mapa": "Mapa", "#pasaporte": "Pasaporte", "#jugar": "Jugar", "#viajes": "Mis viajes", "#medallas": "Medallas", "#cifras": "Cifras"};
const TABS = [["#inicio", "Inicio", "casa"], ["#pasaporte", "Pasaporte", "libro"], ["#mapa", "Mapa", "mapa"], ["#jugar", "Jugar", "dado"]];
function ruta(){ return location.hash || "#inicio"; }
function ir(h){ if (location.hash === h) render(); else location.hash = h; }
addEventListener("hashchange", render);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ir]");
  if (!b) return;
  if (b.dataset.desde) { desde = b.dataset.desde; store.set("paradores-desde", desde); }
  ir(b.dataset.ir);
});

function cabecera(atras){
  const c = $("#cab");
  if (!atras){
    c.innerHTML = `<span class="marca"><img src="icon-192.png" alt="">Mis Paradores</span><span class="esp"></span>
      <button type="button" class="btn-ajustes" id="abrir-ajustes">${ico("ajustes")}Ajustes</button>`;
  } else {
    c.innerHTML = `<button type="button" class="volver" data-ir="${atras}" aria-label="Volver a ${esc(NOMBRE_RUTA[atras] || "Inicio")}">${ico("atras")}${esc(NOMBRE_RUTA[atras] || "Inicio")}</button><span class="esp"></span>
      <button type="button" class="btn-ajustes" id="abrir-ajustes">${ico("ajustes")}Ajustes</button>`;
  }
  $("#abrir-ajustes").onclick = abrirAjustes;
}
// Barra de abajo: las cuatro secciones siempre a mano
function tabActual(r){
  if (r === "#pasaporte" || r === "#mapa" || r === "#jugar") return r;
  if (r.startsWith("#juego/")) return "#jugar";
  if (r.startsWith("#p/")) return TABS.some(t => t[0] === desde) ? desde : "#inicio";
  return "#inicio";
}
function pintarTabs(actual){
  $("#tabs").innerHTML = TABS.map(([h, t, i]) => `<button type="button" data-ir="${h}"${h === actual ? ' class="act" aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
}
function ajustarCab(){ document.documentElement.style.setProperty("--cab-h", ($("#cab").offsetHeight || 60) + "px"); }
addEventListener("resize", ajustarCab);

let juegoActivo = null;
// Transición suave al entrar en una pantalla de detalle (ficha, juego, viajes…) y al volver (Safari 18+ y Chrome): hacia un lado y al contrario al volver.
// Entre las pestañas de abajo no hay transición, porque durante ella el navegador no deja tocar la página (unos 0,3 s) y ahí se toca seguido.
// Sin movimiento si el iPhone tiene activado «Reducir movimiento». Al repintar la misma pantalla no hay transición.
let rutaPintada = null;
const profundidad = r => /^#(p|juego)\//.test(r) ? 2 : /^#(viajes|medallas|cifras)$/.test(r) ? 1 : 0;
function render(){
  const r = ruta(), antes = rutaPintada; rutaPintada = r;
  if (!antes || antes === r || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return pintarPantalla();
  const a = profundidad(antes), b = profundidad(r), R = document.documentElement;
  if (a === b) return pintarPantalla();
  R.dataset.dir = b > a ? "adelante" : "atras";
  try { const t = document.startViewTransition(pintarPantalla); t.finished.finally(() => { delete R.dataset.dir; }); }
  catch(e){ pintarPantalla(); }
}
function pintarPantalla(){
  const r = ruta();
  if (!r.startsWith("#juego/")) juegoActivo = null;
  if (r !== "#pasaporte") modoMarcar = false;
  const m = $("#main");
  selloN = 0;
  if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#pasaporte"){ cabecera(null); pintarPasaporte(m); }
  else if (r === "#jugar"){ cabecera(null); pintarJugar(m); }
  else if (r === "#viajes"){ cabecera("#inicio"); pintarViajes(m); }
  else if (r === "#medallas"){ cabecera("#inicio"); pintarMedallas(m); }
  else if (r === "#cifras"){ cabecera("#inicio"); pintarCifras(m); }
  else if (r.startsWith("#juego/")){ cabecera("#jugar"); empezarJuego(m, r.slice(7)); }
  else if (r.startsWith("#p/") && PID[r.slice(3)]){ cabecera(NOMBRE_RUTA[desde] ? desde : "#inicio"); pintarFicha(m, PID[r.slice(3)]); }
  else { cabecera(null); pintarInicio(m); }
  pintarTabs(tabActual(r));
  ajustarCab();
  const h = m.querySelector("h1");
  if (h && !primeraVez){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll: true}); }
  primeraVez = false;
  scrollTo(0, 0);
}
let primeraVez = true, modoMarcar = false;

/* ---------- Inicio ---------- */
function sueno(){
  const faltan = ABIERTOS.filter(p => !visitado(p) && fotosDel(p).length);
  if (!faltan.length) return null;
  const d = new Date(); return faltan[hash(d.toDateString()) % faltan.length];
}
function pintarInicio(m){
  const n = nVisitados(), pct = Math.round(n / TOTAL * 100);
  const ult = Object.entries(S.v).filter(([id]) => PID[id]).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).slice(0, 8).map(([id]) => PID[id]);
  const s = sueno();
  m.innerHTML = `<section class="pantalla">
    <div id="ik-sitio"></div>
    <div class="saludo"><div><h1 class="hola">Hola${S.nombre ? ", " + esc(S.nombre) : ""}</h1><p class="sub">Tu pasaporte de Paradores</p></div>
      <img class="logo-mini" src="logo-paradores.svg" alt="Paradores, hoteles y restaurantes, 1928" width="96" height="46"></div>
    <div class="cuenta">
      <svg class="cuenta-sello" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" fill="none" stroke="var(--tinta-sello)" stroke-width="3.2"/><circle cx="60" cy="60" r="45" fill="none" stroke="var(--tinta-sello)" stroke-width="1.2"/>
        <text x="60" y="68" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n > 99 ? 32 : 40}" fill="var(--tinta-sello)">${n}</text></svg>
      <div class="cuenta-t" style="flex:1;min-width:0">
        <b>${n === 0 ? "Aún no hay sellos" : n === 1 ? "Has estado en 1 parador" : `Has estado en ${n} paradores`}</b>
        <span>${n === 0 ? `Marca los que conoces (hay ${TOTAL}).` : n >= TOTAL ? "¡Los tienes todos!" : `de ${TOTAL}. Te faltan ${TOTAL - n}.`}</span>
        <div class="barra" role="img" aria-label="${pct} por ciento"><i style="width:${pct}%"></i></div>
      </div>
    </div>
    <div class="acciones-inicio">
      <button type="button" class="btn btn-1 btn-ancho" id="ini-marcar">⭐ ${n === 0 ? "Poner mi primer sello" : "Poner más sellos"}</button>
      ${n ? `<div class="atajos"><button type="button" class="btn btn-2" data-ir="#viajes">${ico("viajes")}<span>Viajes</span></button><button type="button" class="btn btn-2" data-ir="#medallas">${ico("medalla")}<span>Medallas</span></button><button type="button" class="btn btn-2" data-ir="#cifras">${ico("cifras")}<span>Cifras</span></button></div>` : ""}
    </div>
    ${cajaProximo()}
    ${haceFaltaCopia() ? `<div class="consejo copia"><p><b>Guarda una copia de tus sellos</b><br>${ultimaCopia() ? "Hace tiempo que no haces una." : "Todavía no has hecho ninguna."} Así no se pierden tus recuerdos si cambias de iPhone o se borra la app.</p><button type="button" class="btn btn-1" id="ir-copia">Guardar mis recuerdos</button></div>` : ""}
    ${s ? `<div class="seccion"><h2>Un parador para soñar</h2></div>
      <button type="button" class="sueno" data-ir="#p/${s.id}" data-desde="#inicio">${imgFoto(fotosDel(s)[0], 960, "")}<div><b>${esc(titulo(s))}</b><span>${esc(s.prov)} · ${esc(s.ed)}</span></div></button>
      <p class="cred-sueno">${credito(fotosDel(s)[0])}</p>` : ""}
    ${ult.length ? `<div class="seccion"><h2>Tus últimos sellos</h2></div><div class="fila-sellos">${ult.map(p => selloBoton(p, "#inicio")).join("")}</div>` : ""}
    <div class="pie"><button type="button" id="pie-ajustes">Ajustes · Versión ${VERSION} · Novedades</button></div>
  </section>`;
  $("#pie-ajustes").onclick = abrirAjustes;
  $("#ini-marcar").onclick = () => { modoMarcar = true; ir("#pasaporte"); };
  const bc = $("#ir-copia"); if (bc) bc.onclick = guardarCopia;
  ligarProximo();
}

/* ---------- Pasaporte ---------- */
let filtroPas = "todos", textoPas = "";
const TXT_PAS = " Toca un parador para ver sus fotos y ponerle tu sello.";
function pintarPasaporte(m){
  m.innerHTML = `<section class="pantalla">
    <div class="portada"><div><h1>Mi pasaporte</h1><p class="portada-n">${S.nombre ? "Pasaporte de " + esc(S.nombre) : "Pasaporte de Paradores"}</p></div>
      <div class="portada-c" aria-hidden="true"><b>${nVisitados()}</b><span>de ${TOTAL}</span></div></div>
    <p class="sub" id="pas-sub">${nVisitados()} de ${TOTAL} sellos.${modoMarcar ? "" : TXT_PAS}</p>
    ${modoMarcar
      ? `<div class="marcando" role="status"><p><b>Estás poniendo sellos.</b> Toca cada parador en el que has estado; si te equivocas, vuelve a tocarlo. Cuándo fuiste y con quién lo puedes apuntar después, en la ficha de cada uno.</p><button type="button" class="btn btn-1 btn-ancho" id="fin-marcar">✓ Ya he terminado</button></div>`
      : `<button type="button" class="btn btn-1 btn-ancho" id="marcar">⭐ Marcar los que conozco</button><p class="ayuda" style="margin:6px 2px 12px">Toca los paradores en los que has estado, uno detrás de otro.</p>`}
    <div class="filtros" role="group" aria-label="Qué paradores ver">
      <button type="button" data-f="todos">Todos</button><button type="button" data-f="si">Visitados</button><button type="button" data-f="no">Me faltan</button><button type="button" data-f="quiero">Quiero ir</button>
    </div>
    <label class="sr-only" for="buscar-pas">Buscar un parador</label>
    <input id="buscar-pas" class="buscar" type="search" placeholder="Buscar por nombre o provincia…" value="${esc(textoPas)}" autocomplete="off">
    <div id="pas-ir"></div>
    <div id="pas-lista"></div></section>`;
  $$(".filtros button", m).forEach(b => { b.setAttribute("aria-pressed", b.dataset.f === filtroPas); b.onclick = () => { filtroPas = b.dataset.f; $$(".filtros button", m).forEach(x => x.setAttribute("aria-pressed", x === b)); listaPas(); }; });
  $("#buscar-pas").oninput = e => { textoPas = e.target.value; listaPas(); };
  const mk = $("#marcar"); if (mk) mk.onclick = () => { modoMarcar = true; render(); };
  const fm = $("#fin-marcar"); if (fm) fm.onclick = () => { modoMarcar = false; render(); aviso(`Listo: ${nVisitados()} de ${TOTAL} sellos.`); };
  $("#pas-lista").onclick = e => { const b = e.target.closest("[data-marca]"); if (b) marcarRapido(PID[b.dataset.marca]); };
  listaPas();
}
function norm(s){ return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function listaPas(){
  const t = norm(textoPas.trim());
  let L = P.filter(p => filtroPas === "todos" || (filtroPas === "si" ? visitado(p) : filtroPas === "no" ? !visitado(p) && p.abierto : !!S.quiero[p.id]));
  if (t) L = L.filter(p => norm(p.nom + " " + p.prov + " " + p.ccaa + " " + ccNom(p.ccaa)).includes(t));
  const cont = $("#pas-lista");
  // Salto directo a una comunidad
  const grupos = CCAA_ORDEN.map((c, i) => [c, i]).filter(([c]) => L.some(p => p.ccaa === c));
  $("#pas-ir").innerHTML = grupos.length > 1 ? `<label class="campo" for="ir-ccaa"><span>Ir a una comunidad</span><select id="ir-ccaa"><option value="">Elige una comunidad…</option>${grupos.map(([c, i]) => `<option value="${i}">${esc(ccNom(c))}</option>`).join("")}</select></label>` : "";
  const sel = $("#ir-ccaa");
  if (sel) sel.onchange = () => { const g = sel.value && $("#g-" + sel.value); if (g) g.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); sel.value = ""; };
  if (!L.length){ cont.innerHTML = `<p class="vacio">${filtroPas === "quiero" && !t ? "Aún no has marcado ningún parador con «Quiero ir». Puedes hacerlo en la ficha de cada uno." : filtroPas === "si" && !t ? "Aún no hay sellos. Toca «Todos» y marca los paradores en los que has estado." : "No hay ningún parador con ese nombre."}</p>`; return; }
  cont.innerHTML = CCAA_ORDEN.map((c, i) => {
    const g = L.filter(p => p.ccaa === c); if (!g.length) return "";
    const tot = P.filter(p => p.ccaa === c && p.abierto), hechos = tot.filter(visitado).length;
    return `<div class="grupo" id="g-${i}"><h2>${esc(ccNom(c))}</h2><span class="pag-n" aria-hidden="true">Página ${i + 1}</span><span data-cc="${i}">${hechos} de ${tot.length}</span></div><div class="sellos">${g.map(p => selloBoton(p, "#pasaporte", modoMarcar)).join("")}</div>`;
  }).join("");
}
function actualizarCuentas(){
  const pc = $(".portada-c b"); if (pc) pc.textContent = nVisitados();
  const s = $("#pas-sub"); if (s) s.textContent = `${nVisitados()} de ${TOTAL} sellos.` + (modoMarcar ? "" : TXT_PAS);
  $$("#pas-lista .grupo span[data-cc]").forEach(e => { const tot = P.filter(p => p.ccaa === CCAA_ORDEN[+e.dataset.cc] && p.abierto); e.textContent = `${tot.filter(visitado).length} de ${tot.length}`; });
}
// Un toque pone o quita el sello. Si ya tiene cosas apuntadas, antes se pregunta.
function marcarRapido(p){
  const v = S.v[p.id];
  // «Deshacer»: vuelve a dejar el sello como estaba (con todo lo que tenía apuntado)
  const deshacer = () => {
    if (v) S.v[p.id] = v; else delete S.v[p.id];
    guardar(); refrescarMarca(p);
    aviso(v ? `Sello recuperado en ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.` : `Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`);
  };
  if (v && (v.f || v.con || v.nota || v.rin || v.plato)){
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { delete S.v[p.id]; guardar(); cerrarVentana(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}.`, deshacer); };
    return;
  }
  if (v){ delete S.v[p.id]; guardar(); refrescarMarca(p); aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`, deshacer); return; }
  const antes = medallasAhora();
  S.v[p.id] = {f: "", con: "", nota: "", rin: "", plato: "", t: Date.now()};
  guardar(); refrescarMarca(p, true);
  const nuevas = nuevasMedallas(antes);
  aviso(`¡Sello puesto en ${p.nom}! Llevas ${nVisitados()} de ${TOTAL}.` + (nuevas.length ? ` 🏅 Nueva medalla: ${nuevas.join(" y ")}.` : ""), deshacer);
  if (navigator.vibrate) navigator.vibrate(20);
}
function refrescarMarca(p, nuevo){
  const b = $(`.sello-btn[data-id="${p.id}"]`);
  if (b){
    b.outerHTML = selloBoton(p, "#pasaporte", true);
    const nb = $(`.sello-btn[data-id="${p.id}"]`);
    if (nb){ if (nuevo) nb.classList.add("recien"); nb.focus({preventScroll: true}); }
  }
  actualizarCuentas();
}

/* ---------- Mis viajes (recuerdos para repasar o imprimir) ---------- */
async function pintarViajes(m){
  const vis = Object.entries(S.v).filter(([id]) => PID[id]).map(([id, v]) => ({p: PID[id], v}));
  const anio = x => x.v.f ? +x.v.f.slice(0, 4) : 0, mes = x => x.v.f && x.v.f.length === 7 ? +x.v.f.slice(5) : 0;
  vis.sort((a, b) => anio(b) - anio(a) || mes(b) - mes(a) || (b.v.t || 0) - (a.v.t || 0));
  if (!vis.length){
    m.innerHTML = `<section class="pantalla"><h1>Mis viajes</h1><p class="vacio">Aún no hay viajes. Cuando pongas tus primeros sellos, aquí verás tus paradores ordenados por fecha.</p>
      <button type="button" class="btn btn-1 btn-ancho" id="v-marcar">⭐ Poner mis sellos</button></section>`;
    $("#v-marcar").onclick = () => { modoMarcar = true; ir("#pasaporte"); };
    return;
  }
  const ccaas = new Set(vis.filter(x => x.p.espana).map(x => x.p.ccaa)).size;
  const grupos = []; for (const x of vis){ const a = anio(x); if (!grupos.length || grupos[grupos.length - 1][0] !== a) grupos.push([a, []]); grupos[grupos.length - 1][1].push(x); }
  m.innerHTML = `<section class="pantalla"><h1>Mis viajes</h1>
    <p class="sub">${vis.length === 1 ? "1 parador" : vis.length + " paradores"}${ccaas > 1 ? ` en ${ccaas} comunidades` : ""}. Toca uno para ver o cambiar lo que apuntaste.</p>
    <div class="acciones no-imprimir"><button type="button" class="btn btn-2" id="v-imprimir">🖨️ Imprimir o guardar en PDF</button></div>
    ${top5HTML()}
    <div id="viajes-lista">${grupos.map(([a, L]) => `<div class="grupo"><h2>${a ? a : "Sin fecha"}</h2><span>${L.length === 1 ? "1 parador" : L.length + " paradores"}</span></div>
      <ul class="lista">${L.map(({p, v}) => `<li><button type="button" class="viaje" data-id="${p.id}" data-ir="#p/${p.id}" data-desde="#viajes"><span class="mini">${sello(p, {insignia: false})}</span>
        <span class="vi-t"><b>${esc(titulo(p))}</b><span class="vi-s">${esc(p.prov)}${v.f ? " · " + esc(fechaTexto(v.f)) : ""}${v.con ? " · con " + esc(v.con) : ""}</span>${v.rin ? `<span class="vi-s">Mi rincón: ${esc(v.rin)}</span>` : ""}${v.plato ? `<span class="vi-s">Lo mejor que comí: ${esc(v.plato)}</span>` : ""}${v.nota ? `<span class="vi-n">«${esc(v.nota)}»</span>` : ""}</span></button></li>`).join("")}</ul>`).join("")}</div></section>`;
  $("#v-imprimir").onclick = () => window.print();
  // Si tienes una foto tuya de ese parador, se ve al lado
  try {
    const todas = (await todasFotos()).filter(f => f.b instanceof Blob && f.b.size > 0);
    if (ruta() !== "#viajes" || !$("#viajes-lista")) return;
    urls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const primera = new Map(); todas.forEach(f => { if (!primera.has(f.pid)) primera.set(f.pid, f); });
    $$(".viaje", m).forEach(b => { const f = primera.get(b.dataset.id); if (!f) return; const u = URL.createObjectURL(f.b); urls.push(u); b.insertAdjacentHTML("beforeend", `<img class="vi-f" src="${u}" alt="">`); });
  } catch(e){}
}

/* ---------- Medallas (colecciones) ---------- */
// Los tipos de edificio se agrupan para que cada colección tenga un tamaño razonable
const GRUPOS_TIPO = [
  ["castillos", "Castillos", ["castillo"], "castillo"],
  ["palacios", "Palacios", ["palacio"], "palacio"],
  ["conventos", "Conventos y monasterios", ["convento", "monasterio"], "convento"],
  ["casonas", "Casonas y pazos", ["casona", "pazo"], "casona"],
  ["hospitales", "Hospitales históricos", ["hospital"], "hospital"],
  ["singulares", "Edificios singulares", ["molino", "edificio"], "molino"],
  ["modernos", "Edificios modernos", ["moderno"], "moderno"]
];
const TOT_CC = new Set(ABIERTOS.map(p => p.ccaa)).size, TOT_PR = new Set(ABIERTOS.map(p => p.prov)).size;
function colecciones(){
  const C = [], n = nVisitados();
  const lista = (sec, id, nombre, sub, L, glifo) => C.push({sec, id, nombre, sub, ids: L.map(p => p.id), tot: L.length, hechos: L.filter(visitado).length, glifo});
  const hito = (id, nombre, sub, tot, hechos) => C.push({sec: "hito", id, nombre, sub, ids: [], tot, hechos: Math.min(hechos, tot), glifo: {n: tot}});
  const ccV = new Set(ABIERTOS.filter(visitado).map(p => p.ccaa)).size;
  const tiposV = GRUPOS_TIPO.filter(g => ABIERTOS.some(p => visitado(p) && g[2].includes(p.tipo))).length;
  hito("h1", "Primer sello", "", 1, n);
  hito("h10", "10 paradores", "", 10, n);
  hito("h25", "25 paradores", "", 25, n);
  hito("h50", "La mitad: 50 paradores", "", 50, n);
  hito("h75", "75 paradores", "", 75, n);
  hito("hall", "Todos los " + TOTAL, "", TOTAL, n);
  hito("hcc5", "Viajera: 5 comunidades", "", 5, ccV);
  hito("hcc10", "Viajera: 10 comunidades", "", 10, ccV);
  hito("htipos", "Un parador de cada tipo", "castillo, palacio, convento…", GRUPOS_TIPO.length, tiposV);
  for (const [id, nom, tipos, g] of GRUPOS_TIPO){ const L = ABIERTOS.filter(p => tipos.includes(p.tipo)); if (L.length) lista("tipo", id, nom, "", L, {tipo: g}); }
  for (const c of CCAA_ORDEN){ const L = ABIERTOS.filter(p => p.ccaa === c); if (L.length >= 2) lista("ccaa", "cc-" + c, ccNom(c), "", L, {pin: 1}); }
  lista("ccaa", "islas", "Las islas", "Canarias y Baleares", ABIERTOS.filter(p => p.ccaa === "Canarias" || p.ccaa === "Islas Baleares"), {pin: 1});
  return C;
}
const medallasAhora = () => new Set(colecciones().filter(c => c.hechos >= c.tot).map(c => c.id));
const nuevasMedallas = antes => colecciones().filter(c => c.hechos >= c.tot && !antes.has(c.id)).map(c => c.nombre);
function medalla(c){
  const hecha = c.hechos >= c.tot, g = c.glifo || {};
  const glifo = g.tipo ? `<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 -.5) scale(.5)">${TIPO_IC[g.tipo]}</g>`
    : g.pin ? `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(17.6 17) scale(1.2)">${IC.pin}</g>`
    : `<text x="32" y="${String(g.n).length > 2 ? 38 : 40}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${String(g.n).length > 2 ? 20 : 26}">${g.n}</text>`;
  return `<svg class="medalla${hecha ? " oro" : ""}" viewBox="0 0 64 64" aria-hidden="true"><circle class="m-a" cx="32" cy="32" r="29"/><circle class="m-b" cx="32" cy="32" r="23"/>${glifo}${hecha ? '<circle class="m-ok" cx="51" cy="51" r="10"/><path class="m-ck" d="m46.5 51 3.3 3.3 5.7-6.6"/>' : ""}</svg>`;
}
function pintarMedallas(m){
  const C = colecciones(), hechas = C.filter(c => c.hechos >= c.tot).length;
  const fila = c => {
    const hecha = c.hechos >= c.tot, pct = Math.round(c.hechos / c.tot * 100);
    const cuerpo = `${medalla(c)}<span class="med-t"><b>${esc(c.nombre)}</b><span>${hecha ? "✓ Conseguida" : `${c.hechos} de ${c.tot}`}${c.sub ? " · " + esc(c.sub) : ""}</span><span class="barra" aria-hidden="true"><i style="width:${pct}%"></i></span></span>`;
    return `<li>${c.ids.length ? `<button type="button" class="fila-med${hecha ? " hecha" : ""}" data-med="${esc(c.id)}">${cuerpo}${ico("der")}</button>` : `<div class="fila-med${hecha ? " hecha" : ""}">${cuerpo}</div>`}</li>`;
  };
  const sec = (s, tit) => { const L = C.filter(c => c.sec === s); return `<div class="grupo"><h2>${tit}</h2><span>${L.filter(c => c.hechos >= c.tot).length} de ${L.length}</span></div><ul class="lista">${L.map(fila).join("")}</ul>`; };
  m.innerHTML = `<section class="pantalla"><h1>Mis medallas</h1>
    <p class="sub">${hechas === 0 ? "Aún no tienes ninguna." : hechas === 1 ? "Tienes 1 medalla." : `Tienes ${hechas} medallas.`} Se consiguen poniendo sellos: cada colección completa da una medalla. Sin prisas ni reloj.</p>
    ${sec("hito", "Tus metas")}${sec("tipo", "Por tipo de edificio")}${sec("ccaa", "Por comunidad")}</section>`;
  $$("[data-med]", m).forEach(b => b.onclick = () => {
    const c = colecciones().find(x => x.id === b.dataset.med); if (!c) return;
    const L = c.ids.map(id => PID[id]).sort((a, b) => visitado(a) - visitado(b));
    ventana(`<h2>${esc(c.nombre)}</h2><p class="sub">${c.hechos >= c.tot ? "✓ Medalla conseguida" : `Llevas ${c.hechos} de ${c.tot}. Primero salen los que te faltan.`}</p>
      <ul class="lista">${L.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#medallas" data-cierra><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : " · te falta"}</span></span></button></li>`).join("")}</ul>`, c.nombre);
  });
}

/* ---------- Mis cifras y tarjeta para compartir ---------- */
let anioCifras = "";
const plural = (n, s, p) => n + " " + (n === 1 ? s : p);
function aniosVisitas(){ return [...new Set(Object.entries(S.v).filter(([id, v]) => PID[id] && PID[id].abierto && PID[id].espana && v.f).map(([, v]) => v.f.slice(0, 4)))].sort().reverse(); }
function cifras(anio){
  const L = Object.entries(S.v).filter(([id]) => PID[id] && PID[id].abierto && PID[id].espana).map(([id, v]) => ({p: PID[id], v}));
  const F = anio ? L.filter(x => x.v.f && x.v.f.slice(0, 4) === anio) : L, ps = F.map(x => x.p);
  const d = {anio, n: ps.length, ps, cc: new Set(ps.map(p => p.ccaa)).size, pr: new Set(ps.map(p => p.prov)).size, porAnio: {}};
  L.forEach(x => { if (x.v.f){ const a = x.v.f.slice(0, 4); d.porAnio[a] = (d.porAnio[a] || 0) + 1; } });
  if (ps.length){
    d.antiguo = ps.reduce((a, b) => b.anio < a.anio ? b : a); d.nuevo = ps.reduce((a, b) => b.anio > a.anio ? b : a);
    d.norte = ps.reduce((a, b) => b.lat > a.lat ? b : a); d.sur = ps.reduce((a, b) => b.lat < a.lat ? b : a);
    const cuenta = GRUPOS_TIPO.map(g => [g[1], ps.filter(p => g[2].includes(p.tipo)).length]).sort((a, b) => b[1] - a[1]);
    if (ps.length >= 3 && cuenta[0][1] >= 2) d.tipo = cuenta[0];
    const con = {}; F.forEach(x => { const k = norm(x.v.con || "").trim(); if (k) (con[k] = con[k] || {n: 0, t: x.v.con}).n++; });
    const mejor = Object.values(con).sort((a, b) => b.n - a.n)[0]; if (mejor && mejor.n >= 2) d.con = mejor;
  }
  return d;
}
function pintarCifras(m){
  const anios = aniosVisitas();
  if (anioCifras && !anios.includes(anioCifras)) anioCifras = "";
  const d = cifras(anioCifras), fila = (t, v, s) => `<dt>${t}</dt><dd>${v}${s ? `<small>${s}</small>` : ""}</dd>`;
  const aniosOrd = Object.keys(d.porAnio).sort().reverse(), maxA = Math.max(4, ...Object.values(d.porAnio));
  const mejorAnio = aniosOrd.slice().sort((a, b) => d.porAnio[b] - d.porAnio[a])[0];
  m.innerHTML = `<section class="pantalla"><h1>Mis cifras</h1>
    <p class="sub">${anioCifras ? "Tu año " + esc(anioCifras) + "." : "Todos tus viajes juntos."}</p>
    ${anios.length ? `<label class="campo"><span>Ver</span><select id="c-anio"><option value="">Todos los años</option>${anios.map(a => `<option value="${a}"${a === anioCifras ? " selected" : ""}>${a}</option>`).join("")}</select></label>` : ""}
    ${d.n ? `<dl class="datos cifras">
      ${fila("Paradores", anioCifras ? plural(d.n, "parador", "paradores") : `${d.n} de ${TOTAL}`)}
      ${fila("Comunidades", `${d.cc} de ${TOT_CC}`, "comunidades y ciudades autónomas")}
      ${fila("Provincias", `${d.pr} de ${TOT_PR}`)}
      ${fila("Más antiguo", esc(titulo(d.antiguo)), "es parador desde " + d.antiguo.anio)}
      ${fila("Más reciente", esc(titulo(d.nuevo)), "es parador desde " + d.nuevo.anio)}
      ${fila("Más al norte", esc(titulo(d.norte)))}
      ${fila("Más al sur", esc(titulo(d.sur)))}
      ${d.tipo ? fila("Tipo favorito", esc(d.tipo[0]), plural(d.tipo[1], "de tus paradores", "de tus paradores")) : ""}
      ${d.con ? fila("Más veces con", esc(d.con.t), plural(d.con.n, "parador", "paradores")) : ""}
      ${!anioCifras && aniosOrd.length >= 2 && d.porAnio[mejorAnio] >= 2 ? fila("Mejor año", mejorAnio, plural(d.porAnio[mejorAnio], "parador", "paradores")) : ""}
    </dl>
    ${!anioCifras && aniosOrd.length >= 2 ? `<h2 style="margin-top:18px">Paradores por año</h2><ul class="anios" role="list">${aniosOrd.map(a => `<li><span class="an">${a}</span><span class="barra" aria-hidden="true"><i style="width:${Math.round(d.porAnio[a] / maxA * 100)}%"></i></span><b>${d.porAnio[a]}<span class="sr-only"> ${d.porAnio[a] === 1 ? "parador" : "paradores"}</span></b></li>`).join("")}</ul>` : ""}
    <button type="button" class="btn btn-1 btn-ancho" id="c-compartir" style="margin-top:16px">${ico("compartir")}Compartir mi tarjeta</button>`
    : `<p class="vacio">${anioCifras ? "No tienes sellos con fecha de ese año." : "Cuando pongas tus primeros sellos, aquí verás tus cifras."}</p>${anios.length || Object.keys(S.v).length ? "" : `<button type="button" class="btn btn-1 btn-ancho" id="c-marcar">⭐ Poner mis sellos</button>`}`}
  </section>`;
  const sa = $("#c-anio"); if (sa) sa.onchange = () => { anioCifras = sa.value; pintarCifras(m); const s2 = $("#c-anio"); if (s2) s2.focus(); };
  const cm = $("#c-marcar"); if (cm) cm.onclick = () => { modoMarcar = true; ir("#pasaporte"); };
  const cs = $("#c-compartir"); if (cs) cs.onclick = () => compartirTarjeta(d);
}
function tarjetaSVG(d){
  const crema = "#f7f1e6", oro = "#e6c47e", fn = String(d.n).length > 2 ? 170 : 210;
  const cc = plural(d.cc, "comunidad", "comunidades"), pr = plural(d.pr, "provincia", "provincias");
  const ps = d.ps.slice().sort((a, b) => ordenAZ(a.nom, b.nom)), ver = ps.length > 18 ? ps.slice(0, 17) : ps, mas = ps.length - ver.length;
  const celdas = ver.map(p => ({t: p.tipo})).concat(mas ? [{mas}] : []), filas = [];
  for (let i = 0; i < celdas.length; i += 6) filas.push(celdas.slice(i, i + 6));
  const circ = filas.map((f, r) => f.map((c, i) => {
    const cx = 540 + (i - (f.length - 1) / 2) * 140, cy = 935 + r * 125;
    return `<circle cx="${cx}" cy="${cy}" r="50" fill="rgba(255,255,255,.07)" stroke="${crema}" stroke-width="5"/>` + (c.mas
      ? `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="40" fill="${crema}">+${c.mas}</text>`
      : `<g transform="translate(${cx - 57} ${cy - 61}) scale(.95)" fill="none" stroke="${crema}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${TIPO_IC[c.t] || TIPO_IC.moderno}</g>`);
  }).join("")).join("");
  const T = (x, y, tam, col, txt, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${tam}" fill="${col}" ${extra}>${txt}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label="${esc(`Tarjeta: ${plural(d.n, "parador", "paradores")}, ${cc}, ${pr}`)}">
    <rect width="1080" height="1350" fill="#7a1f2b"/><rect x="36" y="36" width="1008" height="1278" rx="30" fill="none" stroke="${crema}" stroke-opacity=".55" stroke-width="4"/>
    ${T(540, 150, 46, oro, "MIS PARADORES", 'letter-spacing="12"')}${T(540, 228, 68, crema, d.anio ? "MI AÑO " + esc(d.anio) : "MI PASAPORTE", 'font-weight="700"')}
    <circle cx="540" cy="505" r="205" fill="rgba(255,255,255,.07)" stroke="${crema}" stroke-width="10"/><circle cx="540" cy="505" r="172" fill="none" stroke="${crema}" stroke-width="3"/>
    ${T(540, Math.round(505 + fn * .36), fn, crema, d.n, 'font-weight="700"')}${T(540, 770, 50, crema, d.anio ? (d.n === 1 ? "parador" : "paradores") : "de " + TOTAL + " paradores")}
    ${T(540, 835, 44, oro, cc + " · " + pr)}${circ}${T(540, 1282, 32, oro, esc(S.nombre ? "El pasaporte de " + S.nombre : "Mi pasaporte de Paradores"))}</svg>`;
}
function svgAPng(svg){
  return new Promise((ok, ko) => {
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; c.getContext("2d").drawImage(img, 0, 0, 1080, 1350); c.toBlob(b => b ? ok(b) : ko(new Error("png")), "image/png"); };
    img.onerror = () => ko(new Error("svg"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
// Como la copia de seguridad: la imagen se prepara primero y se comparte después, con un toque nuevo
async function compartirTarjeta(d){
  const svg = tarjetaSVG(d);
  ventana(`<h2>Tu tarjeta</h2><p class="sub">Para enseñarla a quien tú quieras. Solo lleva tus cifras, ningún dato más.</p>
    <div class="tarjeta-prev">${svg}</div><p id="tj-res" role="status"></p>
    <div class="acciones"><button type="button" class="btn btn-1" id="tj-compartir" disabled>Preparando…</button><button type="button" class="btn btn-2" data-cierra>Cerrar</button></div>`, "Tarjeta para compartir");
  try {
    const blob = await svgAPng(svg), nombre = `Mis Paradores - ${d.anio || "pasaporte"}.png`, file = new File([blob], nombre, {type: "image/png"});
    const puede = !!(navigator.canShare && navigator.canShare({files: [file]})), b = $("#tj-compartir"); if (!b) return;
    b.disabled = false; b.textContent = puede ? "Compartir la tarjeta" : "Descargar la tarjeta";
    b.onclick = async () => {
      const res = $("#tj-res");
      try {
        if (puede){ try { await navigator.share({files: [file], title: "Mis Paradores"}); } catch(e){ if (e.name === "AbortError"){ res.textContent = "No se ha compartido. Toca el botón para intentarlo otra vez."; return; } throw e; } }
        else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
        cerrarVentana(); aviso(puede ? "✓ Tarjeta compartida." : "✓ Tarjeta descargada: " + nombre);
      } catch(e){ res.textContent = "No se ha podido compartir la tarjeta."; }
    };
  } catch(e){ const r = $("#tj-res"), b = $("#tj-compartir"); if (r) r.textContent = "No se ha podido preparar la tarjeta."; if (b) b.textContent = "No disponible"; }
}

/* ---------- Mi top 5 y mi próximo parador ---------- */
const topValido = () => (S.top || []).filter(id => PID[id] && S.v[id]);   // si se quita el sello, deja de verse (y vuelve si se recupera)
function etiquetaTop(p){ const i = topValido().indexOf(p.id); return i >= 0 ? `Mi nº ${i + 1} (cambiar)` : "Ponerlo en mi top 5"; }
function ventanaTop(p){
  const T = topValido(), actual = T.indexOf(p.id), n = actual >= 0 ? T.length : Math.min(5, T.length + 1);
  ventana(`<h2>Mi top 5</h2><p class="sub">${esc(titulo(p))}</p><p>¿En qué puesto lo quieres?</p>
    <ul class="lista">${[...Array(n).keys()].map(i => { const o = PID[T[i]];
      return `<li><button type="button" data-pos="${i}"><span class="top-n" aria-hidden="true">${i + 1}</span><span><b>Puesto ${i + 1}${i === 0 ? ": el que más me gustó" : ""}</b><span>${actual === i ? "Ahora está aquí" : o ? "Ahora: " + esc(titulo(o)) : "Libre"}</span></span></button></li>`; }).join("")}</ul>
    <p class="ayuda">Los demás se mueven para dejarle sitio${T.length >= 5 && actual < 0 ? "; el que está en el puesto 5 sale de la lista" : ""}.</p>
    <div class="acciones">${actual >= 0 ? `<button type="button" class="btn btn-3" id="top-quitar">Quitar de mi top 5</button>` : ""}<button type="button" class="btn btn-2" data-cierra>Cerrar</button></div>`, "Mi top 5");
  const volver = msg => { cerrarVentana(true); cajaVisita(p); const b = $("#top5"); if (b) b.focus(); aviso(msg); };
  $$("#dlg [data-pos]").forEach(b => b.onclick = () => {
    const i = +b.dataset.pos, resto = T.filter(id => id !== p.id); resto.splice(i, 0, p.id);
    S.top = resto.slice(0, 5); guardar(); volver(`${titulo(p)}: tu nº ${i + 1}.`);
  });
  const q = $("#top-quitar"); if (q) q.onclick = () => { S.top = T.filter(id => id !== p.id); guardar(); volver("Quitado de tu top 5."); };
}
function top5HTML(){
  const T = topValido(); if (!T.length) return "";
  return `<div class="caja top5"><h2>Mis cinco favoritos</h2><ol class="lista" role="list">${T.map((id, i) => { const p = PID[id], v = S.v[id];
    return `<li><button type="button" data-ir="#p/${id}" data-desde="#viajes"><span class="top-n" aria-hidden="true">${i + 1}</span><span><b><span class="sr-only">Puesto ${i + 1}: </span>${esc(titulo(p))}</b><span>${esc(p.prov)}${v.rin ? " · Mi rincón: " + esc(v.rin) : ""}</span></span></button></li>`; }).join("")}</ol></div>`;
}
const proxValido = () => { const x = S.prox; return x && PID[x.id] && PID[x.id].abierto && !visitado(PID[x.id]) ? x : null; };   // al poner el sello, deja de ser «el próximo»
function diasPara(f){ if (!f) return null; const [a, m, d] = f.split("-").map(Number), t = new Date(); return Math.round((new Date(a, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); }
const textoDias = n => n === 0 ? "¡Es hoy!" : n === 1 ? "¡Es mañana!" : n > 1 ? `Faltan ${n} días` : n === -1 ? "Era ayer." : `Era hace ${-n} días.`;
const fechaLarga = f => { const [a, m, d] = f.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${a}`; };
function etiquetaProx(p){ return ico("calendario") + (S.prox && S.prox.id === p.id ? "✓ Mi próximo parador (cambiar)" : "Es mi próximo parador"); }
function ventanaProx(p){
  const x = S.prox && S.prox.id === p.id ? S.prox : null;
  ventana(`<h2>Mi próximo parador</h2><p class="sub">${esc(titulo(p))}</p>
    <form id="f-prox"><label class="campo"><span>¿Qué día vas? (si todavía no lo sabes, déjalo en blanco)</span><input type="date" id="pr-f" value="${esc(x ? x.f : "")}"></label>
      <div class="acciones"><button type="submit" class="btn btn-1">Guardar</button>${x ? `<button type="button" class="btn btn-3" id="pr-quitar">Ya no es mi próximo</button>` : ""}</div></form>
    <p class="ayuda">Los paradores se reservan en la web de Paradores: lo encontrarás en el inicio y en la ficha.</p>`, "Mi próximo parador");
  const hecho = msg => { cerrarVentana(true); if (ruta() === "#inicio" || ruta() === "") render(); else { const b = $("#prox"); if (b) { b.innerHTML = etiquetaProx(p); b.focus(); } } aviso(msg); };
  $("#f-prox").onsubmit = e => { e.preventDefault(); const f = $("#pr-f").value; S.prox = {id: p.id, f: /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : ""}; guardar(); hecho(S.prox.f ? "Apuntado. " + textoDias(diasPara(S.prox.f)) : "Apuntado como tu próximo parador."); };
  const q = $("#pr-quitar"); if (q) q.onclick = () => { S.prox = null; guardar(); hecho("Quitado."); };
}
function cajaProximo(){
  const x = proxValido(); if (!x) return "";
  const p = PID[x.id], dias = diasPara(x.f), paso = dias != null && dias < 0;
  return `<div class="proximo" role="group" aria-label="Mi próximo parador"><h2>Mi próximo parador</h2>
    <button type="button" class="prox-t" data-ir="#p/${p.id}" data-desde="#inicio"><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${x.f ? " · " + esc(fechaLarga(x.f)) : " · sin fecha todavía"}</span></button>
    ${x.f ? `<p class="prox-d"><b>${esc(textoDias(dias))}</b>${paso ? " ¿Ya has estado?" : ""}</p>` : ""}
    <div class="acciones">${paso ? `<button type="button" class="btn btn-1" id="prox-sello">⭐ Sí, poner el sello</button>` : ""}<button type="button" class="btn btn-2" id="prox-cambiar">${x.f ? "Cambiar la fecha" : "Poner la fecha"}</button>${p.web ? `<a class="btn btn-2" href="https://paradores.es/es/${p.web}" target="_blank" rel="noopener">${ico("web")}Ver y reservar<span class="sr-only"> en paradores.es (se abre fuera de la app)</span></a>` : ""}</div></div>`;
}
function ligarProximo(){
  const c = $("#prox-cambiar"), s = $("#prox-sello"), x = proxValido();
  if (c && x) c.onclick = () => ventanaProx(PID[x.id]);
  if (s && x) s.onclick = () => { const p = PID[x.id], antes = medallasAhora();
    S.v[p.id] = {f: x.f ? x.f.slice(0, 7) : "", con: "", nota: "", rin: "", plato: "", t: Date.now()}; guardar(); render(); estampar(p, nuevasMedallas(antes)); };
}

/* ---------- Mapa ---------- */
let VB = null;
function pintarMapa(m){
  const n = nVisitados();
  m.innerHTML = `<section class="pantalla"><h1>Mi mapa</h1>
    <p class="sub">${n ? `Los puntos con ✓ son los ${n} que tienen tu sello.` : "Los que tengan tu sello llevarán ✓."} Toca un punto para abrir el parador.</p>
    <label class="campo campo-zona" for="mapa-zona"><span>Ver una zona</span><select id="mapa-zona"><option value="">Toda España</option>${CCAA_ORDEN.filter(c => P.some(p => p.ccaa === c && p.x != null)).map(c => `<option value="${esc(c)}">${esc(ccNom(c))}</option>`).join("")}</select></label>
    <div class="mapa-caja" id="mapa-caja">
      <svg id="mapa-svg" viewBox="0 0 ${MAPA.W} ${MAPA.H}" role="img" aria-label="Mapa de España con los paradores. Debajo está la misma lista por comunidades.">
        <defs><pattern id="olas" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 7h14" class="m-ola"/></pattern></defs>
        <rect width="${MAPA.W}" height="${MAPA.H}" fill="url(#olas)"/>
        <path class="m-halo2" d="${MAPA.vec}"/><path class="m-vec" d="${MAPA.vec}"/>
        <g class="m-rot" aria-hidden="true"><text x="60" y="330" transform="rotate(-80 60 330)">PORTUGAL</text><text x="610" y="45">FRANCIA</text><text x="470" y="788">MARRUECOS</text><text x="860" y="810" class="peq">ARGELIA</text>
          <text class="mar" x="110" y="190" transform="rotate(-8 110 190)">Océano Atlántico</text><text class="mar" x="690" y="640" transform="rotate(-6 690 640)">Mar Mediterráneo</text><text class="mar" x="410" y="40" style="font-size:17px">Mar Cantábrico</text></g>
        <rect class="m-inset" x="-20" y="623.6" width="386.4" height="300"/><rect x="-20" y="623.6" width="386.4" height="300" fill="url(#olas)"/>
        <path class="m-halo2" d="${MAPA.tierra}"/><path class="m-halo" d="${MAPA.tierra}"/>
        <path class="m-tierra" d="${MAPA.tierra}"/><path class="m-ccaa" d="${MAPA.ccaa}"/><path class="m-marco" d="${MAPA.marco}"/>
        <g class="m-rosa" aria-hidden="true" transform="translate(905 690)"><circle r="34"/><circle r="24.5"/><path class="n" d="M0-42 7 0 0 42-7 0z"/><path class="e" d="M-42 0 0-7 42 0 0 7z"/><text y="-47" text-anchor="middle">N</text></g>
        <g id="m-puntos"></g></svg>
    </div>
    <div class="mapa-zoom" role="group" aria-label="Acercar o alejar el mapa"><button type="button" id="z-mas"><span aria-hidden="true">+</span> Acercar</button><button type="button" id="z-menos"><span aria-hidden="true">−</span> Alejar</button><button type="button" id="z-todo">Toda España</button></div>
    <div class="leyenda">
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="var(--vino-fondo)"/><path d="m6.5 11 3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Con sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="var(--tarjeta)" stroke="var(--suave)" stroke-width="2.2"/></svg>Sin sello</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none" stroke="var(--oro)" stroke-width="2" stroke-dasharray="2 2"/></svg>Aún sin abrir</span>
      ${proxValido() ? `<span><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 1.5 20.5 11 11 20.5 1.5 11z" fill="none" stroke="var(--oro)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="11" cy="11" r="4.6" fill="var(--tarjeta)" stroke="var(--suave)" stroke-width="1.8"/></svg>Mi próximo parador</span>` : ""}
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="var(--tarjeta)" stroke="var(--vino)" stroke-width="2.6"/><text x="11" y="15.4" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="12" fill="var(--tinta)">3</text></svg>Varios juntos: toca para acercar</span>
    </div>
    <h2 style="margin-top:18px">Por comunidades</h2>
    <div id="mapa-lista">${CCAA_ORDEN.map(c => { const g = P.filter(p => p.ccaa === c); if (!g.length) return "";
      return `<div class="grupo"><h3>${esc(ccNom(c))}</h3><span>${g.filter(visitado).length} de ${g.filter(p => p.abierto).length}</span></div><ul class="lista">${g.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#mapa"><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : ""}</span></span></button></li>`).join("")}</ul>`; }).join("")}</div>
  </section>`;
  VB = store.get("paradores-vb", null) || [0, 0, MAPA.W, MAPA.H];
  puntosMapa(); gestosMapa();
}
function escalaPx(){ const svg = $("#mapa-svg"); return svg.clientWidth / VB[2]; }
const escalaPunto = () => PREF.letra === "muy" ? 1.25 : 1;
// Paradores que en pantalla quedarían uno encima de otro (centros a menos de dos radios) se juntan en un círculo con su número.
// Al acercar el mapa se separan solos; tocar el círculo acerca el mapa a ese grupo.
let gruposMapa = [];
function agrupar(L, rPx, k){
  const lim = 2 * rPx / k, grupos = [];
  for (const p of L){ const g = grupos.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < lim); g ? g.push(p) : grupos.push([p]); }
  // Segunda pasada: los círculos con número son más grandes que un punto, así que se siguen juntando los que aún se pisarían
  const centro = g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length];
  const radio = g => g.length === 1 ? rPx * 1.2 : radioGrupo(g.length) * escalaPunto();
  for (let cambio = true; cambio;){
    cambio = false;
    for (let i = 0; i < grupos.length && !cambio; i++) for (let j = i + 1; j < grupos.length && !cambio; j++){
      const a = centro(grupos[i]), b = centro(grupos[j]);
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) * k < radio(grupos[i]) + radio(grupos[j])){ grupos[i] = grupos[i].concat(grupos.splice(j, 1)[0]); cambio = true; }
    }
  }
  return grupos;
}
const radioGrupo = n => 14.5 + Math.min(n, 9) * .5;                // radio del círculo con número, en píxeles
function puntosMapa(){
  const svg = $("#mapa-svg"); if (!svg) return;
  svg.setAttribute("viewBox", VB.join(" "));
  const k = escalaPx() || 0.4, ms = escalaPunto();
  const ico = VB[2] <= MAPA.W / 1.5;                              // con el mapa acercado, cada punto lleva el dibujo de su edificio
  const r = (ico ? 11.5 : 8.5) * ms / k, rv = (ico ? 13.5 : 12) * ms / k;
  const orden = P.slice().sort((a, b) => visitado(a) - visitado(b));
  const nombres = VB[2] <= MAPA.W / 2.8;                          // con el mapa muy acercado, se ponen los nombres
  const dentro = p => p.x > VB[0] - 20 && p.x < VB[0] + VB[2] + 20 && p.y > VB[1] - 20 && p.y < VB[1] + VB[3] + 20;
  const px = proxValido();
  gruposMapa = agrupar(orden.filter(p => p.x != null), (ico ? 11.5 : 8.5) * ms, k);          // se juntan los que se pisan (dos radios de distancia)
  const sueltos = [], dibujo = gruposMapa.map(g => {
    if (g.length === 1){ sueltos.push(g[0]); return pintarPunto(g[0]); }
    const cx = g.reduce((t, p) => t + p.x, 0) / g.length, cy = g.reduce((t, p) => t + p.y, 0) / g.length;
    const hechos = g.filter(visitado).length, R = radioGrupo(g.length) * ms / k, fs = 15 * ms / k;
    const bx = cx + R * .74, by = cy - R * .74, br = R * .4;
    const chk = hechos ? `<circle class="bad" cx="${bx}" cy="${by}" r="${br}" style="stroke-width:${1.5 / k}"/><path class="ck" d="M${bx - br * .5} ${by} l${br * .35} ${br * .38} l${br * .65} -${br * .72}" style="stroke-width:${2 / k}"/>` : "";
    return `<g class="m-g${hechos === g.length ? " todo" : ""}${px && g.some(p => p.id === px.id) ? " prox" : ""}" data-n="${g.length}"><circle class="f" cx="${cx}" cy="${cy}" r="${R}" style="stroke-width:${3 / k}"/><circle class="a" cx="${cx}" cy="${cy}" r="${R + 3.5 / k}" style="stroke-width:${1.5 / k}"/><text class="cn" x="${cx}" y="${cy + fs * .36}" font-size="${fs}">${g.length}</text>${chk}</g>`;
  });
  function pintarPunto(p){
    const v = visitado(p), rr = v ? rv : r, s = rr * 0.024, esProx = px && px.id === p.id;
    const cls = `m-p${v ? " v" : ""}${p.abierto ? "" : " n"}${esProx ? " prox" : ""}`, disco = `<circle class="f" cx="${p.x}" cy="${p.y}" r="${rr}" style="stroke-width:${(v ? 1.5 : 2) / k}"/>`;
    const rombo = esProx ? `<path class="px" d="M${p.x} ${p.y - rr * 1.6} L${p.x + rr * 1.6} ${p.y} L${p.x} ${p.y + rr * 1.6} L${p.x - rr * 1.6} ${p.y} Z" style="stroke-width:${3 / k}"/>` : "";
    if (!ico) return `<g class="${cls}">${rombo}${disco}${v ? `<path class="ck" d="M${p.x - rr * .45} ${p.y} l${rr * .3} ${rr * .32} l${rr * .55} -${rr * .6}" style="stroke-width:${2.4 / k}"/>` : ""}</g>`;
    const ic = `<g class="ic" transform="translate(${p.x} ${p.y}) scale(${s}) translate(-60 -63)" style="stroke-width:${(1.7 / k / s).toFixed(2)}">${TIPO_IC[p.tipo] || TIPO_IC.moderno}</g>`;
    const bx = p.x + rr * .74, by = p.y - rr * .74, br = rr * .46;
    const chk = v ? `<circle class="bad" cx="${bx}" cy="${by}" r="${br}" style="stroke-width:${1.5 / k}"/><path class="ck" d="M${bx - br * .5} ${by} l${br * .35} ${br * .38} l${br * .65} -${br * .72}" style="stroke-width:${2 / k}"/>` : "";
    return `<g class="${cls}">${rombo}${disco}${ic}${chk}</g>`;
  }
  $("#m-puntos").innerHTML = dibujo.join("") + (nombres ? sueltos.filter(dentro).map(p => `<text class="m-t" x="${p.x + (visitado(p) ? rv : r) + 3 / k}" y="${p.y + 4.5 / k}" font-size="${13 * ms / k}" stroke-width="${3.5 / k}" aria-hidden="true">${esc(p.nom)}</text>`).join("") : "");
}
function gestosMapa(){
  const caja = $("#mapa-caja"), svg = $("#mapa-svg");
  const pts = new Map(); let mov = 0, pinch = null;
  const aSvg = (cx, cy) => { const b = svg.getBoundingClientRect(); return [VB[0] + (cx - b.left) / b.width * VB[2], VB[1] + (cy - b.top) / b.height * VB[3]]; };
  function limitar(){
    const minW = MAPA.W / 6; VB[2] = Math.min(MAPA.W, Math.max(minW, VB[2])); VB[3] = VB[2] * MAPA.H / MAPA.W;
    VB[0] = Math.min(MAPA.W - VB[2], Math.max(0, VB[0])); VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1]));
    store.set("paradores-vb", VB); puntosMapa();
  }
  function zoom(f, cx, cy){ const [x, y] = cx == null ? [VB[0] + VB[2] / 2, VB[1] + VB[3] / 2] : aSvg(cx, cy);
    const nw = VB[2] / f, nh = nw * MAPA.H / MAPA.W; VB = [x - (x - VB[0]) / f, y - (y - VB[1]) / f, nw, nh]; limitar(); }
  function zona(c){ acercarA(P.filter(p => p.ccaa === c && p.x != null)); }
  function acercarA(L){                                             // acerca el mapa a un grupo de paradores (una comunidad, o los de un círculo con número)
    if (!L.length){ VB = [0, 0, MAPA.W, MAPA.H]; return limitar(); }
    const xs = L.map(p => p.x), ys = L.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const w = Math.max((x1 - x0) * 1.5 + 90, ((y1 - y0) * 1.5 + 90) * MAPA.W / MAPA.H, MAPA.W / 6), h = w * MAPA.H / MAPA.W;
    VB = [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h]; limitar();
  }
  $("#mapa-zona").onchange = e => zona(e.target.value);
  $("#z-mas").onclick = () => zoom(1.6); $("#z-menos").onclick = () => zoom(1 / 1.6); $("#z-todo").onclick = () => { VB = [0, 0, MAPA.W, MAPA.H]; $("#mapa-zona").value = ""; limitar(); };
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); mov = 0;
    if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), vb: VB.slice(), c: aSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)}; } });
  svg.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch){
      const [a, b] = [...pts.values()]; const f = Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d;
      const nw = pinch.vb[2] / f; VB = [pinch.c[0] - (pinch.c[0] - pinch.vb[0]) / f, pinch.c[1] - (pinch.c[1] - pinch.vb[1]) / f, nw, nw * MAPA.H / MAPA.W]; mov = 99; limitar(); return;
    }
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; mov += Math.abs(dx) + Math.abs(dy);
    if (mov > 8){ const k = escalaPx(); VB[0] -= dx / k; VB[1] -= dy / k; limitar(); }
  });
  const fin = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (e.type === "pointerup" && mov <= 8 && pts.size === 0){
      const [x, y] = aSvg(e.clientX, e.clientY), k = escalaPx(), rad = 30 * escalaPunto() / k;
      const cerca = P.map(p => [p, Math.hypot(p.x - x, p.y - y)]).filter(([, d]) => d < rad).sort((a, b) => a[1] - b[1]).map(([p]) => p);
      const grupo = cerca.length ? gruposMapa.find(g => g.length > 1 && g.includes(cerca[0])) : null;
      if (grupo && VB[2] > MAPA.W / 6 * 1.05){ acercarA(grupo); $("#mapa-zona").value = ""; }          // un círculo con número: se acerca el mapa a esos paradores
      else if (cerca.length === 1){ desde = "#mapa"; store.set("paradores-desde", desde); ir("#p/" + cerca[0].id); }
      else if (cerca.length > 1) elegirCerca(cerca.slice(0, 8));
    }
  };
  svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  svg.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, {passive: false});
  addEventListener("resize", puntosMapa);
}
function elegirCerca(L){
  ventana(`<h2>¿Cuál de estos?</h2><p class="sub">En ese sitio hay varios paradores juntos.</p>
    <ul class="lista">${L.map(p => `<li><button type="button" data-ir="#p/${p.id}" data-desde="#mapa" data-cierra><span class="mini">${sello(p)}</span><span><b>${esc(titulo(p))}</b><span>${esc(p.prov)}${visitado(p) ? " · ✓ con sello" : ""}</span></span></button></li>`).join("")}</ul>`, "Paradores cercanos");
}

/* ---------- Ficha ---------- */
function pintarFicha(m, p){
  const v = S.v[p.id], fs = p.fotos;
  m.innerHTML = `<section class="pantalla">
    <h1 class="ficha-tit">${esc(titulo(p))}</h1>
    <p class="sub">${esc(p.prov)}${ccNom(p.ccaa) !== p.prov ? " · " + esc(ccNom(p.ccaa)) : ""}</p>
    <div class="caja caja-sello" id="caja-visita"></div>
    ${fs.length ? `<div class="fotos" id="fotos" tabindex="0" role="group" aria-label="Fotos del parador">${fs.map((f, i) => `<figure><button type="button" class="foto-btn" data-i="${i}" aria-label="Ver la foto ${i + 1} de ${fs.length} a pantalla completa">${imgFoto(f, 960, f.pie ? f.pie : `Foto ${i + 1} de ${fs.length} del ${titulo(p)}`)}</button><figcaption>${credito(f)}</figcaption></figure>`).join("")}</div>
      ${fs.length > 1 ? `<div class="gal-nav"><button type="button" class="btn btn-2 btn-p" id="f-ant">${ico("atras")}Anterior</button><span id="f-cuenta" aria-live="polite">Foto 1 de ${fs.length}</span><button type="button" class="btn btn-2 btn-p" id="f-sig">Siguiente${ico("der")}</button></div>` : `<p class="ayuda" style="margin-top:6px">Toca la foto para verla grande.</p>`}`
      : `<div class="sin-foto"><div>${sello(p, {forzar: false})}<p>Todavía no hay fotos libres de este parador. Puedes ver las suyas en la web de Paradores.</p></div></div>`}
    <dl class="datos"><dt>Edificio</dt><dd>${esc(p.ed)}</dd>
      <dt>${p.abierto ? "Parador desde" : "Apertura"}</dt><dd>${p.abierto ? p.anio : "Aún no ha abierto"}</dd></dl>
    ${p.hist ? `<div class="caja historia"><h2>Su historia</h2><p>${esc(p.hist.t)}</p><p class="ayuda">Resumen de lo que cuenta Paradores de Turismo en <a href="${esc(p.hist.f)}" target="_blank" rel="noopener">su web oficial</a><span class="sr-only"> (se abre fuera de la app)</span>.</p></div>` : ""}
    <div class="caja"><h2>Mis fotos</h2><div id="mis-fotos" class="mis-fotos"></div>
      <label class="btn btn-2 btn-ancho" for="subir-fotos">${ico("foto")}Añadir fotos mías</label>
      <input id="subir-fotos" type="file" accept="image/*" multiple class="sr-only">
      <p class="ayuda">Se guardan solo en este iPhone. Haz de vez en cuando una copia en Ajustes.</p></div>
    <div class="enlaces">
      ${p.abierto && !v ? `<button type="button" class="btn btn-2" id="prox">${etiquetaProx(p)}</button>` : ""}
      <button type="button" class="btn btn-2" id="quiero" aria-pressed="${!!S.quiero[p.id]}">${ico("corazon")}${S.quiero[p.id] ? "✓ En «Quiero ir»" : "Quiero ir"}</button>
      ${p.web ? `<a class="btn btn-3" href="https://paradores.es/es/${p.web}" target="_blank" rel="noopener">${ico("web")}Ver en la web de Paradores<span class="sr-only"> (se abre fuera de la app)</span></a>` : ""}
      <a class="btn btn-3" href="https://maps.apple.com/?q=${encodeURIComponent(titulo(p))}&ll=${p.lat},${p.lon}" target="_blank" rel="noopener">${ico("ruta")}Cómo llegar<span class="sr-only"> (abre Mapas)</span></a>
      <a class="btn btn-3" href="${urlGoogleMaps(p)}" target="_blank" rel="noopener">${ico("ruta")}Ver en Google Maps<span class="sr-only"> (se abre fuera de la app)</span></a>
    </div>
  </section>`;
  cajaVisita(p);
  const pr = $("#prox"); if (pr) pr.onclick = () => ventanaProx(p);
  pintarMisFotos(p);
  galeria(p);
  $("#subir-fotos").onchange = e => subirFotos(p, e.target.files);
  $("#quiero").onclick = () => { if (S.quiero[p.id]) delete S.quiero[p.id]; else S.quiero[p.id] = 1; guardar();
    const b = $("#quiero"); b.setAttribute("aria-pressed", !!S.quiero[p.id]); b.innerHTML = ico("corazon") + (S.quiero[p.id] ? "✓ En «Quiero ir»" : "Quiero ir"); };
}
function galeria(p){
  const g = $("#fotos"); if (!g) return;
  $$(".foto-btn", g).forEach(b => b.onclick = () => verFoto(p, +b.dataset.i));
  const fig = $$("figure", g), n = fig.length;
  const actual = () => { const c = g.getBoundingClientRect(); let mejor = 0, d0 = 1e9;
    fig.forEach((f, i) => { const r = f.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - (c.left + c.width / 2)); if (d < d0){ d0 = d; mejor = i; } }); return mejor; };
  const ver = i => { const f = fig[Math.max(0, Math.min(n - 1, i))]; g.scrollTo({left: f.offsetLeft - (g.clientWidth - f.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };
  const cuenta = $("#f-cuenta"); if (!cuenta) return;
  let t = null;
  g.addEventListener("scroll", () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { cuenta.textContent = `Foto ${actual() + 1} de ${n}`; }); }, {passive: true});
  $("#f-ant").onclick = () => ver(actual() - 1);
  $("#f-sig").onclick = () => ver(actual() + 1);
}
function verFoto(p, i){
  const fs = p.fotos, f = fs[i], n = fs.length;
  ventana(`<h2>${esc(titulo(p))}</h2>
    <img class="foto-grande" src="${fotoSrc(f, 960)}"${f.an ? ` width="${f.an}" height="${f.al}"` : ""} data-wk="${fotoUrl(f, 960)}" alt="${esc(f.pie ? f.pie : `Foto ${i + 1} de ${n} del ${titulo(p)}`)}" crossorigin="anonymous" onerror="fotoFalla(this)">
    <p class="q-cred">${credito(f)}</p>
    <div class="gal-nav">${n > 1 ? `<button type="button" class="btn btn-2 btn-p" id="v-ant">${ico("atras")}Anterior</button><span>Foto ${i + 1} de ${n}</span><button type="button" class="btn btn-2 btn-p" id="v-sig">Siguiente${ico("der")}</button>` : ""}</div>
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Cerrar</button></div>`, "Foto a pantalla completa");
  if (n > 1){ $("#v-ant").onclick = () => verFoto(p, (i + n - 1) % n); $("#v-sig").onclick = () => verFoto(p, (i + 1) % n); }
}
function cajaVisita(p){
  const c = $("#caja-visita"), v = S.v[p.id];
  if (!p.abierto && !v){ c.innerHTML = `<h2>Mi sello</h2><p>Este parador todavía no ha abierto. Cuando abra, podrás poner aquí tu sello.</p>`; return; }
  if (!v){
    c.innerHTML = `<h2>Mi sello</h2>
      <button type="button" class="btn btn-1 btn-ancho" id="poner">⭐ He estado aquí</button>`;
    $("#poner").onclick = () => sellarFicha(p);
    return;
  }
  c.innerHTML = `<h2>Mi sello</h2><div class="visita">${sello(p, {w: 960, tinta: true})}<div>
      <p><b>${v.f ? "Fui en " + esc(fechaTexto(v.f)) : "✓ He estado aquí"}</b></p>
      ${v.con ? `<p>Con ${esc(v.con)}</p>` : ""}</div></div>
    ${v.nota ? `<p class="nota">«${esc(v.nota)}»</p>` : ""}
    ${v.rin ? `<p><b>Mi rincón favorito:</b> ${esc(v.rin)}</p>` : ""}${v.plato ? `<p><b>Lo mejor que comí:</b> ${esc(v.plato)}</p>` : ""}
    <div class="acciones"><button type="button" class="btn btn-2" id="editar">${v.f || v.con || v.nota || v.rin || v.plato ? "Cambiar lo apuntado" : "Apuntar cuándo y con quién"}</button><button type="button" class="btn btn-2" id="top5">${ico("trofeo")}${etiquetaTop(p)}</button>
      <button type="button" class="btn btn-3" id="quitar-sello">↩ Quitar el sello</button></div>`;
  $("#editar").onclick = () => formVisita(p);
  $("#quitar-sello").onclick = () => quitarSelloFicha(p);
  $("#top5").onclick = () => ventanaTop(p);
}
// Desde la ficha, «He estado aquí» pone el sello al momento (sin ventana). La fecha y lo demás se apuntan después, si se quiere.
function sellarFicha(p){
  if (S.v[p.id]) return;
  const antes = medallasAhora();
  S.v[p.id] = {f: "", con: "", nota: "", rin: "", plato: "", t: Date.now()};
  guardar(); render();
  estampar(p, nuevasMedallas(antes), () => {
    delete S.v[p.id]; guardar(); if (ruta() === "#p/" + p.id) render();
    aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`);
  });
}
function quitarSelloFicha(p){
  const viejo = S.v[p.id]; if (!viejo) return;
  const quitar = () => { delete S.v[p.id]; guardar(); cerrarVentana(true); render();
    aviso(`Sello quitado de ${p.nom}. Llevas ${nVisitados()} de ${TOTAL}.`, () => { S.v[p.id] = viejo; guardar(); if (ruta() === "#p/" + p.id) render(); aviso(`Sello recuperado en ${p.nom}.`); }); };
  if (!(viejo.f || viejo.con || viejo.nota || viejo.rin || viejo.plato)) return quitar();
  ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
  $("#si-quitar").onclick = quitar;
}
function formVisita(p){
  const v = S.v[p.id] || {}, [a, mm] = (v.f || "").split("-");
  const hoy = new Date().getFullYear();
  const anios = []; for (let y = hoy; y >= 1940; y--) anios.push(y);
  const conAntes = [...new Set(Object.values(S.v).map(x => x.con).filter(Boolean))];
  ventana(`<h2>${v.t ? "Cambiar lo apuntado" : "Poner el sello"}</h2><p class="sub">${esc(titulo(p))}</p>
    <form id="f-visita">
      <div class="dos">
        <label class="campo"><span>Año</span><select id="fv-a"><option value="">No sé</option>${anios.map(y => `<option ${String(y) === a ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        <label class="campo"><span>Mes</span><select id="fv-m"><option value="">—</option>${MESES.map((x, i) => `<option value="${String(i + 1).padStart(2, "0")}" ${mm && +mm === i + 1 ? "selected" : ""}>${x}</option>`).join("")}</select></label>
      </div>
      <label class="campo"><span>¿Con quién fuiste?</span><input id="fv-con" list="fv-con-l" value="${esc(v.con || "")}" placeholder="Por ejemplo: con Juan" autocomplete="off">
        <datalist id="fv-con-l">${conAntes.map(x => `<option value="${esc(x)}">`).join("")}</datalist></label>
      <label class="campo"><span>¿Qué recuerdas?</span><textarea id="fv-nota" placeholder="La habitación, una comida, un paseo…">${esc(v.nota || "")}</textarea></label>
      <label class="campo"><span>Mi rincón favorito</span><input id="fv-rin" value="${esc(v.rin || "")}" maxlength="120" placeholder="El patio, la terraza, la biblioteca…" autocomplete="off"></label>
      <label class="campo"><span>Lo mejor que comí</span><input id="fv-plato" value="${esc(v.plato || "")}" maxlength="120" placeholder="Un plato que recuerdes" autocomplete="off"></label>
      <p class="ayuda">Todo es opcional. Lo puedes cambiar cuando quieras.</p>
      <div class="acciones"><button type="submit" class="btn btn-1">${v.t ? "Guardar" : "⭐ Poner el sello"}</button>
        ${v.t ? `<button type="button" class="btn btn-3" id="fv-quitar">Quitar el sello</button>` : ""}</div>
    </form>`, v.t ? "Cambiar lo apuntado" : "Poner el sello");
  $("#f-visita").onsubmit = e => {
    e.preventDefault();
    const an = $("#fv-a").value, me = $("#fv-m").value;
    const nuevo = !S.v[p.id], antes = nuevo ? medallasAhora() : null;
    S.v[p.id] = {f: an ? (me ? an + "-" + me : an) : "", con: $("#fv-con").value.trim(), nota: $("#fv-nota").value.trim(), rin: $("#fv-rin").value.trim(), plato: $("#fv-plato").value.trim(), t: v.t || Date.now()};
    guardar(); cerrarVentana(); cajaVisita(p);
    if (nuevo) estampar(p, nuevasMedallas(antes));
  };
  const q = $("#fv-quitar");
  if (q) q.onclick = () => {
    ventana(`<h2>¿Quitar el sello?</h2><p>Se borrará lo apuntado del ${esc(titulo(p))} (fecha, con quién y recuerdos). Tus fotos no se borran.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="si-quitar">Sí, quitar el sello</button><button type="button" class="btn btn-2" data-cierra>No, dejarlo</button></div>`, "Quitar el sello");
    $("#si-quitar").onclick = () => { const viejo = S.v[p.id]; delete S.v[p.id]; guardar(); cerrarVentana(); render();
      aviso("Sello quitado.", () => { S.v[p.id] = viejo; guardar(); if (ruta() === "#p/" + p.id) render(); aviso(`Sello recuperado en ${p.nom}.`); }); };
  };
}
function estampar(p, nuevas = [], deshacer){
  const n = nVisitados(), reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frase = n >= TOTAL ? "¡Los tienes todos!" : n === 1 ? "¡Tu primer sello!" : n % 10 === 0 ? `¡Ya son ${n} paradores!` : `Llevas ${n} de ${TOTAL}`;
  const d = document.createElement("div"); d.className = "estampa"; d.innerHTML = `<div class="est-c">${sello(p, {w: 960, tinta: true})}<p>${esc(frase)}</p>${nuevas.length ? `<p class="est-med">🏅 Nueva medalla: ${esc(nuevas.join(" y "))}</p>` : ""}</div>`; d.setAttribute("aria-hidden", "true");
  document.body.appendChild(d);
  aviso(`¡Sello puesto! Ya llevas ${n} de ${TOTAL}.` + (nuevas.length ? ` 🏅 Nueva medalla: ${nuevas.join(" y ")}.` : ""), deshacer);
  if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
  setTimeout(() => d.remove(), (reducido ? 1300 : 1900) + (nuevas.length ? 900 : 0));
}

/* ---------- Mis fotos (IndexedDB, solo en este aparato) ---------- */
let dbP = null;
function db(){
  if (dbP) return dbP;
  dbP = new Promise((ok, ko) => { const r = indexedDB.open("paradores", 1);
    r.onupgradeneeded = () => { const s = r.result.createObjectStore("fotos", {keyPath: "k", autoIncrement: true}); s.createIndex("pid", "pid"); };
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  return dbP;
}
async function fotosDe(pid){ const d = await db(); return new Promise(ok => { const r = d.transaction("fotos").objectStore("fotos").index("pid").getAll(pid); r.onsuccess = () => ok(r.result || []); r.onerror = () => ok([]); }); }
async function todasFotos(){ const d = await db(); return new Promise(ok => { const r = d.transaction("fotos").objectStore("fotos").getAll(); r.onsuccess = () => ok(r.result || []); r.onerror = () => ok([]); }); }
async function ponerFoto(o){ const d = await db(); return new Promise((ok, ko) => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").add(o); t.oncomplete = ok; t.onerror = () => ko(t.error); }); }
async function borrarFoto(k){ const d = await db(); return new Promise(ok => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").delete(k); t.oncomplete = ok; }); }
async function borrarTodasFotos(){ const d = await db(); return new Promise(ok => { const t = d.transaction("fotos", "readwrite"); t.objectStore("fotos").clear(); t.oncomplete = ok; }); }
async function reducir(file){
  let bmp; try { bmp = await createImageBitmap(file, {imageOrientation: "from-image"}); } catch(e){ bmp = await createImageBitmap(file); }
  try {
    for (const lado of [1600, 1200, 800]){                 // si el iPhone no puede con 1600, prueba más pequeño
      const k = Math.min(1, lado / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
      const g = c.getContext("2d"); if (!g) continue;
      g.drawImage(bmp, 0, 0, c.width, c.height);
      const b = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.85));
      c.width = c.height = 1;                                // libera memoria
      if (b && b.size > 0) return b;
    }
  } finally { if (bmp.close) bmp.close(); }
  throw new Error("No se pudo reducir la foto");
}
let subiendo = false, copiando = false;
async function subirFotos(p, files){
  if (!files || !files.length) return;
  subiendo = true; aviso("Guardando fotos…");
  let n = 0, mal = 0;
  try {
    for (const f of files){ try { const b = await reducir(f); await ponerFoto({pid: p.id, b, fecha: Date.now()}); n++; } catch(e){ mal++; } }
  } finally { subiendo = false; }
  aviso(!n ? "No se ha podido guardar la foto." : (n === 1 ? "Foto guardada." : n + " fotos guardadas.") + (mal ? ` ${mal} no se ${mal === 1 ? "pudo" : "pudieron"} guardar.` : ""));
  $("#subir-fotos").value = ""; pintarMisFotos(p);
}
const urls = [];
async function pintarMisFotos(p){
  const c = $("#mis-fotos"); if (!c) return;
  urls.splice(0).forEach(u => URL.revokeObjectURL(u));
  const todas = await fotosDe(p.id), L = todas.filter(f => f.b instanceof Blob && f.b.size > 0);
  todas.filter(f => !L.includes(f)).forEach(f => borrarFoto(f.k));   // una foto estropeada no debe romper la galería
  if (!L.length){ c.innerHTML = `<p class="ayuda" style="grid-column:1/-1">Aún no has añadido fotos tuyas de este parador.</p>`; return; }
  c.innerHTML = L.map((f, i) => { const u = URL.createObjectURL(f.b); urls.push(u); return `<button type="button" data-k="${f.k}" aria-label="Ver tu foto ${i + 1}"><img src="${u}" alt=""></button>`; }).join("");
  $$("button", c).forEach((b, i) => b.onclick = () => {
    ventana(`<h2>Tu foto</h2><img class="foto-grande" src="${urls[i]}" alt="Tu foto ${i + 1} del ${esc(titulo(p))}">
      <div class="acciones"><button type="button" class="btn btn-2" data-cierra>Cerrar</button><button type="button" class="btn btn-3" id="borra-foto">Borrar esta foto</button></div>`, "Tu foto");
    $("#borra-foto").onclick = async () => { await borrarFoto(+b.dataset.k); cerrarVentana(); aviso("Foto borrada."); pintarMisFotos(p); };
  });
}

/* ---------- Ventanas ---------- */
let focoAntes = null;
function ventana(html, etiqueta){
  cerrarVentana(true);
  focoAntes = document.activeElement;
  const d = document.createElement("div"); d.className = "dlg"; d.id = "dlg";
  d.innerHTML = `<div class="dlg-c" role="dialog" aria-modal="true" aria-label="${esc(etiqueta || "Ventana")}"><button type="button" class="dlg-x" data-cierra aria-label="Cerrar">✕</button>${html}</div>`;
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cierra]")) cerrarVentana(); });
  document.body.appendChild(d);
  document.body.style.overflow = "hidden";
  const c = $(".dlg-c", d), primero = c.querySelector("h2");
  if (primero){ primero.tabIndex = -1; primero.focus(); }
  // arrastrar hacia abajo para cerrar
  let y0 = null;
  c.addEventListener("touchstart", e => { y0 = c.scrollTop <= 0 ? e.touches[0].clientY : null; }, {passive: true});
  c.addEventListener("touchend", e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) cerrarVentana(); y0 = null; }, {passive: true});
  return d;
}
function cerrarVentana(sinFoco){
  const d = $("#dlg"); if (!d) return;
  d.remove(); document.body.style.overflow = "";
  if (!sinFoco && focoAntes && focoAntes.isConnected) focoAntes.focus();
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#dlg")) cerrarVentana();
  if (e.key === "Tab" && $("#dlg")){ const f = $$('#dlg button, #dlg a[href], #dlg input, #dlg select, #dlg textarea, #dlg [tabindex="0"]').filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); } }
});
let tAviso = null;
// Aviso breve abajo. Con «deshacer», lleva un botón «Deshacer» y dura más (8 s) para que dé tiempo a tocarlo.
function aviso(t, deshacer){
  const a = $("#aviso-vivo"); a.textContent = ""; a.hidden = false; clearTimeout(tAviso);
  const s = document.createElement("span"); s.className = "aviso-t"; s.textContent = t; a.appendChild(s);
  if (deshacer){
    const b = document.createElement("button"); b.type = "button"; b.className = "ik-nueva-si"; b.id = "aviso-deshacer"; b.textContent = "Deshacer";
    b.setAttribute("aria-label", "Deshacer el último cambio");
    b.onclick = () => { clearTimeout(tAviso); a.hidden = true; deshacer(); };
    a.appendChild(b);
  }
  tAviso = setTimeout(() => a.hidden = true, deshacer ? 8000 : 3500);
}

/* ---------- Juegos ---------- */
const JUEGOS = {
  foto: {nombre: "¿Qué parador es?", desc: "Mira la foto y elige su nombre", ic: "foto"},
  detalle: {nombre: "Un detalle", desc: "Adivina el parador por un trozo de su foto", ic: "lupa"},
  antes: {nombre: "¿Qué era antes?", desc: "Castillo, convento, palacio… ¿qué era el edificio?", ic: "castillo"},
  donde: {nombre: "¿Dónde está?", desc: "Adivina la provincia de cada parador", ic: "pin"},
  recuerdos: {nombre: "¿Te acuerdas?", desc: "Preguntas sobre tus propios viajes", ic: "corazon"},
  parejas: {nombre: "Parejas", desc: "Junta cada foto con su nombre", ic: "cartas"},
  sopa: {nombre: "Sopa de letras", desc: "Encuentra los nombres escondidos entre las letras", ic: "letras"}
};
function preguntasRecuerdos(){
  const vis = Object.keys(S.v).filter(id => PID[id]).map(id => PID[id]);
  const Q = [];
  const noVis = ABIERTOS.filter(p => !visitado(p));
  for (const p of barajar(vis).slice(0, 4)){
    if (noVis.length >= 3) Q.push({t: "¿En cuál de estos paradores has estado?", ok: titulo(p), op: [titulo(p), ...barajar(noVis).slice(0, 3).map(titulo)], sub: "Solo uno tiene tu sello.", pid: p.id});
  }
  for (const p of vis){
    const a = anioDe(S.v[p.id]);
    if (a){ const otros = barajar([-6, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(d => a + d).filter(y => y <= new Date().getFullYear() && y >= p.anio)).slice(0, 3);
      if (otros.length >= 2) Q.push({t: `¿En qué año fuiste al ${titulo(p)}?`, ok: String(a), op: [String(a), ...otros.map(String)], pid: p.id}); }
  }
  const cons = [...new Set(vis.map(p => S.v[p.id].con).filter(Boolean))];
  if (cons.length >= 2) for (const p of vis.filter(p => S.v[p.id].con)){
    Q.push({t: `¿Con quién fuiste al ${titulo(p)}?`, ok: S.v[p.id].con, op: [S.v[p.id].con, ...barajar(cons.filter(c => c !== S.v[p.id].con)).slice(0, 3)], pid: p.id});
  }
  const fech = vis.filter(p => S.v[p.id].f), vistas = new Set();
  let nAntes = 0;
  for (let i = 0; i < 16 && nAntes < 4 && fech.length >= 2; i++){
    const [x, y] = barajar(fech), fx = S.v[x.id].f, fy = S.v[y.id].f, k = [x.id, y.id].sort().join("|");
    if (vistas.has(k)) continue; vistas.add(k);
    // el orden está claro si son años distintos o, en el mismo año, los dos tienen mes y es distinto
    const claro = fx.slice(0, 4) !== fy.slice(0, 4) || (fx.length === 7 && fy.length === 7 && fx !== fy);
    if (!claro) continue;
    const pri = fx < fy ? x : y; nAntes++;
    Q.push({t: "¿A cuál de estos dos fuiste antes?", ok: titulo(pri), op: [titulo(x), titulo(y)], pid: pri.id});
  }
  return barajar(Q).slice(0, 10).map(q => Object.assign(q, {op: barajar([...new Set(q.op)])}));
}
function pintarJugar(m){
  const nsellos = Object.keys(S.v).filter(id => PID[id]).length;
  m.innerHTML = `<section class="pantalla"><h1>Jugar</h1><p class="sub">Sin prisas: no hay reloj. Elige un juego.</p>
    <div class="juegos">${Object.entries(JUEGOS).map(([k, j]) => {
      const bloq = k === "recuerdos" && nsellos < 3, falta = 3 - nsellos;
      const rec = S.rec[k];
      return `<button type="button" class="juego-card" data-ir="#juego/${k}" ${bloq ? 'aria-disabled="true"' : ""}><span class="jc-ic">${ico(j.ic)}</span><span><b>${j.nombre}</b><span>${bloq ? `Te ${falta === 1 ? "falta 1 sello" : "faltan " + falta + " sellos"} para jugar a este. Cuantos más datos apuntes (fecha, con quién fuiste), mejores preguntas.` : j.desc}</span>${rec ? `<span>Tu mejor resultado: ${esc(rec)}</span>` : ""}</span></button>${bloq ? `<button type="button" class="btn btn-1 btn-ancho" id="j-poner">⭐ Poner sellos</button>` : ""}`;
    }).join("")}</div></section>`;
  $$('.juego-card[aria-disabled="true"]', m).forEach(b => b.addEventListener("click", e => { e.stopImmediatePropagation(); aviso("Primero pon al menos 3 sellos en tu pasaporte."); }, true));
  const jp = $("#j-poner"); if (jp) jp.onclick = () => { modoMarcar = true; ir("#pasaporte"); };
}
function preguntasFoto(){
  const pool = barajar(ABIERTOS.filter(p => fotosDel(p).length));
  return pool.slice(0, 10).map(p => {
    const misma = barajar(pool.filter(o => o !== p && o.ccaa === p.ccaa)).slice(0, 1);
    const otros = barajar(pool.filter(o => o !== p && !misma.includes(o))).slice(0, 3 - misma.length);
    const f = barajar(fotosDel(p))[0];
    return {t: "¿Cuál es este parador?", foto: f, ok: titulo(p), op: barajar([p, ...misma, ...otros].map(titulo)), pid: p.id};
  });
}
function preguntasDonde(){
  const provs = [...new Set(ABIERTOS.map(p => p.prov))];
  const pool = barajar(ABIERTOS.filter(p => !norm(p.nom).includes(norm(p.prov)) && !norm(p.prov).includes(norm(p.nom))));
  return pool.slice(0, 10).map(p => ({t: `¿En qué provincia está el ${titulo(p)}?`, ok: p.prov, op: barajar([p.prov, ...barajar(provs.filter(x => x !== p.prov)).slice(0, 3)]), pid: p.id}));
}
// Lo que era el edificio antes de ser parador (el tipo sale de los datos de cada parador)
const ANTES = {castillo: "Un castillo", palacio: "Un palacio", convento: "Un convento o monasterio", monasterio: "Un convento o monasterio", casona: "Una casona o pazo", pazo: "Una casona o pazo", hospital: "Un hospital", molino: "Un molino", moderno: "Ninguno: es un edificio nuevo"};
function preguntasAntes(){
  const cats = [...new Set(Object.values(ANTES))], pool = ABIERTOS.filter(p => ANTES[p.tipo] && fotosDel(p).length);
  const viejos = barajar(pool.filter(p => p.tipo !== "moderno")).slice(0, 7), nuevos = barajar(pool.filter(p => p.tipo === "moderno")).slice(0, 3);
  return barajar([...viejos, ...nuevos]).map(p => { const ok = ANTES[p.tipo];
    return {t: `¿Qué era el ${titulo(p)} antes de ser parador?`, foto: barajar(fotosDel(p))[0], ok, op: barajar([ok, ...barajar(cats.filter(c => c !== ok)).slice(0, 3)]), exp: titulo(p) + ": " + p.ed + ".", pid: p.id}; });
}
const puntoZoom = () => ({x: 15 + Math.random() * 70, y: 20 + Math.random() * 60});
function preguntasDetalle(){ return preguntasFoto().map(q => Object.assign(q, {t: "¿De qué parador es este detalle?", zoom: puntoZoom()})); }
const GEN_FOTO = {foto: () => preguntasFoto(), detalle: () => preguntasDetalle(), antes: () => preguntasAntes()};
// Sin conexión, los juegos de fotos usan solo las fotos que ya están guardadas en el iPhone
async function preguntasSinConexion(k, cuantas){
  const vistos = new Set(), L = [];
  for (let i = 0; i < 12 && L.length < 60; i++) for (const q of GEN_FOTO[k]()) if (!vistos.has(q.pid)){ vistos.add(q.pid); L.push(q); }
  const ok = await Promise.all(L.map(q => fotoGuardada(q.foto, 960)));
  return L.filter((q, i) => ok[i]).slice(0, cuantas);
}
function sinFotosHTML(nombre){
  return `<section class="pantalla"><h1>${nombre}</h1><p>Ahora no hay conexión a internet y este juego necesita fotos que todavía no están guardadas en el iPhone.</p>
    <p>Mientras tanto puedes jugar a «¿Dónde está?», «¿Te acuerdas?» o a la sopa de letras, que funcionan sin internet.</p>
    <div class="acciones"><button type="button" class="btn btn-1" data-ir="#jugar">Otros juegos</button></div></section>`;
}
// Si la foto de una pregunta no carga (y aún no se ha contestado), se cambia por otra pregunta, hasta 3 veces
document.addEventListener("foto-falla", e => {
  const J = juegoActivo, el = e.detail;
  if (!J || !J.Q || !GEN_FOTO[J.k] || J.respondida || !el.classList.contains("q-foto")) return;
  if ((J.cambios = (J.cambios || 0) + 1) > 3) return;
  const usados = new Set(J.Q.map(q => q.pid)), nueva = GEN_FOTO[J.k]().find(q => !usados.has(q.pid));
  if (!nueva) return;
  J.Q[J.i] = nueva; pregunta($("#main"));
});
function empezarJuego(m, k){
  if (!JUEGOS[k]) return ir("#jugar");
  if (k === "parejas") return jugarParejas(m);
  if (k === "sopa") return jugarSopa(m);
  if (GEN_FOTO[k] && navigator.onLine === false){
    m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[k].nombre}</h1><p>Preparando las preguntas…</p></section>`;
    preguntasSinConexion(k, 10).then(Q => { if (ruta() !== "#juego/" + k) return;
      if (Q.length < 3){ m.innerHTML = sinFotosHTML(JUEGOS[k].nombre); return; }
      juegoActivo = {k, Q, i: 0, bien: 0, hecho: false, respondida: false}; pregunta(m); });
    return;
  }
  const Q = k === "foto" ? preguntasFoto() : k === "detalle" ? preguntasDetalle() : k === "antes" ? preguntasAntes() : k === "donde" ? preguntasDonde() : preguntasRecuerdos();
  if (k === "recuerdos" && Q.length < 3){ m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[k].nombre}</h1><p>Para este juego hacen falta al menos 3 sellos en tu pasaporte, mejor con la fecha y con quién fuiste.</p><button type="button" class="btn btn-1 btn-ancho" id="j-poner">⭐ Poner sellos</button></section>`; $("#j-poner").onclick = () => { modoMarcar = true; ir("#pasaporte"); }; return; }
  juegoActivo = {k, Q, i: 0, bien: 0, hecho: false, respondida: false};
  pregunta(m);
}
function pregunta(m){
  const J = juegoActivo, q = J.Q[J.i];
  m.innerHTML = `<section class="pantalla"><h1>${JUEGOS[J.k].nombre}</h1>
    <div class="marcador"><span>Pregunta ${J.i + 1} de ${J.Q.length}</span><span>✓ ${J.bien} bien</span></div>
    ${q.foto ? `${q.zoom ? `<div class="detalle" id="detalle" style="--zx:${q.zoom.x.toFixed(0)}%;--zy:${q.zoom.y.toFixed(0)}%">${imgFoto(q.foto, 960, "Un trozo ampliado de la foto de un parador", "q-foto")}</div><div class="acciones" id="otro-caja"><button type="button" class="btn btn-2" id="otro-trozo">Ver otro trozo</button></div>` : imgFoto(q.foto, 960, "Foto del parador que hay que adivinar", "q-foto")}<p class="q-cred">Foto: ${esc(q.foto.aut)} · ${esc(q.foto.lic)} (Wikimedia Commons)</p>` : ""}
    <p class="pregunta" id="enunciado">${esc(q.t)}</p>${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ""}
    <div class="respuestas" role="group" aria-labelledby="enunciado">${q.op.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></section>`;
  $$(".respuestas button", m).forEach(b => b.onclick = () => responder(m, b));
  const ot = $("#otro-trozo");
  if (ot) ot.onclick = () => { q.zoom = puntoZoom(); const d = $("#detalle"); d.style.setProperty("--zx", q.zoom.x.toFixed(0) + "%"); d.style.setProperty("--zy", q.zoom.y.toFixed(0) + "%"); };
}
function responder(m, b){
  const J = juegoActivo, q = J.Q[J.i]; if (J.respondida) return; J.respondida = true;
  const ok = b.dataset.o === q.ok; if (ok) J.bien++;
  $$(".respuestas button", m).forEach(x => { x.disabled = true;
    if (x.dataset.o === q.ok){ x.classList.add("ok"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✓</span><span class="sr-only"> (correcta)</span>'); }
    else if (x === b){ x.classList.add("ko"); x.insertAdjacentHTML("beforeend", '<span class="marca-r" aria-hidden="true">✗</span><span class="sr-only"> (tu respuesta)</span>'); }
    else x.classList.add("apaga"); });
  const ultima = J.i === J.Q.length - 1;
  const dt = $("#detalle");
  if (dt){ dt.classList.add("entera"); const im = $("img", dt); if (im) im.alt = "Foto completa del parador"; const oc = $("#otro-caja"); if (oc) oc.hidden = true; }
  $("#fb").innerHTML = `<div class="fb ${ok ? "ok" : "ko"}">${ok ? "✓ ¡Muy bien!" : "✗ Casi. Era: " + esc(q.ok)}${q.exp ? `<span class="fb-exp">${esc(q.exp)}</span>` : ""}</div>
    <div class="acciones"><button type="button" class="btn btn-1" id="sig">${ultima ? "Ver el resultado" : "Siguiente pregunta ›"}</button>
    ${q.pid ? `<button type="button" class="btn btn-2" data-ir="#p/${q.pid}" data-desde="#jugar">Ver este parador</button>` : ""}</div>`;
  $(".marcador span:last-child", m).textContent = "✓ " + J.bien + " bien";
  $("#sig").onclick = () => { if (ultima) finJuego(m); else { J.i++; J.respondida = false; pregunta(m); $("h1", m).focus(); } };
  $("#sig").focus({preventScroll: false});
}
function finJuego(m){
  const J = juegoActivo; J.hecho = true;
  const txt = `${J.bien} de ${J.Q.length}`;
  const prev = S.rec[J.k], mejor = !prev || J.bien > +prev.split(" ")[0];
  if (mejor){ S.rec[J.k] = txt; guardar(); }
  const frase = J.bien === J.Q.length ? "¡Perfecto! Todas bien." : J.bien >= J.Q.length * .7 ? "¡Muy bien! Sabes mucho de paradores." : J.bien >= J.Q.length * .4 ? "¡Bien! Cada vez te saldrá mejor." : "Lo importante es jugar. ¡Otra vez!";
  m.innerHTML = `<section class="pantalla final"><h1>${JUEGOS[J.k].nombre}</h1>
    <p class="grande">${txt}</p><p>${frase}${mejor && prev ? " ¡Es tu mejor resultado!" : ""}</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div></section>`;
  $("#otra").onclick = () => empezarJuego(m, J.k);
}
async function jugarParejas(m){
  const vis = ABIERTOS.filter(p => visitado(p) && fotosDel(p).length);
  let base = vis.length >= 6 ? barajar(vis) : barajar(ABIERTOS.filter(p => fotosDel(p).length));
  if (navigator.onLine === false){
    m.innerHTML = `<section class="pantalla"><h1>Parejas</h1><p>Preparando las cartas…</p></section>`;
    const todos = barajar([...new Set([...base, ...ABIERTOS.filter(p => fotosDel(p).length)])]);
    const ok = await Promise.all(todos.map(p => fotoGuardada(fotosDel(p)[0], 500)));
    base = todos.filter((p, i) => ok[i]);
    if (ruta() !== "#juego/parejas") return;
    if (base.length < 6){ m.innerHTML = sinFotosHTML("Parejas"); return; }
  }
  const L = base.slice(0, 6);
  const cartas = barajar(L.flatMap(p => [{p, tipo: "f", f: fotosDel(p)[0]}, {p, tipo: "n"}]));
  juegoActivo = {k: "parejas", hecho: false, abiertas: [], hechas: 0, intentos: 0, empezado: false};
  m.innerHTML = `<section class="pantalla"><h1>Parejas</h1>
    <p class="sub">Toca dos cartas: una foto y un nombre. Si son del mismo parador, se quedan boca arriba.</p>
    <div class="marcador"><span id="pj-int">Intentos: 0</span><span id="pj-hechas">0 de 6 parejas</span></div>
    <div class="parejas">${cartas.map((c, i) => `<button type="button" class="carta" data-i="${i}" aria-label="Carta ${i + 1}, boca abajo"><svg class="dorso" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="3"/><circle cx="60" cy="60" r="40" fill="none" stroke="#fff" stroke-width="1.2"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${TIPO_IC.castillo}</g></svg></button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div>
    <p class="q-cred">Las fotos son de Paradores de Turismo de España y de otros autores, con licencia libre (CC BY-SA), de Wikimedia Commons. Los autores están en Ajustes, en «Fotos y fuentes».</p></section>`;
  const J = juegoActivo; let bloq = false;
  const cara = (b, c) => { b.classList.add("abierta"); b.innerHTML = c.tipo === "f" ? `<img src="${fotoSrc(c.f, 500)}" data-wk="${fotoUrl(c.f, 500)}" alt="" crossorigin="anonymous" onerror="fotoFalla(this)">` : `<span class="cn">${esc(c.p.nom)}</span>`;
    b.setAttribute("aria-label", c.tipo === "f" ? `Foto del ${titulo(c.p)}` : titulo(c.p)); };
  const dorsoHTML = $(".carta").innerHTML;
  $$(".carta", m).forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains("abierta") || b.classList.contains("hecha")) return;
    J.empezado = true;
    const c = cartas[+b.dataset.i]; cara(b, c); J.abiertas.push(b);
    if (J.abiertas.length < 2) return;
    J.intentos++; $("#pj-int").textContent = "Intentos: " + J.intentos;
    const [x, y] = J.abiertas, cx = cartas[+x.dataset.i], cy = cartas[+y.dataset.i];
    if (cx.p === cy.p && cx.tipo !== cy.tipo){
      [x, y].forEach(z => { z.classList.add("hecha"); z.setAttribute("aria-label", z.getAttribute("aria-label") + ", pareja hecha"); });
      J.abiertas = []; J.hechas++; $("#pj-hechas").textContent = J.hechas + " de 6 parejas";
      $("#fb").innerHTML = `<div class="fb ok">✓ ¡Pareja! ${esc(titulo(cx.p))}</div>`;
      if (J.hechas === 6){
        J.hecho = true;
        const prev = S.rec.parejas, mejor = !prev || J.intentos < +prev.split(" ")[0];
        if (mejor){ S.rec.parejas = J.intentos + " intentos"; guardar(); }
        $("#fb").innerHTML = `<div class="fb ok">✓ ¡Todas las parejas en ${J.intentos} intentos!${mejor && prev ? " Es tu mejor resultado." : ""}</div>
          <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div>`;
        $("#otra").onclick = () => jugarParejas(m);
      }
    } else {
      bloq = true;
      $("#fb").innerHTML = `<div class="fb ko">✗ No son pareja. Se darán la vuelta solas.</div>`;
      setTimeout(() => { [x, y].forEach(z => { z.classList.remove("abierta"); z.innerHTML = dorsoHTML; z.setAttribute("aria-label", `Carta ${+z.dataset.i + 1}, boca abajo`); }); J.abiertas = []; bloq = false; }, 1600);
    }
  });
}
// ---- Sopa de letras: 7 × 7 (casillas de 44 px como mínimo), seis nombres de paradores de 4 a 6 letras, repartidos en horizontal, vertical y diagonal
// (siempre de izquierda a derecha o de arriba abajo). Como mucho 3 en la misma dirección y al menos 1 en diagonal,
// y nunca una palabra que ocupe toda una fila o columna: así hay que buscar de verdad.
const SOPA_N = 7, SOPA_DIR = [[0, 1], [1, 0], [1, 1]], SOPA_NO = /^(SANTO|SANTA|CASA|COSTA|CRUZ|DEL)$/;
function palabrasSopa(){
  const M = new Map();
  for (const p of ABIERTOS) for (const w of p.nom.split(/[\s\-]+/)){
    const x = norm(w).toUpperCase();
    if (/^[A-Z]{4,6}$/.test(x) && !SOPA_NO.test(x) && !M.has(x)) M.set(x, p);
  }
  return M;
}
function generarSopa(){
  const M = palabrasSopa(), N = SOPA_N;
  for (let intento = 0; intento < 300; intento++){
    const G = Array.from({length: N}, () => Array(N).fill("")), pon = [], usadas = [0, 0, 0];
    // Una diagonal primero (si no, casi nunca cabe al final); luego las demás direcciones al azar
    const orden = [2, ...barajar([0, 1, 0, 1, 2, 0, 1])];
    for (const w of barajar([...M.keys()])){
      if (pon.length === 6) break;
      if (pon.some(q => q.w.includes(w) || w.includes(q.w))) continue;
      const d = orden[pon.length], [dr, dc] = SOPA_DIR[d];
      if (usadas[d] >= 3) continue;
      const sitios = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++){
        const r2 = r + dr * (w.length - 1), c2 = c + dc * (w.length - 1);
        if (r2 >= N || c2 >= N) continue;
        let bien = true, cruza = 0;
        for (let i = 0; i < w.length && bien; i++){ const x = G[r + dr * i][c + dc * i]; if (x && x !== w[i]) bien = false; else if (x) cruza++; }
        if (bien && cruza < w.length) sitios.push([r, c]);
      }
      if (!sitios.length) continue;
      const [r, c] = sitios[Math.floor(Math.random() * sitios.length)], cel = [];
      for (let i = 0; i < w.length; i++){ G[r + dr * i][c + dc * i] = w[i]; cel.push([r + dr * i, c + dc * i]); }
      pon.push({w, p: M.get(w), cel}); usadas[d]++;
    }
    if (pon.length < 6 || !usadas[2]) continue;
    const relleno = barajar(pon.flatMap(q => q.w.split("")).concat("AEIOUAEORSNL".split("")));
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!G[r][c]) G[r][c] = relleno[Math.floor(Math.random() * relleno.length)];
    // Que no aparezca por casualidad otra copia de una palabra (sería confuso)
    const texto = dir => { const L = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++){ if (r - dir[0] >= 0 && c - dir[1] >= 0) continue; let t = ""; for (let i = 0; r + dir[0] * i < N && c + dir[1] * i < N; i++) t += G[r + dir[0] * i][c + dir[1] * i]; L.push(t); } return L.join("|"); };
    const todo = SOPA_DIR.map(texto).join("|");
    if (pon.some(q => todo.split(q.w).length - 1 > 1)) continue;
    return {G, pon: barajar(pon).sort((a, b) => a.w.localeCompare(b.w, "es"))};
  }
  return null;
}
function jugarSopa(m){
  const S1 = generarSopa(), N = SOPA_N;
  if (!S1){ m.innerHTML = `<section class="pantalla"><h1>Sopa de letras</h1><p>No he podido preparar la sopa. Vuelve a intentarlo.</p><button type="button" class="btn btn-1 btn-ancho" data-ir="#jugar">Otros juegos</button></section>`; return; }
  const J = juegoActivo = {k: "sopa", G: S1.G, pon: S1.pon, hechas: new Set(), ini: null, intentos: 0, empezado: false, hecho: false};
  m.innerHTML = `<section class="pantalla"><h1>Sopa de letras</h1>
    <p class="sub">Busca los ${J.pon.length} nombres de la lista. Toca la primera letra y luego la última. Pueden ir en horizontal, en vertical o en diagonal, siempre de izquierda a derecha o de arriba abajo.</p>
    <div class="marcador"><span id="sp-int">Intentos: 0</span><span id="sp-hechas">0 de ${J.pon.length} palabras</span></div>
    <div class="sopa" role="group" aria-label="Sopa de letras, ${N} filas y ${N} columnas">${J.G.map((f, r) => f.map((l, c) => `<button type="button" class="sp-c" data-r="${r}" data-c="${c}" aria-pressed="false" aria-label="${l}, fila ${r + 1}, columna ${c + 1}">${l}</button>`).join("")).join("")}</div>
    <div id="fb" aria-live="polite"><div class="fb">Toca la primera letra de una palabra.</div></div>
    <h2 class="sp-h">Palabras que buscar</h2>
    <ul class="sp-lista">${J.pon.map(q => `<li data-w="${q.w}"><span class="sp-ck" aria-hidden="true"></span><span class="sp-w">${q.w}</span><span class="sr-only sp-est"> (sin encontrar)</span></li>`).join("")}</ul>
    <div class="acciones"><button type="button" class="btn btn-2" id="sp-pista">💡 Una pista</button><button type="button" class="btn btn-2" id="sp-otra">Otra sopa</button></div></section>`;
  const cel = (r, c) => $(`.sp-c[data-r="${r}"][data-c="${c}"]`, m), fb = t => { $("#fb").innerHTML = t; };
  const quitarIni = () => { $$(".sp-c.ini", m).forEach(b => { b.classList.remove("ini"); b.setAttribute("aria-pressed", "false"); }); J.ini = null; };
  $$(".sp-c", m).forEach(b => b.onclick = () => {
    const r = +b.dataset.r, c = +b.dataset.c; J.empezado = true;
    $$(".sp-c.pista", m).forEach(x => x.classList.remove("pista"));
    if (!J.ini){ J.ini = [r, c]; b.classList.add("ini"); b.setAttribute("aria-pressed", "true"); fb(`<div class="fb">Ahora toca la última letra de la palabra. Si te has equivocado, vuelve a tocar esta letra.</div>`); return; }
    const [r0, c0] = J.ini; if (r === r0 && c === c0){ quitarIni(); fb(`<div class="fb">Toca la primera letra de una palabra.</div>`); return; }
    const dr = r - r0, dc = c - c0;
    J.intentos++; $("#sp-int").textContent = "Intentos: " + J.intentos;
    let hallada = null;
    if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)){
      const n = Math.max(Math.abs(dr), Math.abs(dc)) + 1, sr = Math.sign(dr), sc = Math.sign(dc), cs = [];
      for (let i = 0; i < n; i++) cs.push([r0 + sr * i, c0 + sc * i]);
      const t = cs.map(([a, z]) => J.G[a][z]).join(""), tr = t.split("").reverse().join("");
      hallada = J.pon.find(q => !J.hechas.has(q.w) && (q.w === t || q.w === tr));
      if (hallada) hallada.marca = cs;
    }
    quitarIni();
    if (!hallada){ fb(`<div class="fb ko">✗ Ahí no hay ninguna palabra de la lista. Prueba otra vez.</div>`); return; }
    J.hechas.add(hallada.w);
    hallada.marca.forEach(([a, z]) => { const x = cel(a, z); x.classList.add("hecha"); x.setAttribute("aria-label", x.getAttribute("aria-label") + ", de la palabra " + hallada.w + " encontrada"); });
    const li = $(`.sp-lista li[data-w="${hallada.w}"]`, m); li.classList.add("hecha"); $(".sp-ck", li).textContent = "✓"; $(".sp-est", li).textContent = " (encontrada)";
    $("#sp-hechas").textContent = J.hechas.size + " de " + J.pon.length + " palabras";
    if (J.hechas.size < J.pon.length){ fb(`<div class="fb ok">✓ ¡Muy bien! ${esc(hallada.w)}: ${esc(titulo(hallada.p))}.</div>`); return; }
    J.hecho = true;
    const prev = S.rec.sopa, mejor = !prev || J.intentos < +prev.split(" ")[0];
    if (mejor){ S.rec.sopa = J.intentos + " intentos"; guardar(); }
    fb(`<div class="fb ok">✓ ¡Las has encontrado todas en ${J.intentos} intentos!${mejor && prev ? " Es tu mejor resultado." : ""}</div>
      <div class="acciones"><button type="button" class="btn btn-1" id="otra">Jugar otra vez</button><button type="button" class="btn btn-2" data-ir="#jugar">Otros juegos</button></div>`);
    $("#otra").onclick = () => jugarSopa(m); $("#sp-pista").disabled = true;
  });
  $("#sp-pista").onclick = () => {
    const q = J.pon.find(x => !J.hechas.has(x.w)); if (!q) return;
    quitarIni(); const [r, c] = q.cel[0], b = cel(r, c); b.classList.add("pista");
    fb(`<div class="fb">💡 Mira la casilla con el borde grueso (fila ${r + 1}, columna ${c + 1}): ahí empieza <b>${esc(q.w)}</b>.</div>`);
  };
  $("#sp-otra").onclick = () => jugarSopa(m);
}
// La actualización no corta un juego a medias
function enCurso(){ return subiendo || copiando || enJuego(); }
function enJuego(){ const J = juegoActivo; return !!(J && !J.hecho && ((J.k === "parejas" || J.k === "sopa") ? J.empezado : (J.i > 0 || J.respondida))); }

/* ---------- Ajustes ---------- */
function abrirAjustes(){
  const op = (grupo, val, txt, act) => `<button type="button" data-g="${grupo}" data-v="${val}" aria-pressed="${act === val}">${txt}</button>`;
  const autores = new Map();
  P.forEach(p => p.fotos.forEach(f => { if (!/^Paradores( de Turismo)?$/.test(f.aut)) autores.set(f.aut, f.lic); }));
  const asunto = encodeURIComponent("Mis Paradores " + VERSION);
  ventana(`<h2>Ajustes</h2>
    <section class="aj-sec"><h3>Apariencia</h3>
      <p class="ayuda">Tamaño de la letra</p><div class="opciones">${op("letra", "normal", "Normal", PREF.letra)}${op("letra", "grande", "Grande", PREF.letra)}${op("letra", "muy", "Muy grande", PREF.letra)}</div>
      <p class="ayuda" style="margin-top:12px">Colores</p><div class="opciones">${op("tema", "auto", "Como el iPhone", PREF.tema)}${op("tema", "claro", "Claro", PREF.tema)}${op("tema", "oscuro", "Oscuro", PREF.tema)}</div></section>
    <section class="aj-sec"><h3>Tus datos</h3>
      <label class="campo"><span>Tu nombre</span><input id="aj-nombre" value="${esc(S.nombre)}" autocomplete="given-name"></label>
      <p class="ayuda">Tus sellos, recuerdos y fotos se guardan solo en este iPhone. Haz una copia de vez en cuando y guárdala en un sitio seguro (por ejemplo, en Archivos de iCloud).</p>
      ${IK.instalada() ? "" : `<p class="consejo">Si usas la app desde Safari sin instalarla, el iPhone puede borrar tus sellos y fotos si pasa tiempo sin abrirla. Instálala en la pantalla de inicio (más abajo) y haz una copia.</p>`}
      <p class="ayuda" id="aj-proteccion" aria-live="polite"></p>
      <p class="ayuda" id="aj-ultima">${ultimaCopia() ? "Última copia: " + esc(new Date(ultimaCopia().t).toLocaleDateString("es-ES")) + "." : "Todavía no has hecho ninguna copia."}</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-copia">Guardar mis recuerdos</button><label class="btn btn-2" for="aj-recuperar">Recuperar una copia</label></div>
      <input type="file" id="aj-recuperar" accept="application/json,.json" class="sr-only">
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-bajar">Descargar las fotos para verlas sin internet</button></div>
      <p class="ayuda">Son unos 25 MB: mejor con wifi. Las fotos pequeñas de cada parador se guardan solas, sin que hagas nada.</p>
      <p class="ayuda" id="aj-msg" aria-live="polite"></p></section>
    <section class="aj-sec"><h3>Instalar en el iPhone</h3>
      ${IK.instalada() ? `<p class="aviso-ok">✓ Ya la estás usando como app instalada.</p>` : `<button type="button" class="btn btn-2 btn-ancho" id="aj-instalar">📲 Cómo añadirla a la pantalla de inicio</button>`}</section>
    <section class="aj-sec"><h3>Acerca de</h3>
      <p style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:13px"><span><b>Mis Paradores</b><br>Versión ${VERSION}</span></p>
      <p>Hecha por <b>Carlos Moreno Otto</b> y <b>Adela Moreno Vega</b> para <b>Ana Otto</b>.</p>
      <p class="ayuda">© 2026 Carlos Moreno Otto y Adela Moreno Vega. Todos los derechos reservados. Uso personal gratuito.</p>
      <p class="ayuda">Escríbeme a <b>${esc(CORREO)}</b></p>
      <div class="acciones"><a class="btn btn-2" href="mailto:${esc(CORREO)}?subject=${asunto}">✉️ Contacto y sugerencias</a><button type="button" class="btn btn-2" id="aj-priv">🔒 Privacidad</button></div></section>
    <section class="aj-sec"><h3>Fotos y fuentes</h3>
      <img class="logo-aj" src="logo-paradores.svg" alt="Paradores, hoteles y restaurantes, 1928" width="170" height="82">
      <ul class="creditos">
        <li>El logotipo es de <b>Paradores de Turismo de España</b> y se usa con su autorización.</li>
        <li>Casi todas las fotos son de <b>Paradores de Turismo de España</b>, que las cedió con licencia libre (CC BY-SA) a Wikimedia Commons. Junto a cada foto está el enlace a su página; en el juego Parejas, los autores están aquí. La foto que llena cada sello es la primera de la ficha de ese parador.</li>
        <li>Otras fotos, también de Wikimedia Commons: ${[...autores].map(([a, l]) => `${esc(a)} (${esc(l)})`).join(", ")}.</li>
        <li>La lista de paradores y los enlaces de cada uno: <a href="https://paradores.es/es/paradores" target="_blank" rel="noopener">paradores.es</a> (diciembre de 2026).</li>
        <li>El mapa: provincias y comunidades del Instituto Geográfico Nacional (es-atlas), como en nuestro Atlas.</li>
      </ul></section>
    <section class="aj-sec"><h3>Aviso</h3>
      <p class="ayuda">Esta app es un pasaporte personal para apuntar viajes y no es la aplicación oficial de Paradores de Turismo de España. Puede contener errores. En caso de duda, la información fiable está en <a href="https://paradores.es" target="_blank" rel="noopener">paradores.es</a>.</p></section>
    <section class="aj-sec"><h3>Versión</h3>
      <p>Versión ${VERSION}. Se actualiza sola cuando hay una versión nueva.</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-buscar">🔄 Buscar actualizaciones</button><button type="button" class="btn btn-2" id="aj-nov">Ver novedades</button></div>
      <p class="ayuda" id="aj-ver" aria-live="polite"></p></section>`, "Ajustes");
  $$("#dlg .opciones button").forEach(b => b.onclick = () => { PREF[b.dataset.g] = b.dataset.v; guardarPref();
    $$(`#dlg .opciones button[data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); if (ruta() === "#mapa") puntosMapa(); });
  $("#aj-nombre").onchange = e => { S.nombre = e.target.value.trim(); guardar(); if (ruta() === "#inicio" || ruta() === "") render(); };
  $("#aj-copia").onclick = guardarCopia;
  (async () => {                                                            // ¿ha marcado el iPhone los datos como protegidos?
    const el = $("#aj-proteccion"); if (!el) return;
    try {
      let ya = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null;
      if (ya === false && navigator.storage.persist) ya = await navigator.storage.persist();
      el.textContent = ya === true ? "✓ El iPhone ha marcado tus datos como protegidos: no los borrará por falta de espacio."
        : ya === false ? "El iPhone todavía no ha marcado tus datos como protegidos (lo decide él, y es más fácil si la app está en la pantalla de inicio). Por eso conviene hacer copias." : "";
    } catch(e){}
  })();
  $("#aj-recuperar").onchange = e => recuperarCopia(e.target.files[0]);
  $("#aj-bajar").onclick = bajarFotos;
  const ins = $("#aj-instalar"); if (ins) ins.onclick = () => { cerrarVentana(); IK.abrirInstalar(); };
  $("#aj-priv").onclick = () => ventana(`<h2>Privacidad</h2><p>Esta app no recoge ningún dato. No hay cuentas, ni publicidad, ni estadísticas.</p><p>Tus sellos, recuerdos y fotos se guardan solo en este iPhone. Las fotos de los paradores se cargan desde Wikimedia Commons, y los enlaces llevan a la web de Paradores, a Mapas de Apple y a Google Maps.</p><p>Si me escribes por correo, usaré tu dirección solo para contestarte.</p><div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Privacidad");
  $("#aj-buscar").onclick = e => IK.buscar(e.currentTarget, $("#aj-ver"));
  $("#aj-nov").onclick = () => verNovedades(null);
}
function aBase64(blob){ return new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = () => ko(r.error); r.readAsDataURL(blob); }); }
const fotoValida = f => f && f.b instanceof Blob && f.b.size > 0;
// La copia se prepara primero (con una ventana de espera) y se guarda después con un toque nuevo:
// el iPhone solo deja abrir «Guardar en Archivos» justo después de tocar, y preparar las fotos puede tardar.
async function guardarCopia(){
  if (copiando) return;
  copiando = true;
  ventana(`<h2>Preparando tu copia…</h2><p id="cp-msg" role="status">Un momento, por favor.</p>`, "Preparando la copia");
  try {
    const fotos = (await todasFotos()).filter(fotoValida);
    // La copia se va montando foto a foto (sin tener todo en memoria a la vez)
    let blob = new Blob([`{"app":"paradores","version":${JSON.stringify(VERSION)},"fecha":${JSON.stringify(new Date().toISOString())},"datos":${JSON.stringify(S)},"fotos":[`]);
    for (let i = 0; i < fotos.length; i++){
      const f = fotos[i];
      blob = new Blob([blob, (i ? "," : "") + JSON.stringify({pid: f.pid, fecha: f.fecha, jpg: await aBase64(f.b)})]);
      if (i % 5 === 0){ const m = $("#cp-msg"); if (m) m.textContent = `${i} de ${fotos.length} fotos`; }
    }
    const nombre = `Mis Paradores - copia ${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([blob, "]}"], nombre, {type: "application/json"});
    const nS = nVisitados(), nF = fotos.length;
    const puedeCompartir = !!(navigator.canShare && navigator.canShare({files: [file]}));
    // Un solo toque: si la copia ha tardado poco, el iPhone aún deja abrir «Guardar en Archivos» sin pedir otro toque.
    // Si no lo deja (copias con muchas fotos), sale la ventana de siempre con «Guardar la copia».
    let avisoCancelada = "";
    if (puedeCompartir){
      try {
        await navigator.share({files: [file], title: "Copia de Mis Paradores"});
        apuntarCopia(); cerrarVentana(true);
        const u = $("#aj-ultima"); if (u) u.textContent = "Última copia: " + new Date().toLocaleDateString("es-ES") + ".";
        aviso("✓ Copia guardada.");
        if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main"));
        return;
      } catch(e){ if (e && e.name === "AbortError") avisoCancelada = "Todavía no se ha guardado. Toca el botón para intentarlo otra vez."; }
    }
    ventana(`<h2>Tu copia está lista</h2><p>Lleva ${nS} ${nS === 1 ? "sello" : "sellos"} y ${nF} ${nF === 1 ? "foto" : "fotos"} tuyas.</p>
      ${puedeCompartir ? `<p>Toca el botón y, en la lista que sale, elige <b>«Guardar en Archivos»</b> y después <b>iCloud Drive</b>. También puedes enviártela por correo.</p>` : `<p>Toca el botón para descargar el archivo y guárdalo en un sitio seguro.</p>`}
      <p id="cp-res" role="status">${avisoCancelada}</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="cp-guardar">${puedeCompartir ? "Guardar la copia" : "Descargar la copia"}</button><button type="button" class="btn btn-2" data-cierra>Ahora no</button></div>`, "Tu copia está lista");
    $("#cp-guardar").onclick = async () => {
      const res = $("#cp-res");
      try {
        if (puedeCompartir){
          try { await navigator.share({files: [file], title: "Copia de Mis Paradores"}); }
          catch(e){ if (e.name === "AbortError"){ res.textContent = "Todavía no se ha guardado. Toca el botón para intentarlo otra vez."; return; } throw e; }
        } else {
          const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
        }
        apuntarCopia();
        const u = $("#aj-ultima"); if (u) u.textContent = "Última copia: " + new Date().toLocaleDateString("es-ES") + ".";
        cerrarVentana();
        aviso(puedeCompartir ? "✓ Copia guardada." : "✓ Copia descargada: " + nombre);
        if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main"));
      } catch(e){
        // Si el iPhone no deja compartir, se descarga el archivo
        try { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
          apuntarCopia(); cerrarVentana(); aviso("✓ Copia descargada: " + nombre); if (ruta() === "#inicio" || ruta() === "") pintarInicio($("#main")); }
        catch(e2){ res.textContent = "No se ha podido guardar la copia. Vuelve a intentarlo."; }
      }
    };
  } catch(e){
    const m = $("#cp-msg"); if (m) m.textContent = "No se ha podido preparar la copia. Vuelve a intentarlo."; else aviso("No se ha podido preparar la copia.");
  } finally { copiando = false; }
}
// Revisa lo que viene en la copia y se queda solo con lo que la app entiende
function limpiarDatos(d){
  const ob = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const txt = (x, max) => typeof x === "string" ? x.slice(0, max) : "";
  d = migrar(Object.assign({}, d));                                       // una copia de un esquema anterior se pone al día
  const r = {nombre: txt(d.nombre, 40).trim(), nombreAsk: true, esq: ESQUEMA, v: {}, quiero: {}, rec: {}, top: [], prox: null};
  for (const [id, v] of Object.entries(ob(d.v))){
    if (!PID[id] || !v || typeof v !== "object") continue;
    r.v[id] = {f: typeof v.f === "string" && /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(v.f) ? v.f : "", con: txt(v.con, 80).trim(), nota: txt(v.nota, 4000).trim(), rin: txt(v.rin, 120).trim(), plato: txt(v.plato, 120).trim(), t: Number.isFinite(+v.t) && +v.t > 0 ? +v.t : Date.now()};
  }
  for (const id of Object.keys(ob(d.quiero))) if (PID[id]) r.quiero[id] = 1;
  const rec = ob(d.rec);
  for (const k of Object.keys(JUEGOS)) if (typeof rec[k] === "string" && /^\d{1,3}( de \d{1,3}| intentos)$/.test(rec[k])) r.rec[k] = rec[k];
  if (Array.isArray(d.top)) for (const id of d.top) if (typeof id === "string" && PID[id] && r.v[id] && !r.top.includes(id) && r.top.length < 5) r.top.push(id);
  const px = ob(d.prox); if (typeof px.id === "string" && PID[px.id]) r.prox = {id: px.id, f: typeof px.f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(px.f) ? px.f : ""};
  return r;
}
function decodificarFoto(f){
  if (!f || typeof f.pid !== "string" || !PID[f.pid] || typeof f.jpg !== "string" || !f.jpg) throw new Error("foto no válida");
  const bin = atob(f.jpg), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  if (u.length < 4 || u[0] !== 0xFF || u[1] !== 0xD8) throw new Error("no es una foto");
  return {pid: f.pid, fecha: Number.isFinite(+f.fecha) ? +f.fecha : Date.now(), b: new Blob([u], {type: "image/jpeg"})};
}
// Cambia todas las fotos de una vez: o se hace todo o no se toca nada
async function reemplazarFotos(L){
  const d = await db();
  return new Promise((ok, ko) => {
    const t = d.transaction("fotos", "readwrite"), o = t.objectStore("fotos");
    try { o.clear(); L.forEach(f => o.add(f)); } catch(e){ try { t.abort(); } catch(_){} ko(e); return; }   // si algo falla, se deshace todo
    t.oncomplete = ok; t.onerror = () => ko(t.error); t.onabort = () => ko(t.error || new Error("cancelada"));
  });
}
async function recuperarCopia(file){
  const msg = $("#aj-msg"); if (!file) return;
  let d, nuevo;
  try { d = JSON.parse(await file.text()); if (!d || d.app !== "paradores" || !d.datos || typeof d.datos !== "object") throw 0; }
  catch(e){ msg.textContent = "Ese archivo no es una copia de Mis Paradores."; $("#aj-recuperar").value = ""; return; }
  if (d.datos.esq > ESQUEMA){ msg.textContent = "Esa copia es de una versión más nueva de la app. Busca actualizaciones en Ajustes y vuelve a probar."; $("#aj-recuperar").value = ""; return; }
  try { nuevo = limpiarDatos(d.datos); }
  catch(e){ msg.textContent = "Ese archivo no es una copia de Mis Paradores."; $("#aj-recuperar").value = ""; return; }
  const fecha = new Date(d.fecha), nf = Array.isArray(d.fotos) ? d.fotos.length : 0;
  ventana(`<h2>¿Recuperar la copia?</h2><p>La copia ${isNaN(fecha) ? "" : "es del " + esc(fecha.toLocaleDateString("es-ES")) + " y "}tiene ${Object.keys(nuevo.v).length} sellos y ${nf} fotos tuyas.</p><p>Lo que tienes ahora en la app se sustituirá por lo de la copia.</p>
    <div class="acciones"><button type="button" class="btn btn-1" id="si-rec">Sí, recuperarla</button><button type="button" class="btn btn-2" data-cierra>No</button></div>`, "Recuperar una copia");
  $("#si-rec").onclick = async () => {
    const b = $("#si-rec"); b.disabled = true; b.textContent = "Recuperando…"; copiando = true;
    const vieja = S;
    try {
      const fotos = []; let malas = 0;
      if (nf) for (const f of d.fotos){ try { fotos.push(decodificarFoto(f)); } catch(e){ malas++; } }
      store.set(CLAVE + "-antes", vieja);                                   // por si hubiera que volver atrás
      if (!store.set(CLAVE, nuevo)) throw new Error("sin espacio");
      try { await reemplazarFotos(fotos); } catch(e){ store.set(CLAVE, vieja); throw e; }
      S = nuevo;
      cerrarVentana(); render();
      aviso("✓ Copia recuperada." + (malas ? ` ${malas} ${malas === 1 ? "foto no se pudo" : "fotos no se pudieron"} leer.` : ""));
    } catch(e){
      cerrarVentana(true); aviso("No se ha podido recuperar la copia. No se ha cambiado nada.");
    } finally { copiando = false; $("#aj-recuperar") && ($("#aj-recuperar").value = ""); }
  };
}
async function bajarFotos(){
  const msg = $("#aj-msg"), b = $("#aj-bajar"); b.disabled = true; copiando = true;
  const L = []; P.forEach(p => fotosDel(p).forEach((f, i) => { L.push(fotoSrc(f, 500)); if (i === 0) L.push(fotoSrc(f, 960)); }));
  let n = 0, mal = 0;
  const bajar = async u => {
    for (let intento = 0; intento < 3; intento++){
      try { const r = await fetch(u, {mode: "cors"}); if (r.ok){ await r.blob(); return true; } } catch(e){}
      await new Promise(ok => setTimeout(ok, 1500 * (intento + 1)));       // un momento antes de reintentar
    }
    return false;
  };
  try {
    for (let i = 0; i < L.length; i += 3){
      const r = await Promise.all(L.slice(i, i + 3).map(bajar));
      r.forEach(x => x ? n++ : mal++);
      msg.textContent = `Descargando fotos: ${n + mal} de ${L.length}…`;
    }
  } finally { b.disabled = false; copiando = false; }
  msg.textContent = mal ? `Se han guardado ${n} fotos; ${mal} no se pudieron bajar. Con wifi, toca otra vez el botón: solo bajará las que faltan.` : `✓ Hecho: ${n} fotos guardadas para verlas sin internet.`;
}

/* ---------- Novedades ---------- */
function verNovedades(desdeV){
  const L = NOVEDADES.filter(([v]) => !desdeV || IK.verCmp(v, desdeV) > 0).slice(0, 4);
  ventana(`<h2>${desdeV ? "¡La app se ha actualizado!" : "Novedades"}</h2>${L.map(([v, it]) => `<h3 style="margin-top:12px">Versión ${v}</h3><ul>${it.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Novedades");
}

/* ---------- Su nombre, al empezar ---------- */
// La primera vez que se abre la app (sin nombre guardado) se pregunta cómo se llama; solo una vez
function preguntarNombre(){
  S.nombreAsk = true; guardar();
  ventana(`<h2>¡Hola! Te damos la bienvenida a Mis Paradores</h2><p>¿Cómo te llamas? Así te saludaré en el inicio y saldrá en tu tarjeta del pasaporte.</p>
    <form id="f-nombre"><label class="campo"><span>Tu nombre</span><input id="nb-n" maxlength="40" autocomplete="given-name" enterkeyhint="done"></label>
      <div class="acciones"><button type="submit" class="btn btn-1">Guardar mi nombre</button><button type="button" class="btn btn-3" data-cierra>Ahora no</button></div></form>
    <p class="ayuda">Lo puedes cambiar cuando quieras en Ajustes.</p>`, "Tu nombre");
  $("#f-nombre").onsubmit = e => { e.preventDefault(); const n = $("#nb-n").value.trim(); if (!n){ $("#nb-n").focus(); return; }
    S.nombre = n; guardar(); cerrarVentana(true); if (ruta() === "#inicio" || ruta() === "") render(); aviso("✓ Encantado, " + n + "."); };
}

/* ---------- Arranque ---------- */
render();
if (!S.nombre && !S.nombreAsk) setTimeout(preguntarNombre, 500);
IK.init({nombre: "Mis Paradores", clave: "paradores", version: VERSION, esInicio: () => ruta() === "#inicio"});
IK.autoActualizar({version: VERSION, enDibujo: enCurso});
(function(){
  const vista = store.get("paradores-version", null);
  store.set("paradores-version", VERSION);
  if (vista && IK.verCmp(VERSION, vista) > 0) setTimeout(() => verNovedades(vista), 700);
})();
if (IK.EN_WEB && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));

// En segundo plano, con la app quieta, se guardan las fotos pequeñas de cada parador (unos 3 MB, una sola vez) para que
// sellos, listas y juegos salgan al momento aunque no haya cobertura. No se hace si el iPhone tiene activado el ahorro de datos.
(function(){
  if (!IK.EN_WEB || !("serviceWorker" in navigator) || !window.caches || store.get("paradores-precarga", 0) === 1) return;
  if (navigator.connection && navigator.connection.saveData) return;
  const L = P.filter(p => p.abierto).map(p => fotosDel(p)[0]).filter(f => f && f.l).map(f => fotoLocal(f, 480));
  async function bajar(){
    if (!navigator.serviceWorker.controller) return;                 // hasta que el service worker no controle la página, no se guardaría nada
    let mal = 0;
    for (let i = 0; i < L.length; i += 3){
      if (copiando || enCurso()) { mal++; break; }
      const r = await Promise.all(L.slice(i, i + 3).map(u => fetch(u).then(x => x.ok).catch(() => false)));
      mal += r.filter(x => !x).length;
      await new Promise(ok => setTimeout(ok, 150));
    }
    if (!mal) store.set("paradores-precarga", 1);
  }
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 0)))(bajar), 8000);
})();
