# Mis Paradores

El pasaporte de Paradores de Ana: un sello por cada parador visitado (con fecha, con quién y recuerdos), sus propias fotos, el mapa de España con todos los paradores, medallas por colecciones, sus cifras con una tarjeta para compartir, su top 5, su próximo parador con cuenta atrás y seis juegos (¿Qué parador es?, Un detalle, ¿Qué era antes?, ¿Dónde está?, ¿Te acuerdas? y Parejas).

Publicada en **https://indalo-apps.github.io/paradores/**

## Estructura (desde la 2.0)

- `src/modulos/01…13-*.js`: el código de la app, partido por temas; el constructor los une en un solo `app.<hash>.js`.
- `datos/`: paradores, mapa y `fotos-locales.json`. `fotos/`: fotos propias en WebP (480 y 960 px), generadas con `python3 herramientas/fotos.py`.
- `datos.<hash>.js`, `app.<hash>.css` y `app.<hash>.js` llevan el hash en el nombre y se cachean aparte; `index.html` queda en 2 KB.

## Cómo sacar una versión nueva

1. Cambiar el código en `src/` (los datos en `datos/`, que se generan con `herramientas/datos.py` y `herramientas/mapa.mjs`).
2. Poner el número nuevo en `src/version.txt` y una entrada en `src/novedades.json`.
3. `node herramientas/construir.js` (hace `index.html` y pone la versión en `CACHE` de `sw.js`).
4. `npm install` (una vez) y `npm test`: pruebas de los datos, del service worker y del navegador (axe en claro y oscuro, tamaños, copias de seguridad, fotos y juegos).
5. Commit que empiece por la versión (`v1.1: …`) y subir.

## Autores

Carlos Moreno Otto y Adela Moreno Vega, para Ana Otto.

## Fuentes

- Fotos: Wikimedia Commons. Casi todas fueron cedidas por **Paradores de Turismo de España** con licencia CC BY-SA 4.0; el autor y la licencia de cada una salen junto a la foto y en Ajustes.
- Logotipo: Paradores de Turismo de España, usado con su autorización (`logo-paradores.svg`, versión vectorial de Wikimedia Commons).
- Lista de paradores y enlaces: paradores.es (diciembre de 2026).
- Mapa: provincias y comunidades del IGN (es-atlas), el mismo que usa el Atlas.

## Licencia

Todos los derechos reservados (ver `LICENSE`). Uso personal gratuito.

## Aviso

Esta app es un pasaporte personal y no es la aplicación oficial de Paradores de Turismo de España. Puede contener errores; la información fiable está en paradores.es.
