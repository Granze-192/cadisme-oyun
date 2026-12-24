// Ortak masalar. Yalnızca odayı kuran kişinin tarayıcısında çalışır; cüzdanlar oyuncuların kendisindedir.
import * as O from './oyunlar.js';
const temizK=(o,n=3000)=>{try{const s=JSON.stringify(o||{});return s.length>n?{}:JSON.parse(s)}catch(e){return{}}};
export function Sunucu(saat,yay){
 const masa=()=>({st:'bos',t:0,bets:[],res:null,hist:[]});
 const S={pl:{},rul:masa(),bak:masa(),sb:masa(),dev:masa(),kov:masa(),
  bj:{st:'bos',t:0,d:[],hands:{}},roc:{st:'bos',t:0,bets:{},m:1,hist:[]},at:{st:'bos',t:0,bets:{},hs:O.atKoy(),sira:[],seed:1},
  kota:{st:'yok',sev:1,hedef:0,top:0,end:0,kat:{}}};
 const H={kirli:true,deck:[],ayak:O.deste(8),rul:O.rnd(37),crash:1,gizli:0};
 const kirlet=()=>{H.kirli=true}, ad=p=>S.pl[p]?S.pl[p].n:'Biri';
 // ---- tek tip bahisli masalar ----
 const bakCek=()=>{if(H.ayak.length<12)H.ayak=O.deste(8);return H.ayak.pop()};
 const MASA={
  rul:{bek:16,don:7,son:5,ok:O.RUL_GECER,uret:()=>{const r=H.rul;H.rul=O.rnd(37);return r},kat:O.rulTut,ses:'rulet'},
  bak:{bek:14,don:7.5,son:5,ok:k=>Object.hasOwn(O.BK_ODE,k),uret:()=>O.bakara(bakCek),kat:O.bkTut,ses:'kart',iz:r=>r.s},
  sb:{bek:14,don:4,son:5,ok:O.SB_GECER,uret:()=>[1,1,1].map(()=>1+O.rnd(6)),kat:O.sbTut,ses:'zar'},
  dev:{bek:14,don:9,son:5,ok:k=>Object.hasOwn(O.CARKLAR.dev.tur,k),uret:()=>O.rnd(O.CARKLAR.dev.dizi.length),kat:(k,r)=>O.CARKLAR.dev.dizi[r]===k?O.CARKLAR.dev.tur[k][1]:0,ses:'cark',iz:r=>O.CARKLAR.dev.dizi[r]},
  kov:{bek:12,don:8,son:5,ok:k=>Object.hasOwn(O.CARKLAR.kov.tur,k),uret:()=>O.rnd(O.CARKLAR.kov.dizi.length),kat:(k,r)=>O.CARKLAR.kov.dizi[r]===k?O.CARKLAR.kov.tur[k][1]:0,ses:'cark',iz:r=>O.CARKLAR.kov.dizi[r]}};
 function net(p,a,g,src){const K=S.kota;if(K.st==='var'&&S.pl[p]){K.kat[p]=(K.kat[p]||0)+g-a;K.top=Object.values(K.kat).reduce((x,y)=>x+y,0);if(K.top>=K.hedef)kotaBit(true)}}
 function ode(p,a,g,src,ek){g=Math.floor(g);yay({e:'son',p,a,g,src,ek});net(p,a,g,src);kirlet()}
 const red=(p,src,a,x)=>yay({e:'red',p,src,a,x});
 function masaBahis(n,p,m){const T=S[n],C=MASA[n],k=String(m.y),a=tutar(m.a);
  if(!a||!C.ok(k)||!(T.st==='bos'||T.st==='bet')||T.bets.length>150)return red(p,n,a,'Bahisler kapandı');
  if(T.st==='bos'){T.st='bet';T.t=saat()+C.bek;T.res=null;T.bets=[]}
  const e=T.bets.find(b=>b.p===p&&b.k===k);if(e)e.a+=a;else T.bets.push({p,k,a});yay({e:'cip',p,src:n});kirlet()}
 function masaTik(n,t){const T=S[n],C=MASA[n];
  if(T.st==='bet'&&t>=T.t){T.st='don';T.res=C.uret();T.t=t+C.don;yay({e:'ses',s:C.ses,src:n});kirlet()}
  else if(T.st==='don'&&t>=T.t){T.st='son';T.t=t+C.son;T.hist=[C.iz?C.iz(T.res):T.res,...T.hist].slice(0,30);const Z={};for(const b of T.bets){const z=Z[b.p]=Z[b.p]||[0,0,0];const c=C.kat(b.k,T.res);z[0]+=b.a;z[1]+=b.a*c;z[2]=Math.max(z[2],c)}for(const p in Z)ode(p,Z[p][0],Z[p][1],n,Z[p][2]);kirlet()}
  else if(T.st==='son'&&t>=T.t){T.st='bos';T.bets=[];kirlet()}}
 const tutar=a=>{a=Math.floor(+a);return a>0&&a<=1e13?a:0};
 // ---- blackjack ----
 const cek=()=>{if(H.deck.length<30)H.deck=O.deste(6);return H.deck.pop()};
 function bjSira(){const b=S.bj;if(Object.values(b.hands).every(h=>h.st!=='oyna')){b.st='krup';b.t=saat()+.9;kirlet()}}
 function bjDagit(){const b=S.bj;b.st='oyna';b.t=saat()+25;b.d=[cek()];H.gizli=cek();for(const p in b.hands){const h=b.hands[p];h.c=[cek(),cek()];h.st=O.elTop(h.c)===21?'bj':'oyna'}yay({e:'ses',s:'kart',src:'bj'});bjSira();kirlet()}
 function bjOde(){const b=S.bj,D=O.elTop(b.d),dbj=b.d.length===2&&D===21;for(const p in b.hands){const h=b.hands[p],T=O.elTop(h.c);let g=0;
   if(h.st==='bj')g=dbj?h.a:h.a*2.5;else if(T>21)g=0;else if(D>21||T>D)g=h.a*2;else if(T===D&&!dbj)g=h.a;
   h.r=g>h.a?'Kazandı':g===h.a?'Berabere':'Kaybetti';ode(p,h.a,g,'bj',h.st==='bj'?'bj':h.k?'kat':'')}b.st='son';b.t=saat()+5;kirlet()}
 // ---- ortak kota ----
 function kotaBit(ok){const K=S.kota;if(K.st!=='var')return;const n=Math.max(1,Object.keys(S.pl).length);
  if(ok){const o=Math.round(K.hedef*.6/n/10)*10+250*K.sev,b=2+Math.min(4,K.sev);yay({e:'kota',ok:1,sev:K.sev,odul:o,bilet:b});S.kota={st:'yok',sev:K.sev+1,hedef:0,top:0,end:0,kat:{}}}
  else{yay({e:'kota',ok:0,sev:K.sev,top:K.top,hedef:K.hedef});S.kota={st:'yok',sev:1,hedef:0,top:0,end:0,kat:{}}}kirlet()}
 const A={
  bj(p,m){const b=S.bj,a=tutar(m.a);if(!a||!(b.st==='bos'||b.st==='bet')||b.hands[p]||Object.keys(b.hands).length>=7)return red(p,'bj',a,'El başladı, sonrakini bekle');if(b.st==='bos'){b.st='bet';b.t=saat()+10;b.d=[]}b.hands[p]={a,c:[],st:'bek'};yay({e:'cip',p,src:'bj'});kirlet()},
  bjh(p,m){const b=S.bj,h=b.hands[p];if(b.st!=='oyna'||!h||h.st!=='oyna'){if(m.y==='kat')red(p,'bj',tutar(m.a));return}
   if(m.y==='cek'||m.y==='kat'){if(m.y==='kat'){if(h.c.length!==2||tutar(m.a)!==h.a)return red(p,'bj',tutar(m.a));h.a*=2;h.k=1}h.c.push(cek());yay({e:'ses',s:'kart',src:'bj'});const T=O.elTop(h.c);if(T>21)h.st='yan';else if(T===21||m.y==='kat')h.st='dur'}else h.st='dur';
   bjSira();kirlet()},
  roc(p,m){const r=S.roc,a=tutar(m.a);if(!a||!(r.st==='bos'||r.st==='bet')||r.bets[p])return red(p,'roc',a,'Roket kalktı, sonrakini bekle');if(r.st==='bos'){r.st='bet';r.t=saat()+9;r.bets={}}r.bets[p]={a,oto:Math.max(0,Math.min(1000,+m.oto||0))};yay({e:'cip',p,src:'roc'});kirlet()},
  atla(p){const r=S.roc,b=r.bets[p];if(r.st!=='uc'||!b||b.out)return;const m=O.roketKat(saat()-r.t);if(m>=H.crash)return;b.out=m;ode(p,b.a,b.a*m,'roc',m)},
  at(p,m){const r=S.at,i=m.y|0,a=tutar(m.a);if(!a||!(r.st==='bos'||r.st==='bet')||i<0||i>5)return red(p,'at',a,'Yarış başladı');if(r.st==='bos'){r.st='bet';r.t=saat()+14}const L=r.bets[p]=r.bets[p]||[],e=L.find(x=>x.i===i);if(e)e.a+=a;else L.push({i,a});yay({e:'cip',p,src:'at'});kirlet()},
  hadi(p,m){const r=S[m.y];if(r&&r.st==='bet'&&r.t){r.t=Math.min(r.t,saat()+.8);kirlet()}},
  loc(p,m){const a=tutar(m.a)||0,g=Math.max(0,Math.min(1e14,Math.floor(+m.g||0))),src=String(m.src).slice(0,10);yay({e:'oyn',p,src,a,g,id:String(m.id||'').slice(0,8),ad:String(m.ad||'').slice(0,20)});net(p,a,g,src);kirlet()},
  kota(p){const K=S.kota;if(K.st==='var')return;const n=Object.keys(S.pl).length;K.st='var';K.hedef=Math.round(600*Math.pow(1.7,K.sev-1)*(1+.6*(n-1))/50)*50;K.top=0;K.kat={};K.end=saat()+300;yay({e:'duy',x:`${ad(p)} kota görevini başlattı: 5 dakikada birlikte ${K.hedef.toLocaleString('tr-TR')} çip kâr`,s:'zil'});kirlet()},
  kahve(p){const K=S.kota;if(K.st==='var'){K.end+=45;yay({e:'duy',x:`${ad(p)} sert kahve içti, kotaya 45 saniye eklendi`,s:'cip'});kirlet()}},
  kure(p){const n=H.rul;let k=n===0?'yeşil':O.RKIR.has(n)?'kırmızı':'siyah';if(Math.random()>.75)k=k==='siyah'?'kırmızı':'siyah';yay({e:'fis',p,x:`Kristal küre: sıradaki top ${k} görünüyor`})},
  prof(p,m){if(S.pl[p]){Object.assign(S.pl[p],prof(m.o,S.pl[p].n));kirlet()}},
  soz(p,m){const x=String(m.x||'').slice(0,90).trim();if(x)yay({e:'soz',p,x})},
  it(p,m){if(S.pl[m.y]&&m.y!==p&&isFinite(m.dx)&&isFinite(m.dz))yay({e:'it',p,y:m.y,dx:Math.max(-1,Math.min(1,+m.dx)),dz:Math.max(-1,Math.min(1,+m.dz))})}};
 for(const n in MASA)A[n]=(p,m)=>masaBahis(n,p,m);
 const prof=(o,n)=>{o=o||{};return{n:String(o.n||n||'Oyuncu').slice(0,14),av:temizK(o.av),roz:Array.isArray(o.roz)?o.roz.slice(0,3).map(x=>String(x).slice(0,12)):[],oda:o.oda|0,od:temizK(o.od,9000),kp:o.kp?1:0,lv:Math.max(1,Math.min(999,o.lv|0))}};
 function tik(){const t=saat();for(const n in MASA)masaTik(n,t);
  const b=S.bj,k=S.roc,q=S.at;
  if(b.st==='bet'&&t>=b.t)bjDagit();
  else if(b.st==='oyna'&&t>=b.t){for(const p in b.hands)if(b.hands[p].st==='oyna')b.hands[p].st='dur';bjSira()}
  else if(b.st==='krup'&&t>=b.t){if(b.d.length===1)b.d.push(H.gizli);else if(O.elTop(b.d)<17&&Object.values(b.hands).some(h=>h.st==='dur'))b.d.push(cek());else{bjOde();return}yay({e:'ses',s:'kart',src:'bj'});b.t=t+.9;kirlet()}
  else if(b.st==='son'&&t>=b.t){S.bj={st:'bos',t:0,d:[],hands:{}};kirlet()}
  if(k.st==='bet'&&t>=k.t){k.st='uc';k.t=t;H.crash=O.roketPatla();yay({e:'ses',s:'kalkis',src:'roc'});kirlet()}
  else if(k.st==='uc'){const m=O.roketKat(t-k.t);for(const p in k.bets){const x=k.bets[p];if(!x.out&&x.oto>=1.01&&m>=x.oto&&x.oto<H.crash){x.out=x.oto;ode(p,x.a,x.a*x.oto,'roc',x.oto)}}
   if(m>=H.crash){k.st='pat';k.m=H.crash;k.hist=[H.crash,...k.hist].slice(0,12);k.t=t+4.5;yay({e:'pat'});for(const p in k.bets)if(!k.bets[p].out)ode(p,k.bets[p].a,0,'roc');kirlet()}}
  else if(k.st==='pat'&&t>=k.t){k.st='bos';k.bets={};kirlet()}
  if(q.st==='bet'&&t>=q.t){q.st='kos';q.seed=O.rnd(1e6);q.sira=O.atSira();q.t0=t;q.t=t+11;yay({e:'ses',s:'at',src:'at'});kirlet()}
  else if(q.st==='kos'&&t>=q.t){q.st='son';q.t=t+5;for(const p in q.bets){let a=0,g=0;for(const x of q.bets[p]){a+=x.a;if(x.i===q.sira[0])g+=x.a*q.hs[x.i].o}ode(p,a,g,'at')}yay({e:'spk',src:'at',x:`${q.hs[q.sira[0]].n} birinci!`});kirlet()}
  else if(q.st==='son'&&t>=q.t){S.at={st:'bos',t:0,bets:{},sira:[],seed:1,hs:O.atKoy()};kirlet()}
  if(S.kota.st==='var'&&t>=S.kota.end)kotaBit(false)}
 return{S,H,tik,
  gir(p,o){S.pl[p]=prof(o);const dolu=new Set(Object.values(S.pl).map(u=>u.kapi));let i=0;while(dolu.has(i))i++;S.pl[p].kapi=i;yay({e:'duy',x:`${S.pl[p].n} içeri girdi`});kirlet()},
  cik(p){if(!S.pl[p])return;yay({e:'duy',x:`${ad(p)} ayrıldı`});const h=S.bj.hands[p];if(h&&h.st==='oyna'){h.st='dur';if(S.bj.st==='oyna')bjSira()}delete S.pl[p];kirlet()},
  yap(p,m){if(S.pl[p]&&m&&typeof m==='object'&&Object.hasOwn(A,m.k))A[m.k](p,m)}}}
