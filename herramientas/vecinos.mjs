// Países vecinos del mapa (Portugal, Francia, Andorra, Marruecos, Argelia): Natural Earth 1:50m (paquete world-atlas),
// proyectados con la misma proyección que España pero sin el recorte del mapa compuesto. Añade `vec` a datos/mapa.json.
// Uso: desde una carpeta con d3-geo, d3-path, topojson-client y world-atlas, y el Atlas en ../atlas: node vecinos.mjs
import fs from 'fs';
import * as d3 from 'd3-geo';
import * as topo from 'topojson-client';
import vm from 'vm'; import * as d3p from 'd3-path';
const ctx={d3:{...d3,...d3p},console}; ctx.window=ctx; ctx.self=ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('../atlas/d3-composite-projections.min.js','utf8'),ctx);
const src=fs.readFileSync('../atlas/espana.js','utf8');
const T=JSON.parse(src.match(/const TOPO_ES = (\{.*?\});?\n/s)[1]);
const W=1000,H=820;
const comp=ctx.d3.geoConicConformalSpain().fitExtent([[10,10],[W-10,H-10]],topo.feature(T,T.objects.provinces));
const g=d3.geoConicConformal().rotate([5,-38.6]).parallels([0,60]).scale(1).translate([0,0]);
const A=[-3.7,40.4],B=[-2.46,36.84];
const a0=g(A),b0=g(B),a1=comp(A),b1=comp(B);
const k=Math.hypot(b1[0]-a1[0],b1[1]-a1[1])/Math.hypot(b0[0]-a0[0],b0[1]-a0[1]);
const tr=[a1[0]-k*a0[0],a1[1]-k*a0[1]];
g.scale(k).translate(tr);
const C=[-8.5,42.9],E=[3.0,41.9];
console.log('chequeo',comp(C),g(C),comp(E),g(E));
g.clipExtent([[-250,-250],[1250,1100]]);
const path=d3.geoPath(g).digits(1);
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json','utf8'));
const fc=topo.feature(w,w.objects.countries).features;
const out={};
for(const f of fc){const n=f.properties.name;
 if(['Portugal','France','Andorra','Morocco','Algeria','Gibraltar'].includes(n)){out[n]=path(f)||'';console.log(n,out[n].length)}}
const M=JSON.parse(fs.readFileSync('../repo/datos/mapa.json','utf8'));M.vec=['Portugal','France','Andorra','Morocco','Algeria'].map(k=>out[k]).join('');fs.writeFileSync('../repo/datos/mapa.json',JSON.stringify(M));
