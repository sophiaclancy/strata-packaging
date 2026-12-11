import {make} from './plan.js';import fs from 'fs';
for(const kind of['keyboard','mouse']){const {parts,K,trayY,board,paper}=make(kind);
let y=2,w=0,o='';
for(const p of parts)for(let i=0;i<(/cut 2/.test(p.name)?2:1);i++){const[x0,yy,pw,ph]=p.box;
 o+=`<g transform="translate(${2-x0} ${y-yy})"><path class="c" d="${p.cut.join('')}"/><path class="f" d="${p.fold.join('')}"/></g>`;y+=ph+2;w=Math.max(w,pw+4)}
fs.writeFileSync('../cut-plan-'+kind+'-box.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w*10}mm" height="${y*10}mm" viewBox="0 0 ${w} ${y}"><style>path{fill:none;stroke-width:.05}.c{stroke:#f00}.f{stroke:#00f;stroke-dasharray:.5 .3}</style>${o}</svg>`);
console.log(kind,'outside',K.W,K.D,K.H,'board',board,'paper',paper);
// do the opening flaps ever touch what is inside? check the mycelium corner and the mouse
let worst=9;for(let g=0;g<90;g++){const a=g*Math.PI/180,y=trayY(a)+K.t,e0=K.t*2+.05+K.gapX+K.t;
 for(const[top,e]of[[K.mycH,e0],[K.base+K.IT.y,e0+K.rim]])worst=Math.min(worst,(K.H-K.t)/Math.cos(a)+e*Math.tan(a)-y-top)}
console.log('lift',trayY(9)-trayY(0),'tightest clearance',worst,'keyboard underside',trayY(9)+K.t+K.base,'frame rim',K.t+K.FH,'catch',K.catchL);
}
