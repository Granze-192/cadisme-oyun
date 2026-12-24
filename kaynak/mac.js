// Gerçek futbol maçları. Kaynak: ESPN'in herkese açık skor servisi (anahtar istemez, resmî olarak belgelenmemiştir).
export const LIG={3946:['Süper Lig',1],700:['Premier Lig',2],740:['La Liga',3],730:['Serie A',4],720:['Bundesliga',5],710:['Ligue 1',6],775:['Şampiyonlar Ligi',0],776:['Avrupa Ligi',7],20296:['Konferans Ligi',8],725:['Eredivisie',9],715:['Primeira Liga',10],3901:['Belçika Pro Lig',11],21231:['Suudi Pro Lig',12],770:['MLS',13],630:['Brezilya Serie A',14],606:['Dünya Kupası',0],2395:['Uluslar Ligi',1]};
const URL_=d=>`https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=${d}&limit=400`;
export const SEC={ms1:['Maç sonucu','1'],msx:['Maç sonucu','X'],ms2:['Maç sonucu','2'],c1x:['Çifte şans','1X'],c12:['Çifte şans','12'],cx2:['Çifte şans','X2'],a15:['1,5 gol','Alt'],u15:['1,5 gol','Üst'],a25:['2,5 gol','Alt'],u25:['2,5 gol','Üst'],a35:['3,5 gol','Alt'],u35:['3,5 gol','Üst'],kgv:['Karşılıklı gol','Var'],kgy:['Karşılıklı gol','Yok']};
export function tutar(k,s){const[h,a]=s,t=h+a;switch(k){case'ms1':return h>a;case'msx':return h===a;case'ms2':return a>h;case'c1x':return h>=a;case'c12':return h!==a;case'cx2':return a>=h;case'a15':return t<2;case'u15':return t>1;case'a25':return t<3;case'u25':return t>2;case'a35':return t<4;case'u35':return t>3;case'kgv':return h>0&&a>0;case'kgy':return!(h>0&&a>0)}return false}
const ond=o=>{const n=+String(o??'').replace('EVEN','100');return!n?0:n>0?1+n/100:1+100/-n};
const FK=[1,1,2,6,24,120,720,5040,40320],pois=l=>FK.map((f,k)=>Math.exp(-l)*Math.pow(l,k)/f);
export function dagil(lh,la){const a=pois(lh),b=pois(la),P={ms1:0,msx:0,ms2:0,a15:0,a25:0,a35:0,kgv:0};for(let i=0;i<9;i++)for(let j=0;j<9;j++){const p=a[i]*b[j];if(i>j)P.ms1+=p;else if(i<j)P.ms2+=p;else P.msx+=p;if(i+j<2)P.a15+=p;if(i+j<3)P.a25+=p;if(i+j<4)P.a35+=p;if(i&&j)P.kgv+=p}return P}
const yuv=x=>x<1.01?1.01:x<3?Math.round(x*100)/100:x<10?Math.round(x*20)/20:Math.min(51,Math.round(x*2)/2), MARJ=1.055;
// piyasa oranından gol beklentisi çıkarılır, diğer bahis türleri ondan hesaplanır
const onb={};function oranKur(h,x,a,cz,ust){const key=[h,x,a,cz,ust].join();if(onb[key])return onb[key];const t=1/h+1/x+1/a,q=[1/h/t,1/x/t,1/a/t];let en=9,L=[1.4,1.1];for(let g=1.4;g<=4.4;g+=.1)for(let r=.12;r<.89;r+=.02){const P=dagil(g*r,g*(1-r)),pu=cz===3.5?1-P.a35:cz===1.5?1-P.a15:1-P.a25;const e=(P.ms1-q[0])**2+(P.ms2-q[2])**2+(P.msx-q[1])**2*.5+(ust?(pu-ust)**2*.7:(g-2.65)**2*.004);if(e<en){en=e;L=[g*r,g*(1-r)]}}
 const P=dagil(...L),o=p=>yuv(1/Math.max(.012,p*MARJ)),O={ms1:yuv(h),msx:yuv(x),ms2:yuv(a),c1x:o(q[0]+q[1]),c12:o(q[0]+q[2]),cx2:o(q[1]+q[2]),kgv:o(P.kgv),kgy:o(1-P.kgv)};for(const k of['15','25','35']){O['a'+k]=o(P['a'+k]);O['u'+k]=o(1-P['a'+k])}for(const k in O)if(O[k]<1.03)delete O[k];return onb[key]=O}
const puan=c=>{const r=c.records&&c.records[0]&&String(c.records[0].summary).split('-').map(Number);let p=1.35;if(r&&r.length===3){const n=r[0]+r[1]+r[2];if(n>2)p=(r[0]*3+r[1]+1.35*4)/(n+4)}const f=String(c.form||'');if(f.length>2){let q=0;for(const k of f)q+=k==='W'?3:k==='D'?1:0;p=p*.75+q/f.length*.25}return p};
function oku(e){const c=e.competitions&&e.competitions[0];if(!c)return null;const lig=+((e.uid||'').match(/l:(\d+)/)||[])[1];if(!LIG[lig])return null;const h=c.competitors.find(x=>x.homeAway==='home'),a=c.competitors.find(x=>x.homeAway==='away');if(!h||!a)return null;
 const st=(e.status||c.status).type,tk=x=>({ad:x.team.shortDisplayName||x.team.displayName,uz:x.team.displayName,ab:x.team.abbreviation||'?',logo:String(x.team.logo||'').replace(/^https:\/\/a\.espncdn\.com(\/i\/.*)$/,'https://a.espncdn.com/combiner/i?img=$1&w=96&h=96'),renk:'#'+(x.team.color||'444')});let s=[+h.score||0,+a.score||0];
 // uzatmaya giden maçta kupon 90 dakikaya göre sonuçlanır
 let s90=s;if(/AET|PEN/.test(st.name)&&Array.isArray(c.details)){s90=[0,0];for(const d of c.details)if(d.scoringPlay&&!d.shootout&&d.clock&&d.clock.value<=5400)s90[d.team&&String(d.team.id)===String(h.id||h.team.id)?0:1]++}
 const O=(c.odds||[]).find(o=>o&&o.moneyline&&o.moneyline.home&&o.moneyline.away);let or=null,gercek=false;const son=x=>x&&(x.close&&x.close.odds||x.open&&x.open.odds);
 if(O){const H=ond(son(O.moneyline.home)),A=ond(son(O.moneyline.away)),X=ond(son(O.moneyline.draw)||(O.drawOdds&&O.drawOdds.moneyLine));let u=0;if(O.total&&O.total.over){const a1=ond(son(O.total.over)),b1=ond(son(O.total.under));if(a1&&b1)u=(1/a1)/(1/a1+1/b1)}if(H>1&&A>1&&X>1){or=oranKur(H,X,A,+O.overUnder||2.5,u);gercek=true}}
 if(!or){const f=puan(h)-puan(a),P=dagil(Math.max(.35,1.5+f*.62),Math.max(.3,1.15-f*.55));or=oranKur(...[P.ms1,P.msx,P.ms2].map(p=>yuv(1/(p*MARJ))),2.5,1-P.a25)}
 return{id:String(e.id),lig,t:Date.parse(e.date),st:st.state,ad:st.name,bitti:!!st.completed,iptal:/POSTPONED|CANCEL|ABANDON|FORFEIT/.test(st.name),dk:st.state==='in'?(st.name==='STATUS_HALFTIME'?'DA':(e.status||c.status).displayClock):'',ev:tk(h),dep:tk(a),s,s90,or,gercek}}
export const M={mac:{},gun:{},hata:'',son:0,dinle:[]};
export const gunK=t=>{const d=new Date(t-5*36e5);return''+d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0')};
const bek={};export function gunAl(k,yas=6e5){const g=M.gun[k];if(g&&Date.now()-g.z<yas)return Promise.resolve();if(bek[k])return bek[k];return bek[k]=(async()=>{try{const r=await fetch(URL_(k));if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json(),L=(j.events||[]).map(e=>{try{return oku(e)}catch(x){return null}}).filter(Boolean);for(const m of L)M.mac[m.id]=m;M.gun[k]={z:Date.now(),n:L.length};M.hata='';M.son=Date.now()}catch(e){M.hata='Maç servisine ulaşılamadı ('+e.message+')'}finally{delete bek[k];M.dinle.forEach(f=>f())}})()}
export const GUN_SAY=9;
export async function hepsi(yas){const t=Date.now(),K=[];for(let i=-1;i<=GUN_SAY;i++)K.push(gunK(t+i*864e5));await Promise.all([gunAl(K[0],yas||6e4),gunAl(K[1],yas||4e4)]);for(let i=2;i<K.length;i+=3)await Promise.all(K.slice(i,i+3).map(k=>gunAl(k,9e5)))}
export const canliMac=()=>Object.values(M.mac).filter(m=>m.st==='in').sort((a,b)=>LIG[a.lig][1]-LIG[b.lig][1]||a.t-b.t);
export const oynanir=m=>m.st==='pre'&&!m.iptal&&m.t>Date.now()+3e4;
export const siradaki=()=>Object.values(M.mac).filter(oynanir).sort((a,b)=>a.t-b.t||LIG[a.lig][1]-LIG[b.lig][1]);
export const bitenler=()=>Object.values(M.mac).filter(m=>m.st==='post'&&!m.iptal).sort((a,b)=>b.t-a.t);
// ---- kupon ----
export const EN_MAC=15, EN_ODEME=5e7;
export const toplamOran=L=>L.reduce((a,x)=>a*x.o,1);
export function kuponBak(K){ // bekleyen kuponların maçlarını günceller, sonuçlananları döndürür
 const bit=[];for(const k of K){if(k.st)continue;let bek_=0,yat=0;for(const l of k.L){const m=M.mac[l.id];if(m){l.sk=m.st==='pre'?'':m.s.join('-');l.ms=m.st;l.dk=m.dk;if(!l.st){if(m.iptal){l.st=2}else if(m.st==='post'&&m.bitti){l.st=tutar(l.p,m.s90)?1:-1;l.sk=m.s90.join('-')}}}if(!l.st&&Date.now()>l.t+7*864e5)l.st=2;if(!l.st)bek_++;if(l.st===-1)yat++}
  if(yat){k.st=-1;k.od=0;bit.push(k)}else if(!bek_){const o=k.L.reduce((a,l)=>a*(l.st===2?1:l.o),1);k.st=1;k.o2=o;k.od=Math.min(EN_ODEME,Math.floor(k.a*o));bit.push(k)}}return bit}
export async function kuponYenile(K){const G=new Set;const t=Date.now();for(const k of K)if(!k.st)for(const l of k.L)if(!l.st&&l.t<t)G.add(gunK(l.t));await Promise.all([...G].map(g=>gunAl(g,4e4)))}
