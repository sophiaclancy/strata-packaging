// one-colour guide printed inside the flaps, in place of a paper booklet. units are cm
import QR from 'qrcode';
export const links={keyboard:'https://www.asus.com/us/accessories/keyboards/proart/proart-keyboard-kd300/',mouse:'https://www.asus.com/accessories/mice-and-mouse-pads/proart/proart-mouse-md300/techspec/'};
const INK='#f0e4cf',DARK='#2a130b';
const start=(g,px)=>{g.scale(px,px);g.strokeStyle=g.fillStyle=INK;g.lineWidth=.07;g.lineJoin=g.lineCap='round';g.textBaseline='alphabetic'};
const say=(g,s,x,y,z,f='Outfit',al='left')=>{g.font=`300 ${z}px "${f}",sans-serif`;g.textAlign=al;g.fillText(s,x,y)};
const box=(g,x,y,w,h,r=.3)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()};
const line=(g,...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const code=(g,url,x,y,s)=>{const m=QR.create(url,{errorCorrectionLevel:'L'}).modules,n=m.size,q=s/(n+8);g.fillStyle=INK;g.beginPath();g.roundRect(x,y,s,s,.2);g.fill();g.fillStyle=DARK;for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(m.get(r,c))g.fillRect(x+(c+4)*q,y+(r+4)*q,q*1.03,q*1.03);g.fillStyle=INK};
const kbIcon=g=>{box(g,0,0,6.6,2.6);for(let r=0;r<4;r++)for(let c=0;c<11;c++)if(!(r===3&&c>2&&c<7))box(g,.3+c*.555,.25+r*.55,.42,.4,.08);box(g,.3+3*.555,.25+1.65,.42+3*.555,.4,.08)};
const msIcon=(g,x,y)=>{g.beginPath();g.ellipse(x,y,1.5,2.35,0,0,7);g.stroke();line(g,[x,y-2.35],[x,y-1.7]);box(g,x-.2,y-1.7,.4,.95,.2);line(g,[x-1.45,y-.2],[x+1.45,y-.2])};
const at=(g,x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=.07/k;f();g.restore()};
export const guide=kind=>(w,h)=>(g,W)=>{start(g,W/w);
 if(kind==='keyboard'){say(g,'Scan to set up',1.4,2.8,1.5);at(g,1.4,6.6,1.05,()=>kbIcon(g));code(g,links.keyboard,10,4.6,6.4);say(g,'The guide lives here,',1.4,12.9,.9);say(g,'so there’s no paper booklet.',1.4,14.1,.9)}
 else{say(g,'Scan to set up',.75,2.1,.78);at(g,w/2,5.4,.95,()=>msIcon(g,0,0));code(g,links.mouse,.75,8.6,w-1.5);say(g,'The guide lives here,',.75,14.5,.52);say(g,'so there’s no booklet.',.75,15.25,.52)}};
// small drawings, each centred on 0,0
const peelI=g=>{line(g,[.6,-2.9],[-2.4,-2.9],[-2.4,2.9],[2.4,2.9],[2.4,-1.1]);line(g,[.6,-2.9],[2.4,-1.1]);g.beginPath();g.moveTo(.6,-2.9);g.quadraticCurveTo(.1,-.9,-.3,-.2);g.quadraticCurveTo(1.2,-1,2.4,-1.1);g.stroke();line(g,[-1.7,.9],[1.5,.9]);line(g,[-1.7,1.8],[.6,1.8])};
const potI=g=>{line(g,[-1.8,.1],[1.8,.1],[1.3,2.9],[-1.3,2.9],[-1.8,.1]);line(g,[0,.1],[0,-1.9]);for(const s of[-1,1]){g.beginPath();g.ellipse(s*.75,-2.2,.85,.38,s*-.5,0,7);g.stroke()}for(const[a,b]of[[-2.3,-2.9],[2.2,-3.1],[2.6,-1.6],[-2.6,-1.3]])box(g,a-.25,b,.5,.4,.12)};
const giftI=g=>{line(g,[-2.5,.7],[-2.5,2.9],[2.5,2.9],[2.5,.7]);box(g,-1.2,-2.9,2.4,2.2,.1);line(g,[0,-2.9],[0,-.7]);line(g,[-1.2,-1.8],[1.2,-1.8]);line(g,[0,0],[0,1.7]);line(g,[-.45,1.25],[0,1.7],[.45,1.25])};
const steps=[[peelI,'Peel off','the labels'],[potI,'Compost them','+ the mycelium'],[giftI,'Put a','gift in']];
export const again=kind=>(w,h)=>(g,W)=>{start(g,W/w);
 if(kind==='keyboard'){say(g,'Then give it again',1.4,2.8,1.5);steps.forEach(([f,a,b],i)=>{const x=w*(i*2+1)/6+(1-i)*.15;at(g,x,7.9,.92,()=>f(g));say(g,a,x,12.6,.84,'Outfit','center');say(g,b,x,13.7,.84,'Outfit','center')});for(const k of[1,2])line(g,[w*k/3,4.8],[w*k/3,14])}
 else{say(g,'Give it again',.75,2.1,.85);steps.forEach(([f,a,b],i)=>{const y=4.5+i*4.4;at(g,w/2,y,.4,()=>f(g));say(g,a,w/2,y+2,.56,'Outfit','center');say(g,b,w/2,y+2.7,.56,'Outfit','center')})}};
export const brand=kind=>(w,h)=>(g,W)=>{start(g,W/w);say(g,'ProArt',w/2,h/2+.5,w*.26,'Outfit','center');
 say(g,kind==='keyboard'?'Keyboard KD300':'Mouse MD300',w/2,h-1.2,w*.088,'Outfit','center')};
