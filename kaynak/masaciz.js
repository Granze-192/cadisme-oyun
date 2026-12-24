// Bahis masası düzenleri. Aynı çizim hem 3B masada hem oyun panelinde kullanılır.
import {RKIR,CARKLAR,SB_TOP} from './oyunlar.js';
import {DF,YF} from './yap.js';
const K='#b3202f',S='#1a161c',Y='#0c5a40',A='#0f6b4c';
const h=(k,x,y,w,b,t,f=null,o={})=>({k,x,y,w,h:b,t,f,...o});
const rul=[h('n0',0,0,1,3,'0','#13804a')];for(let n=1;n<37;n++)rul.push(h('n'+n,1+Math.floor((n-1)/3),2-(n-1)%3,1,1,String(n),RKIR.has(n)?K:S));
for(let i=0;i<3;i++){rul.push(h('s'+(3-i),13,i,1,1,'3x',null,{kc:1}));rul.push(h('d'+(i+1),1+i*4,3,4,1,['1-12','13-24','25-36'][i]))}
[['kuc','1-18'],['cif','ÇİFT'],['kir','KIRMIZI',K],['siy','SİYAH',S],['tek','TEK'],['buy','19-36']].forEach(([k,t,f],i)=>rul.push(h(k,1+i*2,4,2,1,t,f)));
const sb=[h('kuc',0,0,2,2,'KÜÇÜK',null,{a:'4-10 · 2x'}),h('tek',2,0,2,1,'TEK',null,{a:'2x'}),h('cif',2,1,2,1,'ÇİFT',null,{a:'2x'}),h('uc',4,0,4,2,'ÜÇÜ AYNI','#6a1030',{a:'33x'}),h('buy',10,0,2,2,'BÜYÜK',null,{a:'11-17 · 2x'}),h('_',8,0,2,2,'','#0a4a34')];
for(let t=4;t<18;t++)sb.push(h('t'+t,(t-4)*12/14,2,12/14,1.4,String(t),null,{a:SB_TOP[t]+1+'x'}));for(let i=1;i<7;i++)sb.push(h('z'+i,(i-1)*2,3.4,2,1.6,'',null,{zar:i}));
export const DUZEN={rul:{W:14,H:5,L:rul},
 bak:{W:10,H:4.2,L:[h('cfo',0,0,3,1.1,'OYUNCU ÇİFT','#1d4f8a',{a:'12x'}),h('ber',3,0,4,1.1,'BERABERE','#2f7a3a',{a:'9x'}),h('cfb',7,0,3,1.1,'BANKER ÇİFT','#8a1d2c',{a:'12x'}),h('ban',0,1.1,10,1.55,'BANKER',K,{a:'1,95x'}),h('oyn',0,2.65,10,1.55,'OYUNCU','#1f5fb0',{a:'2x'})]},
 sb:{W:12,H:5,L:sb.filter(x=>x.k!=='_')},
 dev:{W:6,H:1.6,L:Object.entries(CARKLAR.dev.tur).map(([k,v],i)=>h(k,i,0,1,1.6,v[2],CARKLAR.dev.renk[k],{a:v[1]+'x',koyu:k==='x50'||k==='x1'||k==='x3'}))},
 kov:{W:4,H:1.4,L:Object.entries(CARKLAR.kov.tur).map(([k,v],i)=>h(k,i,0,1,1.4,v[2].toLocaleUpperCase('tr'),CARKLAR.kov.renk[k],{a:v[1]+'x',koyu:k==='sr'}))}};
export const bul=(n,u,v)=>{const D=DUZEN[n];u*=D.W;v*=D.H;const e=D.L.find(q=>u>=q.x&&u<q.x+q.w&&v>=q.y&&v<q.y+q.h);return e&&e.k};
const CIP=['#e84a6f','#2f9ae0','#f4b52e','#4fb35a','#a05ae0','#ff7a2b','#38c8b8','#f3ede0'];
export const kisa=n=>n>=1e9?(n/1e9).toFixed(n>=1e10?0:1)+'Mr':n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+'M':n>=1e4?Math.floor(n/1e3)+'B':n>=1e3?(n/1e3).toFixed(1).replace('.0','')+'B':String(n);
export function zarCiz(c,x,y,s,n,f='#fffaf0',p='#17141d'){c.fillStyle=f;c.beginPath();c.roundRect(x-s/2,y-s/2,s,s,s*.2);c.fill();c.fillStyle=n===1||n===4?'#c8283c':p;const q=s*.26,N={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]}[n]||[];for(const[a,b]of N){c.beginPath();c.arc(x+a*q,y+b*q,s*.1,0,7);c.fill()}}
export function cipCiz(c,x,y,r,a,renk){c.save();c.shadowColor='#0008';c.shadowBlur=r*.4;c.shadowOffsetY=r*.15;c.fillStyle=renk;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();c.strokeStyle='#fff';c.lineWidth=r*.22;c.setLineDash([r*.42,r*.63]);c.beginPath();c.arc(x,y,r*.86,0,7);c.stroke();c.setLineDash([]);c.fillStyle='#fffaf0';c.beginPath();c.arc(x,y,r*.64,0,7);c.fill();c.fillStyle='#17141d';c.font=`800 ${r*.66}px ${YF}`;c.textAlign='center';c.textBaseline='middle';c.fillText(kisa(a),x,y+r*.05,r*1.2)}
// kazanan: k -> bool
export function masaCiz(c,W,H,n,bets=[],pl={},kazanan=null,ust=null){const D=DUZEN[n],u=W/D.W,v=H/D.H;c.clearRect(0,0,W,H);c.fillStyle=n==='bak'?'#0c4a6a':Y;c.fillRect(0,0,W,H);
 for(const q of D.L){const x=q.x*u,y=q.y*v,w=q.w*u,b=q.h*v;c.fillStyle=q.f||A;c.fillRect(x,y,w,b);if(ust===q.k){c.fillStyle='#ffffff2e';c.fillRect(x,y,w,b)}if(kazanan){if(kazanan(q.k)){c.fillStyle='#ffe07a66';c.fillRect(x,y,w,b)}else{c.fillStyle='#0006';c.fillRect(x,y,w,b)}}
  c.strokeStyle='#f6e7c8';c.lineWidth=Math.max(1.5,W/500);c.strokeRect(x,y,w,b);const ry=q.koyu?'#17141d':'#fff6e0';c.fillStyle=ry;c.textAlign='center';c.textBaseline='middle';
  if(q.zar){zarCiz(c,x+w*.3,y+b/2,Math.min(w*.4,b*.62),q.zar);c.font=`700 ${b*.2}px ${YF}`;c.fillStyle=ry;c.fillText('1 · 2 · 3',x+w*.72,y+b*.38,w*.45);c.fillText('2x 3x 12x',x+w*.72,y+b*.64,w*.5)}
  else{let s=Math.min(b*(q.a?.4:.52),w*.62);c.font=`${s}px ${DF}`;const m=c.measureText(q.t).width;if(m>w*.86){s*=w*.86/m;c.font=`${s}px ${DF}`}c.fillText(q.t,x+w/2,y+b*(q.a?.42:.53));if(q.a){c.font=`700 ${Math.min(b*.2,w*.26)}px ${YF}`;c.fillText(q.a,x+w/2,y+b*.78,w*.9)}}}
 const G={};for(const b of bets)(G[b.k]=G[b.k]||[]).push(b);const P=Object.keys(pl);for(const k in G){const q=D.L.find(z=>z.k===k);if(!q)continue;const x=(q.x+q.w/2)*u,y=(q.y+q.h/2)*v,r=Math.min(u*(n==='rul'?.4:.36),q.w*u*.4,q.h*v*.36,H*.16);G[k].forEach((b,i)=>cipCiz(c,x+(i-(G[k].length-1)/2)*r*1.15,y-(i%2)*r*.3,r,b.a,CIP[Math.max(0,P.indexOf(b.p))%8]))}}
export const cipRenk=(pl,p)=>CIP[Math.max(0,Object.keys(pl).indexOf(p))%8];
