#!/usr/bin/env python3
"""Fotos propias de Mis Paradores: baja de Wikimedia Commons las fotos de datos/paradores.json (si faltan)
y las deja en fotos/ como WebP de dos tamaños:  fotos/<id>-<n>-480.webp  y  fotos/<id>-<n>-960.webp.
Escribe datos/fotos-locales.json (nombre y medidas de cada foto) que lee construir.js.

Uso:  python3 herramientas/fotos.py [carpeta_de_originales]     (por defecto /tmp/fotos-orig)
Necesita Pillow.  Las fotos siguen siendo de sus autores (ver autor y licencia en datos/paradores.json):
la app las enseña con su crédito y el enlace a Wikimedia Commons, y si una foto propia falla, usa la de Wikimedia.
"""
import concurrent.futures as cf
import hashlib, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image, ImageOps

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ORIG = sys.argv[1] if len(sys.argv) > 1 else "/tmp/fotos-orig"
SALIDA = os.path.join(RAIZ, "fotos")
UA = "MisParadoresApp/1.0 (https://indalo-apps.github.io/paradores/) python-urllib"
CALIDAD = {960: 66, 480: 70}
os.makedirs(ORIG, exist_ok=True); os.makedirs(SALIDA, exist_ok=True)

D = json.load(open(os.path.join(RAIZ, "datos/paradores.json"), encoding="utf8"))
L = [(p["id"], i + 1, f["f"]) for p in D for i, f in enumerate(p["fotos"])]


def url(nombre, w):
    n = nombre.replace(" ", "_"); md5 = hashlib.md5(n.encode()).hexdigest(); e = urllib.parse.quote(n, safe="")
    return f"https://upload.wikimedia.org/wikipedia/commons/thumb/{md5[0]}/{md5[:2]}/{e}/{w}px-{e}"


def original(nombre):
    n = nombre.replace(" ", "_"); md5 = hashlib.md5(n.encode()).hexdigest()
    return f"https://upload.wikimedia.org/wikipedia/commons/{md5[0]}/{md5[:2]}/{urllib.parse.quote(n, safe='')}"


def bajar(t):
    pid, n, f = t; dest = f"{ORIG}/{pid}-{n}.jpg"
    if os.path.exists(dest) and os.path.getsize(dest) > 1000: return t, True
    for intento in range(5):
        # miniatura de 960 (o la más cercana) y, si la foto original es más pequeña que eso, el original tal cual
        for u in [url(f, w) for w in (960, 1024, 800, 640)] + [original(f)]:
            try:
                b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60).read()
                if len(b) > 1000: open(dest, "wb").write(b); return t, True
            except urllib.error.HTTPError as e:
                if e.code == 429: time.sleep(5 * (intento + 1)); break          # Wikimedia pide ir con calma
            except Exception: pass
        time.sleep(1.5)
    return t, False


with cf.ThreadPoolExecutor(3) as ex: res = list(ex.map(bajar, L))
faltan = [t for t, ok in res if not ok]
if faltan: print("NO SE HAN PODIDO BAJAR:", faltan)

manifiesto = {}
for pid, n, f in L:
    o = f"{ORIG}/{pid}-{n}.jpg"
    if not os.path.exists(o): continue
    im = ImageOps.exif_transpose(Image.open(o)).convert("RGB")
    for w in (960, 480):
        v = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        v.save(f"{SALIDA}/{pid}-{n}-{w}.webp", "WEBP", quality=CALIDAD[w], method=6)
        if w == 960: an, al = v.size
    manifiesto[f] = {"l": f"{pid}-{n}", "an": an, "al": al}
json.dump(manifiesto, open(os.path.join(RAIZ, "datos/fotos-locales.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0, sort_keys=True)
tam = sum(os.path.getsize(f"{SALIDA}/{x}") for x in os.listdir(SALIDA))
print(f"{len(manifiesto)} fotos, {len(os.listdir(SALIDA))} archivos, {tam / 1e6:.1f} MB")
