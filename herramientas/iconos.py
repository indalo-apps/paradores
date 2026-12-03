# Genera los iconos y la imagen para compartir a partir de un SVG propio (sello con torre)
import asyncio
from playwright.async_api import async_playwright
TORRE = '<path d="M44 82V58h32v24M44 58v-7h6v7M57 58v-7h6v7M70 58v-7h6v7M55 82v-8a5 5 0 0 1 10 0v8"/>'
def icono(fondo=True, k=1.0):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="1024" height="1024">
  <rect width="120" height="120" fill="#7a1f2b"/>
  <radialGradient id="g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#9a2d3b"/><stop offset="1" stop-color="#6a1824"/></radialGradient>
  <rect width="120" height="120" fill="url(#g)"/>
  <g transform="translate(60 60) scale({k}) rotate(-8) translate(-60 -60)" fill="none" stroke="#f7ecd8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="60" r="44" stroke-width="4"/><circle cx="60" cy="60" r="36" stroke-width="1.6"/>
    <g stroke-width="3.6" transform="translate(60 61) scale(1.15) translate(-60 -64)">{TORRE}</g>
    <path d="M18 60h6M96 60h6" stroke-width="2.4"/>
    <circle cx="60" cy="27" r="2" fill="#f7ecd8" stroke="none"/><circle cx="50" cy="29" r="1.4" fill="#f7ecd8" stroke="none"/><circle cx="70" cy="29" r="1.4" fill="#f7ecd8" stroke="none"/>
    <circle cx="60" cy="93" r="2" fill="#f7ecd8" stroke="none"/><circle cx="50" cy="91" r="1.4" fill="#f7ecd8" stroke="none"/><circle cx="70" cy="91" r="1.4" fill="#f7ecd8" stroke="none"/>
  </g></svg>'''
OG = f'''<html><body style="margin:0"><div style="width:1200px;height:630px;display:flex;align-items:center;gap:60px;padding:0 80px;box-sizing:border-box;background:#f7f1e6;font-family:Georgia,serif;color:#2a211c">
<div style="width:360px;height:360px;border-radius:80px;overflow:hidden;flex:none;box-shadow:0 20px 50px -20px rgba(60,20,20,.6)">{icono().replace('width="1024" height="1024"','width="360" height="360"')}</div>
<div><div style="font-size:92px;font-weight:700;color:#7a1f2b;line-height:1">Mis Paradores</div>
<div style="font-size:40px;margin-top:24px;line-height:1.3">El pasaporte de Ana: un sello por cada parador, el mapa de España y juegos para recordar los viajes.</div></div></div></body></html>'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width":1024,"height":1024})
        for nombre, k in [("icon-1024.png",1.0),("icon-maskable-512.png",0.8)]:
            await pg.set_content(f'<html><body style="margin:0">{icono(k=k)}</body></html>')
            await pg.screenshot(path=nombre, clip={"x":0,"y":0,"width":1024,"height":1024})
        await pg.set_viewport_size({"width":1200,"height":630}); await pg.set_content(OG); await pg.screenshot(path="og.png")
        await b.close()
asyncio.run(main())
from PIL import Image
im = Image.open("icon-1024.png").convert("RGB")
for n, s in [("icon-512.png",512),("icon-192.png",192),("apple-touch-icon.png",180),("icon-167.png",167),("icon-152.png",152),("favicon-32.png",32)]:
    im.resize((s,s), Image.LANCZOS).save(n, optimize=True)
Image.open("icon-maskable-512.png").convert("RGB").resize((512,512), Image.LANCZOS).save("icon-maskable-512.png", optimize=True)
Image.open("icon-1024.png").convert("RGB").save("icon-1024.png", optimize=True)
print("iconos hechos")
