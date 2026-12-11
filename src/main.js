import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {make} from './plan.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {guide,again,brand} from './print.js';
const $=s=>document.querySelector(s);
(async()=>{
await Promise.race([Promise.all(['300 40px Outfit','400 40px Outfit'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(f=>setTimeout(f,1500))]);
// cut plans
const plans={keyboard:make('keyboard'),mouse:make('mouse')},all=plans.keyboard.parts[0].box[2];
for(const k in plans)$('#plan-'+k).innerHTML=plans[k].parts.map(p=>{const[x,y,w,h]=p.box,m=.3;return `<figure style="--w:${(w/all*100).toFixed(2)}%"><svg viewBox="${x-m} ${y-m} ${w+2*m} ${h+2*m}" role="img" aria-label="Flat cut plan of the ${p.name}"><path class="cut" d="${p.cut.join('')}"/><path class="fold" d="${p.fold.join('')}"/>${p.text.map(([s,a,b])=>`<text x="${a}" y="${b}">${s}</text>`).join('')}</svg><figcaption><b>${p.name}</b><span>${w.toFixed(1)} × ${h.toFixed(1)} cm flat</span>${p.note}</figcaption></figure>`}).join('');
$('#area').textContent=plans.keyboard.board.toFixed(2);$('#area2').textContent=plans.mouse.board.toFixed(2);

const host=$('#stage'),canvas=$('#c');
const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,1,600);
S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.3;S.background=new THREE.Color('#0f0d0b');S.fog=new THREE.Fog('#0f0d0b',125,235);
const sun=new THREE.DirectionalLight('#fff0dc',1.9);sun.position.set(34,60,-6);const key1=new THREE.DirectionalLight('#e9e2d8',.75);key1.position.set(-30,36,60);S.add(key1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-82,right:82,top:50,bottom:-50,near:5,far:150});sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;S.add(sun);
const ctl=new OrbitControls(cam,canvas);ctl.enableZoom=false;ctl.enablePan=false;ctl.minPolarAngle=.25;ctl.maxPolarAngle=1.5;canvas.style.touchAction='pan-y';ctl.target.set(0,1.5,0);cam.position.set(8,60,70);

let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const tex=(w,h,f,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new THREE.CanvasTexture(c);if(srgb)x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=8;x.wrapS=x.wrapT=THREE.MirroredRepeatWrapping;return x};
const speck=(base,tones,n,max)=>tex(1024,1024,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){const x=rnd()*w,y=rnd()*h,r=60+rnd()*170,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,tones[i%tones.length]+'1c');q.addColorStop(1,tones[i%tones.length]+'00');g.fillStyle=q;g.fillRect(0,0,w,h)}
 for(let i=0;i<n;i++){g.globalAlpha=.12+rnd()*.4;g.fillStyle=tones[i%tones.length];const r=.4+rnd()**4*max;g.beginPath();g.ellipse(rnd()*w,rnd()*h,r,r*(.5+rnd()*.5),rnd()*3,0,7);g.fill()}g.globalAlpha=1});
const stoneT=speck('#35302c',['#3b3632','#211e1b','#48413a','#292522'],12000,2.2), mycT=speck('#b5a48a',['#cfc1a8','#8f7d63','#e6dcc8','#9d8b70','#6d5d48'],9000,6), rustT=speck('#2b2724',['#37322e','#1f1c19'],9000,1.4), kraftT=speck('#8f7657',['#75603f','#a98f6c'],7000,1.6);
const mat=(map,o={})=>new THREE.MeshStandardMaterial({map,bumpMap:map,bumpScale:1,roughness:.92,...o});
const M={stone:mat(stoneT,{bumpScale:3,roughness:.72}),rust:mat(rustT),kraft:mat(kraftT,{side:THREE.DoubleSide}),core:new THREE.MeshStandardMaterial({color:'#75685a',roughness:1}),myc:mat(mycT,{bumpScale:16,roughness:1}),lap:new THREE.MeshStandardMaterial({color:'#1a1a1b',metalness:.5,roughness:.45}),dark:new THREE.MeshBasicMaterial({color:'#1b0e09'})};
// stone table, light through a window, rocks behind
{const st=tex(1024,1024,(g,w,h)=>{const im=g.createImageData(w,h),B=256,v=new Float32Array(B*B).map(rnd),at=(x,y)=>v[(y%B)*B+x%B],sm=t=>t*t*(3-2*t);
 const ns=(x,y,per)=>{const X=x*per,Y=y*per,i=Math.floor(X),j=Math.floor(Y),a=sm(X-i),b=sm(Y-j),q=(p,k)=>at(p%per+per*3,k%per+per*5);return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w,Y=y/h;let n=0,m=.5;for(const p of[4,8,16,32,64,128]){n+=m*ns(X,Y,p);m*=.56}n/=1.08;const vein=Math.abs(ns(X,Y,6)-.5+(n-.5)*.6),k=.55+n*.62-(vein<.012?.1:0)+(rnd()-.5)*.07,o=(y*w+x)*4;im.data[o]=74*k;im.data[o+1]=68*k;im.data[o+2]=62*k;im.data[o+3]=255}g.putImageData(im,0,0)});st.wrapS=st.wrapT=THREE.RepeatWrapping;st.repeat.set(7,7);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshStandardMaterial({map:st,bumpMap:st,bumpScale:4,roughness:.62}));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;S.add(floor);
const gobo=tex(512,512,(g,w,h)=>{g.fillStyle='#14110e';g.fillRect(0,0,w,h);g.filter='blur(14px)';g.fillStyle='#fff0da';g.translate(w/2,h/2);g.rotate(-.5);for(const[x,q]of[[-250,70],[-150,46],[-60,120],[100,40],[180,90]])g.fillRect(x,-500,q,1000)});
const spot=new THREE.SpotLight('#ffe9cf',52000,0,.62,.8,2);spot.position.set(70,95,-45);spot.target.position.set(-6,0,4);spot.map=gobo;spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.camera.near=30;spot.shadow.camera.far=260;spot.shadow.normalBias=.08;S.add(spot,spot.target);
const rock=(x,y,z,k,sy)=>{let g=new THREE.IcosahedronGeometry(1,40);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i);let n=0;for(const[f,m]of[[1.5,.22],[3.1,.12],[6.7,.07],[14,.035],[31,.014]])n+=m*(Math.abs(Math.sin(a*f+k)+Math.sin(b*f*1.2+k*2)+Math.sin(c*f*.9-k))-1);p.setXYZ(i,a*(1+n),b*(1+n),c*(1+n))}const uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)+p.getZ(i)*.6)*.12;uv[i*2+1]=(p.getY(i)+p.getZ(i)*.3)*.12}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.computeVertexNormals();const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:st,color:'#d8cabb',bumpMap:st,bumpScale:10,roughness:1}));o.position.set(x,y,z);o.scale.set(k,k*sy,k);o.castShadow=o.receiveShadow=true;S.add(o)};
rock(-84,14,-82,27,1.35);rock(86,3,-64,14,.85);rock(62,0,-92,10,.8)}

// state
const z0={a:0,lap:0,peel:0,myc:0,gift:0,out:0},open={...z0,a:180},now={...z0},steps={closed:z0,open,out:{...open,lap:1},peel:{...open,lap:2,peel:1},gift:{...open,lap:2,peel:1,myc:1,gift:1},give:{a:0,lap:2,peel:1,myc:1,gift:1,out:1}};
let anim=null,ghost=false;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const build=kind=>{const {K,anchor,trayY,bandW,flapFilm}=plans[kind],G=new THREE.Group(),ghosts=[];S.add(G);
// box from min corner to max corner, with the stone side on one face
const panel=(p,a,b,face,ghost)=>{const s=a.map((v,i)=>b[i]-v),m=Array(6).fill(M.rust);const ax=s.indexOf(Math.min(...s));for(let i=0;i<6;i++)if(i>>1!==ax)m[i]=M.core;if(face>=0)m[face]=M.stone;
 const g=new THREE.BoxGeometry(...s),uv=g.attributes.uv,n=[[2,1],[2,1],[0,2],[0,2],[0,1],[0,1]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*s[n[f][0]]/24+.13,uv.getY(i)*s[n[f][1]]/24+.2)}
 const o=new THREE.Mesh(g,m);o.position.set(...a.map((v,i)=>(v+b[i])/2));o.castShadow=o.receiveShadow=true;p.add(o);if(ghost)ghosts.push(o);return o};
const {t,W,D,H,FX,FZ,FH,TX,TZ,TW}=K,T=W/2,e=.03;
panel(G,[-T,0,-D/2+t],[T,t,D/2-t],3);
const lidSide=[],lids=[],fills=[];
const door=side=>{const piv=new THREE.Group(),g=new THREE.Group(),h=new THREE.Group();piv.position.x=side*T;g.scale.x=side;piv.add(g);G.add(piv);
 panel(g,[-t,0,-D/2],[0,H,D/2],0);h.position.y=H;g.add(h);lids.push(h);panel(h,[-T+e,-t,-D/2],[-t,0,D/2],2);const fill=panel(h,[-t,-t,-D/2],[0,0,D/2],2);fill.material=M.rust;fills.push(fill);
 for(const u of[-1,1]){const f=new THREE.Group();f.position.z=u*D/2;h.add(f);const o=panel(f,[-T+e,-H,u>0?-t:0],[-t-.1,-t,u>0?0:t],u>0?4:5);lidSide.push({f,u,o})}
 return piv};
const doors=[door(-1),door(1)];
const label=(w,h,f)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex(w*60|0,h*60|0,f),transparent:true,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;return m};
const lidL=new THREE.Group();lidL.position.y=H;doors[0].add(lidL);
// printing inside the flaps
const lidR=new THREE.Group();lidR.position.y=H;doors[1].add(lidR);
// seaweed film: a sheet that rolls itself off. u runs from the edge you start peeling at
const film=(w,h,art,axis)=>{const cv=document.createElement('canvas');cv.width=axis==='z'?1024:2048;cv.height=Math.round(cv.width*h/w);const g2=cv.getContext('2d');art(w,h)(g2,cv.width);
 const full=document.createElement('canvas');full.width=cv.width;full.height=cv.height;const q=full.getContext('2d');q.fillStyle='#2a2c22';q.fillRect(0,0,cv.width,cv.height);seed=11;for(let i=0;i<70;i++){q.strokeStyle=i%2?'#3c412f55':'#1f221855';q.lineWidth=8+rnd()*40;q.beginPath();const y=rnd()*cv.height;q.moveTo(-50,y);q.bezierCurveTo(cv.width*.3,y+rnd()*200-100,cv.width*.6,y+rnd()*200-100,cv.width+50,y+rnd()*160-80);q.stroke()}q.drawImage(cv,0,0);
 const tx=new THREE.CanvasTexture(full);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=16;
 const n=90,L=axis==='z'?h:w,g=new THREE.BufferGeometry(),pos=new Float32Array((n+1)*6),uv=[],ix=[];
 for(let i=0;i<=n;i++){const k=i/n;for(const v of[0,1])uv.push(...(axis==='z'?[v,k]:axis==='-x'?[k,v]:[1-k,v]));if(i<n){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tx,transparent:true,side:THREE.DoubleSide,roughness:.38,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=m.castShadow=true;m.frustumCulled=false;
 const R0=1.5,max=2.7;
 m.peel=p=>{m.visible=p<.995;const f=Math.min(1,p/.8)*(L+1),off=Math.max(0,(p-.75)/.25);m.material.opacity=1-off;m.castShadow=off<.3;
  for(let i=0;i<=n;i++){const u=i/n*L,s0=f-u;let a=u,y=0;if(s0>0){const th=Math.min(max,s0/R0);a=f-R0*Math.sin(th);y=R0*(1-Math.cos(th));const rest=s0-R0*max;if(rest>0){a-=rest*Math.cos(max);y+=rest*Math.sin(max)}}
   y+=off*6+.005;for(const v of[0,1]){const c=(v-.5),o=(i*2+v)*3;if(axis==='z'){pos[o]=c*w;pos[o+2]=L/2-a}else{pos[o]=(axis==='-x'?1:-1)*(a-L/2);pos[o+2]=-c*h}pos[o+1]=y}}
  g.attributes.position.needsUpdate=true;g.computeVertexNormals()};m.peel(0);m.sheet=full;return m};
const pw=flapFilm.w,ph=flapFilm.h,inFilms=[[lidL,guide(kind),1,'#art-'+kind+'-a','-x'],[lidR,again(kind),-1,'#art-'+kind+'-b','+x']].map(([par,fn,s,id,ax])=>{const flip=new THREE.Group();flip.rotation.z=Math.PI;flip.position.set(s*(T/2+.05),-t-.015,0);const m=film(pw,ph,fn,ax);flip.add(m);par.add(flip);$(id).src=m.sheet.toDataURL('image/png');return m});
// frame
const fy=t+FH;panel(G,[-FX/2,t,FZ/2-t],[FX/2,fy,FZ/2],-1,true);panel(G,[-FX/2,t,-FZ/2],[FX/2,fy,-FZ/2+t],-1);
for(const s of[-1,1]){panel(G,[s*FX/2-(s>0?t:0),t,-FZ/2+t],[s*FX/2+(s>0?0:t),fy,FZ/2-t],-1);for(const z of[-K.SZ,K.SZ]){const q=new THREE.Mesh(new THREE.BoxGeometry(t+.04,.3,K.SW+.2),M.dark);q.position.set(s*(FX/2-t/2),K.slotY,z);G.add(q)}}
// tray and what rides in it
const tray=new THREE.Group();G.add(tray);
panel(tray,[-TX/2,0,-TZ/2],[TX/2,t,TZ/2],-1);
const fa=-K.finger/2,fb=K.finger/2,catches=[];
for(const s of[-1,1]){const z0=s*TZ/2-(s>0?t:0),z1=z0+t;panel(tray,[-TX/2,t,z0],[TX/2,TW,z1],-1,s>0);
 for(const[a,b,h]of[[-TZ/2+t,fa,TW],[fa,fb,K.notch],[fb,TZ/2-t,TW]])panel(tray,[s*TX/2-(s>0?t:0),t,a],[s*TX/2+(s>0?0:t),h,b],-1);
 for(const cz of[-K.CZ,K.CZ]){const p=new THREE.Group();p.position.set(s*TX/2,TW,cz);tray.add(p);const o=panel(p,[-.06,-K.catchL,-K.catchW/2],[.06,0,K.catchW/2],-1);o.material=M.kraft;catches.push({p,s})}}
const rb=(p,m,x,y,z,px,py,pz,r=.25)=>{const o=new THREE.Mesh(new RoundedBoxGeometry(x,y,z,3,r),m);o.position.set(px,py,pz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const myc=new THREE.Group(),lap=new THREE.Group(),gift=new THREE.Group();tray.add(myc,lap,gift);
// two long mycelium halves, front and back, with a finger gap between them at each end
const boxUV=g=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));const a=ax>ay&&ax>az?p.getZ(i):p.getX(i),b=ay>=ax&&ay>=az?p.getZ(i):p.getY(i);u.setXY(i,a/13+.4,b/13+.3)}return g};
const ix=K.IX/2-.03,iz=K.IZ/2-.03,{IT,base,mycH}=K;
const mb=(x0,x1,y1,z0,z1)=>{const o=rb(myc,M.myc,x1-x0,y1,z1-z0,(x0+x1)/2,t+y1/2,(z0+z1)/2,.28);boxUV(o.geometry);return o};
const iL=IT.x/2,c=.06;
for(const u of[-1,1]){const z=(a,b)=>u>0?[a,b]:[-b,-a],zi=fb;
 mb(-ix,ix,base,...z(zi,iz));mb(-ix,ix,mycH,...z(IT.z/2+c,iz));
 mb(-ix,-iL-c,mycH,...z(zi,iz));mb(iL+c,ix,mycH,...z(zi,iz))}
const item=new THREE.Group();lap.add(item);const gold=new THREE.MeshStandardMaterial({color:'#4a453f',metalness:.8,roughness:.4});
if(kind==='keyboard'){const kbG=item,KB=IT,kbX=0;
// keyboard
const key=new THREE.MeshStandardMaterial({color:'#252526',roughness:.75}),key2=new THREE.MeshStandardMaterial({color:'#1b1b1c',roughness:.75});
rb(kbG,M.lap,KB.x,1.7,KB.z,kbX,t+base+.85,0,.35);
const o1=Array(13).fill(1),rows=[[...o1,2,1],[1.5,...o1.slice(1),1.5,1],[1.75,...o1.slice(2),2.25,1],[2.25,...o1.slice(3),1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]],pu=1.86,pz=1.92;
rows.forEach((row,j)=>{let x=kbX-8*pu;row.forEach((w,i)=>{const mod=w!==1&&w!==6.25||i===row.length-1||j===4&&w===1;const k=rb(kbG,j===0&&i===0?gold:mod?key2:key,w*pu-.2,.9,pz-.2,x+w*pu/2,t+base+KB.y-.45,(j-2)*pz,.16);k.castShadow=false;x+=w*pu})});
}else{const MS=IT,msG=item;
const mg=new THREE.SphereGeometry(1,64,32,0,Math.PI*2,0,Math.PI/2),mp=mg.attributes.position;
for(let i=0;i<mp.count;i++){const x=mp.getX(i),y=mp.getY(i),z=mp.getZ(i),pw=v=>Math.sign(v)*Math.abs(v)**.8;const zz=pw(z);mp.setXYZ(i,pw(x)*MS.x/2*(1-.07*zz*zz)*.98,Math.abs(y)**.75*MS.y*(1-.12*Math.max(0,-zz)),zz*MS.z/2)}
mg.computeVertexNormals();const ms=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({color:'#1d1d1e',roughness:.55,metalness:.2}));ms.position.set(0,t+base,0);ms.castShadow=ms.receiveShadow=true;msG.add(ms);
const wheel=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.7,32),gold);wheel.rotation.z=Math.PI/2;wheel.position.set(0,t+base+2.75,-3);msG.add(wheel);
const turn=new THREE.Group();turn.add(ms,wheel);msG.add(turn)}
// sample gift: scarf, candle, book
const wool=new THREE.MeshStandardMaterial({roughness:1,map:tex(512,512,(g,w,h)=>{g.fillStyle='#4d5a3c';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle=x%128<32?'#d9cfb8':'#3f4b31';g.fillRect(x,0,9,h)}})});wool.bumpMap=wool.map;wool.bumpScale=3;
const kb=kind==='keyboard',jx=kb?4.2:0,jz=kb?0:3.8;if(kb)for(let i=0;i<3;i++)rb(gift,wool,16.4-i*.3,1.15,13.4-i*.3,-8.2,t+.6+i*1.1,0,.55);
const cream=new THREE.MeshStandardMaterial({color:'#e8dcc4',roughness:.6}),jar=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.4,4,48),cream);jar.position.set(jx,t+2,jz);const lid=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.6,.5,48),M.kraft);lid.position.set(jx,t+4.05,jz);
for(const o of[jar,lid]){o.castShadow=o.receiveShadow=true;gift.add(o)}
rb(gift,new THREE.MeshStandardMaterial({color:'#8a6748',roughness:.8}),kb?8.2:8.6,2.4,kb?12.4:6.4,kb?12.3:0,t+1.2,kb?0:-3.8,.12);
// strips
const strips=[-K.SZ,K.SZ].map(z=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(36),3));const uv=[];for(let i=0;i<6;i++)uv.push(i/5*2,0,i/5*2,.15);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const ix=[];for(let i=0;i<5;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);const m=new THREE.Mesh(g,M.kraft);m.castShadow=true;m.frustumCulled=false;G.add(m);return{g,z}});
// band, one printed face per side
const bandM=new THREE.Group();G.add(bandM);
const bm=new THREE.MeshStandardMaterial({map:stoneT,bumpMap:stoneT,bumpScale:2,roughness:.75,transparent:true});const bx=(x,y,z,px,py,pz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),bm);o.position.set(px,py,pz);o.castShadow=true;bandM.add(o)};
bx(bandW,.06,D+.24,0,H+.05,0);bx(bandW,H+.06,.06,0,H/2,D/2+.07);bx(bandW,H+.06,.06,0,H/2,-D/2-.07);
const face=f=>{const m=label(bandW,D,f);m.position.y=H+.1;bandM.add(m);return m};
const font=(g,s)=>{g.fillStyle='#eaddc6';g.font=`${s}px Outfit,sans-serif`;g.textBaseline='middle'};
const bandFilm=film(bandW,ph,brand(kind),'z');bandFilm.position.y=H+.13;bandM.add(bandFilm);
const faceB=face((g,w,h)=>{font(g,70);g.fillText('to',50,h-480);g.fillText('from',50,h-270);g.strokeStyle='#eaddc6';g.lineWidth=3;for(const y of[h-400,h-190]){g.beginPath();g.moveTo(50,y);g.lineTo(w-50,y);g.stroke()}});

const tags=[()=>now.a>170&&now.peel<.05&&[-T-H-T*.5,.5,-D/2],()=>now.a>170&&now.peel<.05&&[T+H+T*.5,2,-D/2],()=>now.a>170&&now.peel>.98&&[T+H+T*.5,.5,0],()=>now.lap<.05&&now.a>80&&[kb?5:0,tray.position.y+(kb?5:6.4),0],()=>now.myc<.05&&now.a>80&&[kb?-TX/4:TX/2-1,tray.position.y+t+(kb?mycH:2),kb?-TZ/2+1:TZ/2-1],()=>now.myc<.05&&now.a>80&&[-TX/2,tray.position.y+1.4,0],()=>now.gift>.9&&now.a>80&&[0,tray.position.y+1,TZ/2],()=>now.a>170&&[T+2.2,1.2,K.SZ]];
const apply=()=>{const a=Math.min(90,now.a)*Math.PI/180,back=Math.max(0,now.a-90)*Math.PI/180;for(const h of lids)h.rotation.z=-back;lidL.rotation.z=back;lidR.rotation.z=-back;for(const f of fills)f.visible=back>0;for(const{f,u,o}of lidSide){f.rotation.x=-u*back*K.lean/90;o.visible=!(ghost&&u>0&&now.a<90)}doors[0].rotation.z=a;doors[1].rotation.z=-a;
 const y=trayY(a);tray.position.y=y;const up=Math.min(1,y/trayY(9));for(const{p,s}of catches)p.rotation.z=s*Math.asin((up>.985?K.catchOut:K.gapX-.1)/K.catchL);
 const[ax,ay]=anchor(a,K.d);for(const{g,z}of strips){const p=[[-T-ax,ay],[-T-K.sx,K.slotY],[-TX/2,y-.04],[TX/2,y-.04],[T+K.sx,K.slotY],[T+ax,ay]],q=g.attributes.position;p.forEach(([x,yy],i)=>{q.setXYZ(i*2,x,yy+.02,z-K.SW/2);q.setXYZ(i*2+1,x,yy+.02,z+K.SW/2)});q.needsUpdate=true;g.computeVertexNormals()}
 const up1=Math.min(1,now.lap);lap.position.y=now.lap*(kb?8:4.2);lap.visible=now.lap<1.98;item.rotation.x=up1*.3;item.scale.setScalar(Math.min(1,Math.max(.01,2-now.lap)));inFilms.forEach((f,i)=>f.peel(Math.min(1,Math.max(0,now.peel*1.25-i*.25))));bandFilm.peel(now.out);myc.position.y=now.myc*12;myc.visible=now.myc<.98;
 gift.visible=now.gift>.02;gift.position.y=(1-now.gift)*12;
 const b=Math.max(0,1-now.a/5);bandM.visible=b>.01;bandM.position.y=(1-b)*3;bm.opacity=b;faceB.material.opacity=b;bandFilm.material.opacity*=b;
 for(const o of ghosts)o.visible=!ghost;
 return y-trayY(0)};
return {G,K,apply,tags}};
const boxes={keyboard:build('keyboard'),mouse:build('mouse')};
let view='both';const names=['Guide and QR code','Peel off seaweed film','No branding left','','Mycelium','Finger gap','Tray','Lift strip'];
const tagEl=[...names,'Keyboard box','Mouse box'].map(s=>{const b=document.createElement('span');b.textContent=s;$('#tags').append(b);return b});
const pair={keyboard:[-1,0],mouse:[1,0]};
const v=new THREE.Vector3();
// step back as the flaps open so everything stays in view
const fit=()=>{const o=Math.min(1,now.a/60),tan=Math.tan(cam.fov*Math.PI/360),mid=Math.sin(Math.PI*Math.min(1,now.a/180)),A=boxes.keyboard.K,B=boxes.mouse.K,wide=K=>K.W/2+o*(K.H+K.W/2),gap=5;
 let half,tall;if(view==='both'){const a=wide(A),b=wide(B),all=a*2+b*2+gap;boxes.keyboard.G.position.x=-all/2+a;boxes.mouse.G.position.x=all/2-b;half=all/2+(o?5:7);tall=78+mid*30}else{boxes[view].G.position.x=0;half=wide(boxes[view].K)+(view==='mouse'?5:7);tall=view==='mouse'?66+Math.min(1,now.a/60)*20:74+mid*72}
 const need=Math.max(tall,half*(cam.aspect<1?.92:1.04)/tan/cam.aspect);S.fog.near=need;S.fog.far=need+110;const dir=cam.position.clone().sub(ctl.target).setLength(need);cam.position.copy(ctl.target).add(dir);cam.lookAt(ctl.target);cam.updateMatrixWorld()};
const draw=()=>{let up=0;for(const k in boxes){const b=boxes[k];b.G.visible=view==='both'||view===k;if(b.G.visible)up=b.apply()}fit();
 $('#ang').value=now.a;$('#read').textContent=`Flaps ${Math.round(now.a)}°, tray up ${up.toFixed(1)} cm`;
 R.render(S,cam);const w=host.clientWidth,h=host.clientHeight;
 const put=(el,p)=>{el.hidden=!p;if(p){v.set(...p).project(cam);const half=el.offsetWidth/2+8;el.style.transform=`translate(${Math.min(w-half,Math.max(half,(v.x+1)/2*w))}px,${(1-v.y)/2*h}px) translate(-50%,-100%)`}},on=$('#names').checked;
 tagEl[3].textContent=view==='mouse'?'Mouse':'Keyboard';for(let i=0;i<8;i++)put(tagEl[i],on&&view!=='both'&&boxes[view].tags[i]());
 ['keyboard','mouse'].forEach((k,i)=>put(tagEl[8+i],on&&view==='both'&&(now.a<5||now.a>170)&&[boxes[k].G.position.x,now.a>90?13:boxes[k].K.H+3.5,0]))};
const size=()=>{const w=host.clientWidth,h=host.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;
 cam.setViewOffset(w,h,0,document.body.classList.contains('present')?h*.01:-h*.07,w,h);draw()};
ctl.addEventListener('change',draw);
const mark=k=>document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k));
let last='closed';const go=k=>{last=k;mark(k);const to=steps[k];cancelAnimationFrame(anim);if(still){Object.assign(now,to);draw();return}
 const from={...now},ms=to.out>from.out?5200:Math.abs(to.a-from.a)>5?3200:to.peel>from.peel?3400:1700,t0=performance.now();const f=n=>{const p=Math.min(1,(n-t0)/ms),s=p<.5?4*p**3:1-((-2*p+2)**3)/2;
  for(const q in now)now[q]=from[q]+(to[q]-from[q])*s;
  if(to.out>from.out){const e=x=>x<.5?4*x**3:1-((-2*x+2)**3)/2;now.a=from.a+(to.a-from.a)*e(Math.min(1,p/.55));now.out=e(Math.max(0,(p-.6)/.4))}
  if(to.gift!==from.gift&&to.gift){now.lap=Math.min(2,from.lap+p*4);now.myc=Math.min(1,p*2.2);now.gift=Math.max(0,(s-.5)*2)}
  draw();if(p<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go(b.dataset.s));
$('#ang').oninput=ev=>{cancelAnimationFrame(anim);if(now.gift<1)Object.assign(now,{lap:0,gift:0,myc:0,peel:0,out:0});else Object.assign(now,{lap:2,myc:1,peel:1,out:1});now.a=+ev.target.value;mark('');draw()};
$('#ghost').onchange=ev=>{ghost=ev.target.checked;draw()};$('#names').onchange=draw;
const ro=new ResizeObserver(size);ro.observe(host);size();
// the step buttons and material pictures are photos of these same models
const photos=f=>{const sv=ctl.target.clone(),cp=cam.position.clone(),st={...now},nm=$('#names').checked;$('#names').checked=false;
 f((w,h)=>{R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.clearViewOffset();cam.updateProjectionMatrix()},id=>{$(id).src=canvas.toDataURL('image/jpeg',.86)});
 Object.assign(now,st);$('#names').checked=nm;ctl.target.copy(sv);cam.position.copy(cp);size()};
const thumbs=()=>photos((shot,pic)=>{shot(560,350);for(const k in steps){Object.assign(now,steps[k],k==='peel'?{peel:.5}:{});draw();pic('#t-'+k)}});
const setView=k=>{view=k;document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));draw();thumbs()};
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>setView(b.dataset.v));
photos((shot,pic)=>{view='keyboard';shot(760,520);const close=(id,st,p,q)=>{Object.assign(now,z0,st);draw();cam.position.set(...p);cam.lookAt(...q);R.render(S,cam);pic(id)};
 close('#m-board',{},[16,24,34],[2,5,2]);close('#m-strip',open,[46,17,24],[19.5,2.5,0]);close('#m-myc',{...open,lap:2},[-19,20,26],[-4,5,1]);close('#m-film',{...open,lap:2,peel:.42},[-52,34,17],[-33,2,0])});
$('#names').checked=innerWidth>700;setView('both');
const shoot=(v,st,p,q,fov=28,g=false,fog=1)=>{view=v;ghost=g;Object.assign(now,z0,st);draw();cam.clearViewOffset();cam.fov=fov;cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...q);const L=cam.position.length();S.fog.near=L*fog;S.fog.far=L*fog+120;R.render(S,cam)};
// presenting: full screen, arrows step through, 1 2 3 switch boxes
const order=Object.keys(steps),inFS=()=>document.body.classList.contains('present'),present=on=>{document.body.classList.toggle('present',on);$('#fs').textContent=on?'Exit full screen':'Full screen';if(on)scrollTo(0,0);size()};
const toggle=()=>{const on=!inFS();present(on);if(on)document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()};
$('#fs').onclick=()=>{toggle();$('#fs').blur()};document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&inFS())present(false)});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const d={ArrowRight:1,ArrowLeft:-1,PageDown:1,PageUp:-1}[e.key];
 if(e.key==='f')toggle();else if(e.key==='Escape'&&inFS())toggle();else if('123'.includes(e.key))setView(['both','keyboard','mouse'][e.key-1]);
 else if(d&&e.target.id!=='ang'){e.preventDefault();const i=order.indexOf(last);go(order[Math.max(0,Math.min(order.length-1,i+d))])}});
window.stone={now,steps,draw,go,cam,ctl,setView,shoot,boxes};
if(still){go('open')}else setTimeout(()=>go('open'),500);
})();
