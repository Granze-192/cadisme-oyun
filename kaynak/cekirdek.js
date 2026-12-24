// Ortak durum ve küçük arayüz yardımcıları.
import {H,harca,ekle,para,param,kirlet,rozetBak,gorevArt,gorevler,sev} from './hesap.js';
import {ses} from './ses.js';import {ROZET,OYUN_AD,seviye} from './esyalar.js';
export const X={S:null,ben:null,gizle:0,fark:0,oynuyor:false,acik:null,yap(){},kare:null,duyur(){},gunluk(){},konfeti(){},profilYolla(){},sahne:null};
export const $=i=>document.getElementById(i), yer=()=>performance.now()/1000, simdi=()=>yer()+X.fark, kalan=t=>Math.max(0,Math.ceil(t-simdi()));
export const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
export const dgm=(x,c,f)=>{const b=el('button',c,x);b.type='button';b.onclick=e=>{ses('tus',.5);f(e)};return b};
export const kutu=(c,...a)=>{const e=el('div',c);e.append(...a.filter(x=>x!=null));return e};
export const yaz=(e,x)=>{if(typeof e==='string')e=$(e);if(e&&e.textContent!==String(x))e.textContent=x};
export {para,H};export const cuzdan=()=>Math.max(0,param()-X.gizle), virgul=(n,k=2)=>n.toFixed(k).replace('.',',');
export const bekle=ms=>new Promise(r=>setTimeout(r,ms));
// ---- bahis tutarı ----
let bahis=50;export const bahisAl=()=>Math.min(Math.max(1,Math.floor(bahis)),cuzdan());
export function bahisKutu(o={}){let hz=false;const g=el('input');g.type='text';g.inputMode='numeric';g.setAttribute('aria-label','Bahis tutarı');const ayarla=n=>{bahis=Math.max(1,Math.min(Math.floor(n)||1,Math.max(1,cuzdan())));g.value=para(bahis);hz&&o.degis&&o.degis()};g.onfocus=()=>{g.value=String(bahis);g.select()};g.onblur=()=>ayarla(+g.value.replace(/\D/g,''));g.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')g.blur()};
 const r=el('div','cipler');for(const[n,c]of[[10,'#2f9ae0'],[50,'#2f8f5b'],[100,'#c8283c'],[500,'#7a4bd1'],[1000,'#17141d'],[5000,'#d9861f'],[25000,'#e84a8f']]){const b=dgm(n<1000?n:n/1000+'B','cip',()=>{ses('cip');ayarla((bahis===10&&n>10?0:bahis)+n)});b.style.setProperty('--c',c);b.setAttribute('aria-label',para(n)+' ekle');r.append(b)}
 const k=kutu('bahis',kutu('bahisUst',el('span','','Bahis'),g,dgm('½','ince',()=>ayarla(bahis/2)),dgm('2x','ince',()=>ayarla(bahis*2)),dgm('Hepsi','ince',()=>ayarla(cuzdan())),dgm('Sil','ince',()=>ayarla(10))),r);ayarla(bahis);hz=true;k.g=()=>{if(document.activeElement!==g){const n=Math.max(1,Math.min(bahis,Math.max(1,cuzdan())));if(g.value!==para(n))g.value=para(n)}};k.kilit=v=>k.querySelectorAll('button,input').forEach(b=>b.disabled=v);return k}
// ---- para akışı ----
export function yatir(src,a){if(!X.S){return false}if(!harca(a)){X.duyur('Paran yetmiyor','kotu');return false}H.d.ask[src]=(H.d.ask[src]||0)+a;kirlet();return true}
const askSil=(src,a)=>{const k=H.d.ask;k[src]=Math.max(0,(k[src]||0)-a);if(!k[src])delete k[src]};
export function iadeEt(src,a){askSil(src,a);ekle(a)}
export function gorev(k,n){for(const G of gorevArt(k,n)){X.duyur(`Günlük görev tamam: ${G[1]}. +${para(G[3])} çip, +${G[4]} bilet`,'iyi');ses('rozet')}}
export function rozetler(){for(const k of rozetBak()){const R=ROZET[k];X.rozetGoster?X.rozetGoster(k):X.duyur(`Rozet: ${R[0]}`,'iyi');ses('rozet');X.profilYolla()}}
// oyun sonucu: a yatırılan, g geri dönen. Güçlendirmeler, istatistik, görev ve rozetler burada işler.
export function sonuc(src,a,g,ek={},yerel=true){askSil(src,a);const G=H.d.guc,i=H.d.ist;let not='';
 if(src==='slot'&&G.tav>0){G.tav--;if(g>0)g+=Math.min(5000,Math.floor(g*.2));if(!G.tav)delete G.tav}
 if(g>a&&G.alt){const e=Math.min(10000,Math.floor(g-a));g+=e;delete G.alt;not=`Altın çip: +${para(e)}`}else if(g<a&&G.sig){const e=Math.min(2000,Math.floor(a-g));g+=e;delete G.sig;not=`Sigorta ${para(e)} çipi geri ödedi`}
 g=Math.floor(g);ekle(g);if(not)X.duyur(not,'iyi');
 const once=seviye(i.xp||0),o=i.oy[src]=i.oy[src]||{n:0,k:0,b:0};o.n++;i.bahis=(i.bahis||0)+a;if(g>a){o.k++;o.b=Math.max(o.b,g-a);i.seri=(i.seri||0)+1;i.seriB=Math.max(i.seriB||0,i.seri)}else if(g<a)i.seri=0;i.xp=(i.xp||0)+Math.min(20000,a);
 const mx=(k,v)=>{if(v)i[k]=Math.max(i[k]||0,v)};mx(src+'X',ek.x);if(ek.sayi)i.sayi=(i.sayi||0)+1;if(ek.fs)i.fs=(i.fs||0)+1;mx('pokIyi',ek.pokIyi);if(ek.tepe)i.kuleTepe=(i.kuleTepe||0)+1;
 if(g>a){gorev(src+'K');if(g-a>=1000)gorev('kar')}if(src==='dev'||src==='kov')gorev('cark');if(src==='plinko')gorev('plinkoN');const gn=H.d.gun;gorevler();gn.tur=gn.tur||[];if(!gn.tur.includes(src)){gn.tur.push(src);gorev('tur')}
 const yeni=seviye(i.xp);if(yeni>once){const od=150*yeni;ekle(od);X.duyur(`Seviye ${yeni}! +${para(od)} çip`,'iyi');ses('rozet');X.profilYolla()}
 if(yerel)X.yap({k:'loc',src,a,g,id:ek.id,ad:ek.ad});kirlet();rozetler();return g}
export function sonucGoster(a,g,x){const d=g-a;if(d>0){X.duyur('+'+para(d),d>=a*15?'buyuk':'kazan');ses(d>=a*15?'buyuk':'kazan');X.konfeti(d,a)}else if(d<0){X.duyur('−'+para(-d),'kayip');ses('kayip')}else X.duyur('Bahsin geri geldi')}
export {OYUN_AD};
