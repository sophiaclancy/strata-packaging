// every size in cm. the 3D boxes and the cut plans both read from here
// ProArt KD300, and ProArt MD300. finger gaps are on the left and right ends, where your hands go
export const items={keyboard:{x:30.6,y:2.7,z:10.9,SW:3,SZ:5.75,CZ:3.15,catchW:1.8,BW:8},mouse:{x:7.2,y:4.2,z:11.8,SW:2.2,SZ:5.4,CZ:3.1,catchW:1.8,BW:6}};
export const make=kind=>{
const IT=items[kind], {SW,SZ,CZ,catchW,BW}=IT, t=.2;
const rim=1.4, base=1, mycH=4, rimZ=1.8, finger=4, gapX=1, gapZ=.3;
const IX=IT.x+2*rim, IZ=IT.z+2*rimZ, TX=IX+2*t, TZ=IZ+2*t;     // tray inside, outside
const FH=4.8, FX=TX+2*gapX+2*t, FZ=TZ+2*gapZ+2*t;                  // inner frame outside
const slotY=4.4, y0=.3, sag=.5, TW=2.2, notch=.8;
const W=FX+.1+2*t, Dp=FZ+.1+2*t, H=y0+t+Math.max(mycH,base+IT.y)+.8+t;   // shell outside, 8 mm of air on top
const L0=Math.hypot(gapX,slotY-y0), Lend=Math.hypot(gapX,sag);
const sx=-(t+.05);
const anchor=(a,d)=>[-t*Math.cos(a)+d*Math.sin(a), t*Math.sin(a)+d*Math.cos(a)];
const span=(a,d)=>{const[x,y]=anchor(a,d);return Math.hypot(x-sx,y-slotY)};
const pull=(a,d)=>span(a,d)-span(0,d);
let lo=.3,hi=slotY;for(let i=0;i<50;i++){const m=(lo+hi)/2;pull(Math.PI/2,m)<L0-Lend?lo=m:hi=m}
const d=(lo+hi)/2;                                                 // strip anchor height on the end wall
const trayY=a=>{const L=L0-Math.max(0,pull(Math.min(a,Math.PI/2),d));return slotY-Math.sqrt(Math.max(0,L*L-gapX*gapX))};
// catch tab: hangs off the top of the tray's end wall, leans out, lands on the frame rim
const catchOut=gapX+.12, catchDrop=trayY(Math.PI/2)+TW-(t+FH)-.02, catchL=Math.hypot(catchOut,catchDrop);
const K={t,IT,rim,base,mycH,rimZ,finger,gapX,gapZ,IX,IZ,TX,TZ,FX,FZ,FH,W,D:Dp,H,slotY,y0,sag,SW,SZ,TW,notch,d,sx,lean:35,L0,CZ,catchW,catchOut,catchL};
const P=a=>'M'+a.map(p=>p.map(v=>+v.toFixed(3)).join(' ')).join('L'), Z=a=>P(a)+'Z';
const T=W/2, X1=T, X2=T+H, X3=X2+W, X4=X3+H, X5=X4+T, g=1.6, c=.5;
const top=[[0,0],[0,-H],[X1-.1,-H],[X1-.1,0],[X4+.1,0],[X4+.1,-H],[X5,-H],[X5,0]];
const shell={name:'Shell, 1 piece',note:'One sheet with no glue. The flaps fall back flat, but their side walls only lean out a little, so each flap moves as one piece. Score the side walls lightly so they stay up.',
 box:[0,-H,X5,Dp+2*H],area:X5*Dp+4*T*H,
 cut:[Z([...top,...top.slice().reverse().map(([x,y])=>[x,Dp-y])]),
  ...[X2-d,X3+d].flatMap(x=>[-SZ,SZ].map(z=>P([[x,Dp/2+z-SW/2-.1],[x,Dp/2+z+SW/2+.1]])))],
 fold:[...[X1,X2,X3,X4].map(x=>P([[x,0],[x,Dp]])),...[0,Dp].flatMap(y=>[P([[0,y],[X1-.1,y]]),P([[X4+.1,y],[X5,y]])])],
 text:[['Flap',X1/2,Dp/2],['Floor',(X2+X3)/2,Dp/2],['Flap',(X4+X5)/2,Dp/2]]};
const tb=1.8, q=catchW/2, m=TZ/2, F=finger/2, CL=TW+catchL;
// one end of the tray, top to bottom: tab, finger dip, tab
const tabAt=z=>[[TW,z-q],[CL,z-q],[CL,z+q],[TW,z+q]], end=[...tabAt(-CZ),[TW,-F],[notch,-F+.5],[notch,F-.5],[TW,F],...tabAt(CZ)];
const tray={name:'Tray, 1 piece',note:'The dips on both ends are for your fingers. The lil tabs next to them catch on the frame and hold the tray up.',
 box:[-CL,-TW,TX+2*CL,TZ+2*TW],area:TX*TZ+2*TW*(TX+TZ)+4*TW*tb+4*catchW*catchL,
 cut:[Z([[0,-TW],[TX,-TW],[TX,0],[TX+.3,-tb],[TX+TW,-tb],...end.map(([a,z])=>[TX+a,m+z]),[TX+TW,TZ+tb],[TX+.3,TZ+tb],[TX,TZ],[TX,TZ+TW],[0,TZ+TW],[0,TZ],[-.3,TZ+tb],[-TW,TZ+tb],...end.map(([a,z])=>[-a,m-z]),[-TW,-tb],[-.3,-tb],[0,0]])],
 fold:[Z([[0,0],[TX,0],[TX,TZ],[0,TZ]]),...[[-TW,0],[TX,TX+TW]].flatMap(([a,b])=>[0,TZ].map(y=>P([[a,y],[b,y]]))),...[-TW,TX+TW].flatMap(x=>[-CZ,CZ].map(z=>P([[x,m+z-q],[x,m+z+q]])))],
 text:[['Tray floor',TX/2,TZ/2]]};
const fl=1.5, FL=FX+FZ, sy=t+FH-slotY;
const frame={name:'Inner frame, cut 2',note:'A low wall around the tray. The lift strips come out through the slots.',
 box:[0,0,FL+g,FH+fl],area:2*(FL*(FH+fl)+g*FH),
 cut:[Z([[0,0],[FL,0],[FL+g,c],[FL+g,FH-c],[FL,FH],[FL-.5,FH+fl],[FX+.5,FH+fl],[FX,FH],[FX-.5,FH+fl],[.5,FH+fl],[0,FH]]),
  ...[-SZ,SZ].map(z=>{const x=FX+FZ/2+z,h=SW/2+.1;return Z([[x-h,sy-.15],[x+h,sy-.15],[x+h,sy+.15],[x-h,sy+.15]])})],
 fold:[P([[0,FH],[FL,FH]]),P([[FX,0],[FX,FH]]),P([[FL,0],[FL,FH]])],text:[]};
const SL=TX+2*(L0+span(0,d)+2);
const strip={name:'Lift strip, cut 2',note:'Kraft paper, two layers thick. The 2 cm ends glue into the slits on the shell.',
 box:[0,0,SL,SW],area:2*2*SL*SW,cut:[Z([[0,0],[SL,0],[SL,SW],[0,SW]])],fold:[P([[2,0],[2,SW]]),P([[SL-2,0],[SL-2,SW]])],text:[]};
const b1=Dp+.2, b2=H+.2, BL=2*(b1+b2)+3;
const band={name:'Band, 1 piece',note:'Holds the flaps shut. The to and from lines are printed on it, hidden under the film label.',
 box:[0,0,BL,BW],area:BL*BW,cut:[Z([[0,0],[BL,0],[BL,BW],[0,BW]])],fold:[b1,b1+b2,2*b1+b2,2*(b1+b2)].map(x=>P([[x,0],[x,BW]])),text:[]};
const flapFilm={w:T-.4,h:Dp-4*t};   // sits between the side walls
const r3=(x,w,h)=>Z([[x,0],[x+w,0],[x+w,h],[x,h]]), fw=flapFilm.w, fh=flapFilm.h;
const film={name:'Seaweed film labels, 3 pieces',note:'All the ASUS printing is on these. Two go inside the flaps and the small one covers the band.',
 box:[0,0,2*fw+BW+2,fh],area:0,cut:[r3(0,fw,fh),r3(fw+1,fw,fh),r3(2*fw+2,BW,fh)],fold:[],text:[['Setup',fw/2,fh/2],['Reuse',fw*1.5+1,fh/2],['Band',2*fw+2+BW/2,fh/2]]};
const parts=[shell,tray,frame,strip,band,film];
const board=[shell,tray,frame].reduce((s,p)=>s+p.area,0)/1e4, paper=(strip.area+band.area)/1e4;
return {kind,K,anchor,trayY,flapFilm,parts,bandW:BW,board,paper}};
