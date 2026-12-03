import fs from 'fs';
import * as d3 from 'd3-geo';
import * as topo from 'topojson-client';
import vm from 'vm'; import * as d3p from 'd3-path'; const ctx={d3:{...d3,...d3p},console}; ctx.window=ctx; ctx.self=ctx; vm.createContext(ctx); vm.runInContext(fs.readFileSync('../atlas/d3-composite-projections.min.js','utf8'),ctx); const geoConicConformalSpain=ctx.d3.geoConicConformalSpain;
const src=fs.readFileSync('../atlas/espana.js','utf8');
const T=JSON.parse(src.match(/const TOPO_ES = (\{.*?\});?\n/s)[1]);
const W=1000,H=820;
const prov=topo.feature(T,T.objects.provinces);
const proj=geoConicConformalSpain().fitExtent([[10,10],[W-10,H-10]],prov);
const path=d3.geoPath(proj).digits(1);
const tierra=path(topo.merge(T,T.objects.provinces.geometries));
const ccaa=path(topo.mesh(T,T.objects.autonomous_regions,(a,b)=>a!==b));
const provs=path(topo.mesh(T,T.objects.provinces,(a,b)=>a!==b));
const marco=proj.getCompositionBorders();
const D=JSON.parse(fs.readFileSync('datos.json','utf8'));
for(const p of D){ const xy=proj([p.lon,p.lat]); p.x=xy?+xy[0].toFixed(1):null; p.y=xy?+xy[1].toFixed(1):null; }
// Casa da Ínsua (Portugal) queda fuera del recorte: se coloca con la proyección de la península sin recorte
const ins=D.find(p=>p.espana===false); if(ins&&ins.x==null){ const p2=d3.geoConicConformal().rotate(proj.rotate?proj.rotate():[0,0]); }
console.log(D.filter(p=>p.x==null).map(p=>p.nom));
fs.writeFileSync('mapa.json',JSON.stringify({W,H,tierra,ccaa,provs,marco}));
fs.writeFileSync('datos2.json',JSON.stringify(D));
console.log('tamaños', tierra.length, ccaa.length, provs.length, marco.length);
