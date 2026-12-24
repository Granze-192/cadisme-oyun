// Hesap ve kalıcı kayıt. Çevrimiçi hesap Supabase'de, misafir kaydı yalnızca bu tarayıcıda durur.
import {AV_ILK,ODA_ILK,avTemiz,odaTemiz,seviye,ROZET,GOREV} from './esyalar.js';
export const SUNUCU_URL='https://nqlruuwypbopcwwwaolf.supabase.co', ANAHTAR='sb_publishable_jXJW-_JStK5s16J378T4SA_s39Cy3wk'; // herkese açık istemci anahtarı
export const depo={al(k){try{return localStorage.getItem(k)}catch(e){return null}},yaz(k,v){try{localStorage.setItem(k,v)}catch(e){}},sil(k){try{localStorage.removeItem(k)}catch(e){}}};
async function rpc(ad,g,keep){const c=new AbortController,z=setTimeout(()=>c.abort(),15000);try{const r=await fetch(`${SUNUCU_URL}/rest/v1/rpc/${ad}`,{method:'POST',headers:{'content-type':'application/json',apikey:ANAHTAR},body:JSON.stringify(g),signal:c.signal,keepalive:!!keep});const j=await r.json().catch(()=>null);if(!r.ok)throw Error((j&&j.message)||'HTTP '+r.status);return j}finally{clearTimeout(z)}}
export const ILK_PARA=1000;
const bos=()=>({v:2,para:ILK_PARA,bilet:3,av:{...AV_ILK},sahip:[],oda:odaTemiz(null),ist:{oy:{},xp:0},roz:{},rozSec:[],kupon:[],ask:{},guc:{},gun:{},ayar:{}});
export const H={misafir:true,nick:'',odaNo:0,belirtec:null,d:bos(),kirli:false,durum:'yerel',dinle:[]};
const say=(x,a=0)=>Number.isFinite(+x)?+x:a;
function yukle(v){const d=bos();if(v&&typeof v==='object'&&v.v){d.para=Math.max(0,Math.floor(say(v.para,ILK_PARA)));d.bilet=Math.max(0,say(v.bilet)|0);d.av=avTemiz(v.av);d.sahip=Array.isArray(v.sahip)?v.sahip.filter(x=>typeof x==='string').slice(0,300):[];d.oda=odaTemiz(v.oda);d.ist={oy:{},xp:0,...(v.ist||{})};d.ist.oy=d.ist.oy||{};d.roz=v.roz||{};d.rozSec=Array.isArray(v.rozSec)?v.rozSec.filter(k=>ROZET[k]).slice(0,3):[];d.kupon=Array.isArray(v.kupon)?v.kupon.slice(0,40):[];d.ask=v.ask||{};d.guc=v.guc||{};d.gun=v.gun||{};d.ayar=v.ayar||{}}
 // yarım kalan bahisler geri döner
 let geri=0;for(const k in d.ask)geri+=Math.max(0,say(d.ask[k]));d.ask={};d.para+=Math.floor(geri);H.geri=Math.floor(geri);return d}
function otur(j){H.misafir=false;H.nick=j.nick;H.odaNo=j.oda;H.belirtec=j.belirtec;depo.yaz('vril-oturum',j.belirtec);let v=j.veri;
 // çevrimdışı kalan daha yeni yerel kopya varsa onu kullan
 try{const y=JSON.parse(depo.al('vril-yedek-'+j.nick)||'null');if(y&&v&&y.z>(v.z||0))v=y}catch(e){}H.d=yukle(v);H.durum='kayitli';H.kirli=true}
export async function kayit(n,s){const j=await rpc('vril_kayit',{p_nick:n,p_sifre:s});if(j.hata)throw Error(j.hata);
 // misafirken biriken ilerleme yeni hesaba taşınır
 const m=JSON.parse(depo.al('vril-misafir')||'null');otur(j);if(m&&m.v&&!m.tasindi){H.d=yukle(m);H.tasindi=true;depo.sil('vril-misafir')}return H}
export async function giris(n,s){const j=await rpc('vril_giris',{p_nick:n,p_sifre:s});if(j.hata)throw Error(j.hata);otur(j);return H}
export async function devam(){const t=depo.al('vril-oturum');if(!t)return false;const j=await rpc('vril_yukle',{p_belirtec:t});if(j.hata){depo.sil('vril-oturum');return false}otur(j);return true}
export async function sifreDegis(e,y){const j=await rpc('vril_sifre',{p_belirtec:H.belirtec,p_eski:e,p_yeni:y});if(j.hata)throw Error(j.hata==='oturum'?'Oturum kapanmış, yeniden giriş yap.':j.hata)}
export function misafir(n){H.misafir=true;H.nick=n;H.odaNo=700;let v=null;try{v=JSON.parse(depo.al('vril-misafir')||'null')}catch(e){}H.d=yukle(v);H.durum='yerel';H.kirli=true}
export function cikis(){depo.sil('vril-oturum')}
export const liste=()=>rpc('vril_liste',{});
export const kirlet=()=>{H.kirli=true};
let gonderiliyor=false,sonK=0;
export async function kaydet(zor,keep){if(!H.nick||(!H.kirli&&!zor)||gonderiliyor)return;H.d.z=Date.now();const s=JSON.stringify(H.d);if(H.misafir){depo.yaz('vril-misafir',s);H.kirli=false;return}
 depo.yaz('vril-yedek-'+H.nick,s);if(H.durum==='kapali')return;gonderiliyor=true;H.kirli=false;try{const j=await rpc('vril_kaydet',{p_belirtec:H.belirtec,p_veri:JSON.parse(s)},keep&&s.length<60000);if(j.hata==='oturum'){H.durum='kapali';H.dinle.forEach(f=>f('baska'))}else if(j.hata)H.durum='hata';else{H.durum='kayitli';sonK=Date.now()}}catch(e){H.kirli=true;H.durum='bekliyor'}finally{gonderiliyor=false}}
setInterval(()=>{if(H.kirli&&Date.now()-sonK>5000)kaydet()},2500);
if(typeof document!=='undefined'){document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')kaydet(true,true)});addEventListener('pagehide',()=>kaydet(true,true))}
// ---- cüzdan ----
export const para=n=>Math.round(n).toLocaleString('tr-TR');
export const param=()=>H.d.para, sev=()=>seviye(H.d.ist.xp||0);
export function harca(a){a=Math.floor(a);if(!(a>0)||a>H.d.para)return false;H.d.para-=a;kirlet();return true}
export function ekle(a){H.d.para=Math.max(0,H.d.para+Math.floor(a));const i=H.d.ist;if(H.d.para<100&&!Object.values(H.d.ask).some(x=>x>0))i.dip=1;if(i.dip&&H.d.para>=1e4){i.donus=(i.donus||0)+1;i.dip=0}i.enPara=Math.max(i.enPara||0,H.d.para);kirlet()}
// ---- günlük görevler ----
export const bugun=()=>{const d=new Date;return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
export function gorevler(){const g=H.d.gun,b=bugun();if(g.b!==b||!Array.isArray(g.g)){let x=b*7919+(H.nick.charCodeAt(0)||1)*31;const L=GOREV.map((_,i)=>i);g.g=[];while(g.g.length<4){x=(x*1103515245+12345)%2147483648;g.g.push({i:L.splice(x%L.length,1)[0],n:0})}g.b=b;g.tur=[];kirlet()}return g.g}
export function gorevArt(k,n=1){const L=gorevler(),bit=[];for(const m of L){const G=GOREV[m.i];if(G&&G[0]===k&&m.n<G[2]){m.n=Math.min(G[2],m.n+n);if(m.n>=G[2]){ekle(G[3]);H.d.bilet+=G[4];bit.push(G)}kirlet()}}return bit}
// ---- rozet kontrolü ----
export function rozetBak(){const y=[];for(const k in ROZET)if(!H.d.roz[k]){let o=false;try{o=ROZET[k][4](H.d.ist)}catch(e){}if(o){H.d.roz[k]=Date.now();ekle(ROZET[k][5]);if(H.d.rozSec.length<3)H.d.rozSec.push(k);y.push(k);kirlet()}}return y}
