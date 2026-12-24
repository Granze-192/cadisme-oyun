// Oyun kuralları ve ödemeler. Ekrana hiçbir şey çizmez; Node ile test edilir (test-oran.mjs).
export const rnd=n=>Math.floor(Math.random()*n);
export const kar=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const sec=a=>a[rnd(a.length)];

// ---- kart: 0..51, c%13 -> A,2..10,J,Q,K ; c/13|0 -> ♠♥♦♣ ----
export const KAD=['A','2','3','4','5','6','7','8','9','10','J','Q','K'], SUIT=['♠','♥','♦','♣'];
export const kirmiziMi=c=>{const s=c/13|0;return s===1||s===2};
export const deste=(n=1)=>{const d=[];for(let k=0;k<n;k++)for(let i=0;i<52;i++)d.push(i);return kar(d)};

// ---- rulet ----
export const RSIRA=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
export const RKIR=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
// geri dönüş katsayısı (bahis dahil)
export function rulTut(k,n){
 if(k[0]==='n')return +k.slice(1)===n?36:0;
 if(n===0)return 0;
 switch(k){case'kir':return RKIR.has(n)?2:0;case'siy':return RKIR.has(n)?0:2;case'tek':return n%2?2:0;case'cif':return n%2?0:2;case'kuc':return n<19?2:0;case'buy':return n>18?2:0;
  case'd1':return n<13?3:0;case'd2':return n>12&&n<25?3:0;case'd3':return n>24?3:0;case's1':return n%3===1?3:0;case's2':return n%3===2?3:0;case's3':return n%3===0?3:0}
 return 0}
export const RUL_GECER=k=>/^(n([0-9]|[12][0-9]|3[0-6])|kir|siy|tek|cif|kuc|buy|d[123]|s[123])$/.test(k);

// ---- blackjack ----
export const bjDeger=c=>{const v=c%13;return v===0?11:Math.min(10,v+1)};
export const elTop=h=>{let t=0,a=0;for(const c of h){const v=bjDeger(c);t+=v;if(v===11)a++}while(t>21&&a){t-=10;a--}return t};

// ---- bakara ----
const bkD=c=>{const v=c%13+1;return v>9?0:v};
export const bkTop=h=>h.reduce((t,c)=>t+bkD(c),0)%10;
export function bakara(cek){
 const o=[cek()],b=[cek()];o.push(cek());b.push(cek());
 let p=bkTop(o),k=bkTop(b);
 if(p<8&&k<8){
  let u=null;if(p<=5){const c=cek();o.push(c);u=bkD(c)}
  let al=false;
  if(u===null)al=k<=5;else if(k<=2)al=true;else if(k===3)al=u!==8;else if(k===4)al=u>=2&&u<=7;else if(k===5)al=u>=4&&u<=7;else if(k===6)al=u===6||u===7;
  if(al)b.push(cek())}
 p=bkTop(o);k=bkTop(b);
 return{o,b,p,k,s:p>k?'oyn':k>p?'ban':'ber'}}
export const BK_ODE={oyn:2,ban:1.95,ber:9,cfo:12,cfb:12};
export function bkTut(y,r){
 if(y==='cfo')return r.o[0]%13===r.o[1]%13?12:0;
 if(y==='cfb')return r.b[0]%13===r.b[1]%13?12:0;
 if(y===r.s)return BK_ODE[y];
 if(r.s==='ber'&&(y==='oyn'||y==='ban'))return 1;
 return 0}

// ---- sic bo ----
export const SB_TOP={4:60,17:60,5:30,16:30,6:18,15:18,7:12,14:12,8:8,13:8,9:7,12:7,10:6,11:6};
export const SB_GECER=k=>/^(kuc|buy|tek|cif|uc|z[1-6]|t([4-9]|1[0-7]))$/.test(k);
export function sbTut(k,d){const t=d[0]+d[1]+d[2],uc=d[0]===d[1]&&d[1]===d[2];
 if(k==='kuc')return !uc&&t<=10?2:0;if(k==='buy')return !uc&&t>=11?2:0;
 if(k==='tek')return !uc&&t%2?2:0;if(k==='cif')return !uc&&t%2===0?2:0;
 if(k==='uc')return uc?33:0;
 if(k[0]==='z'){const n=d.filter(x=>x===+k[1]).length;return n?n+1+(n===3?8:0):0}
 return +k.slice(1)===t?SB_TOP[t]+1:0}

// ---- çarklar: her dilim bir bahis türü ----
function cark(d){const T=Object.entries(d).flatMap(([k,[n]])=>Array(n).fill(k)),N=T.length,S=Array(N).fill(null);
 // en az olanlar önce, eşit aralıkla
 for(const [k,[n]] of Object.entries(d).sort((a,b)=>a[1][0]-b[1][0])){for(let i=0;i<n;i++){let p=Math.floor((i+.5)*N/n)%N,a=0;while(S[p]!==null){a++;p=(p+(a%2?a:-a)+N*9)%N}S[p]=k}}
 return S}
export const CARKLAR={
 dev:{ad:'Dev Çark',tur:{x1:[25,2,'1'],x3:[13,4,'3'],x6:[7,7,'6'],x12:[4,13,'12'],x25:[2,26,'25'],x50:[1,51,'50']},renk:{x1:'#d9a441',x3:'#2bb5a6',x6:'#c8283c',x12:'#5b8def',x25:'#8a4bd1',x50:'#f6e7c8'}},
 kov:{ad:'Kovboy Çarkı',tur:{at:[26,2,'Nal'],bo:[17,3,'Boğa'],yi:[10,5,'Yılan'],sr:[1,50,'Şerif']},renk:{at:'#3a3340',bo:'#c8283c',yi:'#2f8f5b',sr:'#f4b52e'}}};
for(const k in CARKLAR)CARKLAR[k].dizi=cark(CARKLAR[k].tur);

// ---- poker ----
// 7 karttan en iyi 5: [sınıf, ...kırıcılar]
export function pokEl(cs){
 const v=cs.map(c=>c%13===0?14:c%13+1),s=cs.map(c=>c/13|0),say={},su=[[],[],[],[]];
 v.forEach((x,i)=>{say[x]=(say[x]||0)+1;su[s[i]].push(x)});
 const sira=a=>{const u=new Set(a);if(u.has(14))u.add(1);for(let h=14;h>4;h--){let k=0;while(k<5&&u.has(h-k))k++;if(k===5)return h}return 0};
 const f=su.find(a=>a.length>4),d=Object.keys(say).map(Number).sort((a,b)=>say[b]-say[a]||b-a),ar=n=>d.filter(x=>say[x]===n).sort((a,b)=>b-a),gr=(h,n)=>[...new Set(v)].filter(x=>!h.includes(x)).sort((a,b)=>b-a).slice(0,n);
 if(f){const h=sira(f);if(h)return[h===14?9:8,h]}
 const d4=ar(4),d3=ar(3),d2=ar(2);
 if(d4.length)return[7,d4[0],...gr([d4[0]],1)];
 if(d3.length>1)return[6,d3[0],d3[1]];if(d3.length&&d2.length)return[6,d3[0],d2[0]];
 if(f)return[5,...f.sort((a,b)=>b-a).slice(0,5)];
 const h=sira(v);if(h)return[4,h];
 if(d3.length)return[3,d3[0],...gr([d3[0]],2)];
 if(d2.length>1)return[2,d2[0],d2[1],...gr([d2[0],d2[1]],1)];
 if(d2.length)return[1,d2[0],...gr([d2[0]],3)];
 return[0,...gr([],5)]}
export const POK_AD=['Yüksek kart','Çift','İki çift','Üçlü','Kent','Renk','Full','Dörtlü','Renk kent','Royal'];
export const pokKars=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){const f=(a[i]||0)-(b[i]||0);if(f)return Math.sign(f)}return 0};
const POK_ANTE=[1,1,1,1,1,2,3,10,20,100];
// ante 1 birim, devam 2 birim. dönüş: toplam geri ödeme (birim)
export function pokSonuc(ben,kr,masa){const a=pokEl([...ben,...masa]),b=pokEl([...kr,...masa]),n=POK_ANTE[a[0]],k=pokKars(a,b),acti=b[0]>1||(b[0]===1&&b[1]>=4);
 let g=0;if(!acti)g=1+n+2;else if(k>0)g=1+n+4;else if(k===0)g=3;return{g,a,b,acti,k}}

// ---- orijinaller (tek kişilik) ----
export const KENAR=.98;
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r};
export const mayinKat=(m,k)=>k===0?1:Math.floor(KENAR*C(25,k)/C(25-m,k)*100)/100;
export const KULE={kolay:[4,1],orta:[3,1],zor:[2,1],uzman:[3,2]};
export const kuleKat=(z,k)=>{const[n,b]=KULE[z];return k===0?1:Math.floor(KENAR*Math.pow(n/(n-b),k)*100)/100};
export const zarKat=s=>Math.floor(KENAR*100/s*1e4)/1e4; // s: kazanma şansı %
export const hiloSans=(k,y)=>{const v=k%13+1;return y==='yuk'?(14-v)/13:v/13}; // eşitlik iki tarafa da sayılır
export const hiloKat=(k,y)=>Math.max(1,Math.floor(KENAR/hiloSans(k,y)*100)/100);
export const paraKat=k=>Math.floor(Math.pow(1.96,k)*100)/100;
// plinko: satır ve risk tabloları
export const PLINKO={
 8:{dus:[5.4,2.1,1.1,1,.5,1,1.1,2.1,5.4],ort:[12.5,3,1.3,.7,.4,.7,1.3,3,12.5],yuk:[28,4,1.5,.3,.2,.3,1.5,4,28]},
 12:{dus:[10,3,1.6,1.4,1.1,1,.5,1,1.1,1.4,1.6,3,10],ort:[33,11,4,2,1.1,.6,.3,.6,1.1,2,4,11,33],yuk:[165,24,8,2,.7,.2,.2,.2,.7,2,8,24,165]},
 16:{dus:[16,9,2,1.4,1.4,1.2,1.1,1,.5,1,1.1,1.2,1.4,1.4,2,9,16],ort:[110,41,10,5,3,1.5,1,.5,.3,.5,1,1.5,3,5,10,41,110],yuk:[1000,130,26,9,4,2,.2,.2,.2,.2,.2,2,4,9,26,130,1000]}};
export function plinko(satir,risk){const yol=[];let k=0;for(let i=0;i<satir;i++){const s=rnd(2);yol.push(s);k+=s}return{yol,k,x:PLINKO[satir][risk][k]}}
// keno: 40 sayı, 10 çekiliş
export const KENO={};
for(let n=1;n<=10;n++){const p=h=>C(n,h)*C(40-n,10-h)/C(40,10),alt=n===1?1:n<4?1:n<6?2:n<9?3:4,L=[];for(let h=alt;h<=n;h++)L.push(h);
 let kalan=.965,T={};for(let i=L.length-1;i>=0;i--){const h=L[i],pay=i===0?kalan/p(h):Math.min(10000,kalan*.42/p(h));const y=pay>=100?Math.floor(pay/10)*10:pay>=10?Math.floor(pay):Math.floor(pay*20)/20;T[h]=y;kalan-=y*p(h)}KENO[n]=T}
export const kenoP=(n,h)=>C(n,h)*C(40-n,10-h)/C(40,10);
export const kasaKat=2.95;

// ---- roket ----
export const roketPatla=()=>Math.min(1000,Math.max(1,Math.floor(98/(1-Math.random()))/100));
export const roketKat=sn=>Math.floor(Math.exp(.13*Math.max(0,sn))*100)/100;

// ---- at yarışı ----
export const ATLAR=['Dayı','Pamuk','Şimşek','Turşu','Karabiber','Lokum','Fırtına','Bidon','Zeytin','Paşa','Çakal','Mustang','Rodeo','Biber'];
export const ATP=[.32,.24,.17,.12,.09,.06];
export const atKoy=()=>kar(ATLAR.slice()).slice(0,6).map((n,i)=>({n,o:Math.round(9.6/ATP[i])/10}));
export function atSira(){const kl=[0,1,2,3,4,5],s=[];while(kl.length){let x=Math.random()*kl.reduce((a,i)=>a+ATP[i],0),j=0;while(j<kl.length-1&&(x-=ATP[kl[j]])>0)j++;s.push(kl.splice(j,1)[0])}return s}

// ===== SLOTLAR =====
// tip 'cizgi': soldan sağa çizgi ödemesi. tip 'yagmur': her yerde 8+ öder, kazananlar patlar, yenisi düşer.
// s: [anahtar, ad, ağırlık, ödemeler]. çizgi: {3,4,5}; yağmur: [8-9, 10-11, 12+]. ödemeler toplam bahis katıdır (olcek ile çarpılır).
const Z5=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,1,2,1],[1,2,1,0,1],[0,1,1,1,0],[2,1,1,1,2],[1,0,0,0,1],[1,2,2,2,1],[0,1,0,1,0],[2,1,2,1,2],[0,2,0,2,0],[2,0,2,0,2],[1,1,0,1,1],[1,1,2,1,1],[0,2,2,2,0]];
export const SLOT={
 meyve:{ad:'Meyve 777',tip:'cizgi',sut:3,sat:3,cizgi:[[1,1,1],[0,0,0],[2,2,2],[0,1,2],[2,1,0]],olcek:9.55,
  s:[['kiraz','Kiraz',26,{2:.2,3:1}],['limon','Limon',24,{3:1.4}],['uzum','Üzüm',18,{3:2.4}],['can','Çan',14,{3:5}],['bar','BAR',10,{3:11}],['yedi','777',6,{3:45}]],
  not:'5 çizgi. Ekran tek sembolle dolarsa kazanç ikiye katlanır.'},
 firavun:{ad:'Firavun Mezarı',tip:'cizgi',sut:5,sat:3,cizgi:Z5.slice(0,10),wild:7,yildiz:7,fs:10,genis:true,olcek:3.31,fiyat:43,
  s:[['on','10',22,{3:.5,4:2.5,5:10}],['j','J',22,{3:.5,4:2.5,5:10}],['a','A',20,{3:.5,4:4,5:15}],['bok','Skarabe',13,{3:3,4:10,5:75}],['kedi','Kedi',11,{3:3,4:10,5:75}],['anubis','Anubis',8,{2:.5,3:4,4:40,5:200}],['firavun','Firavun',6,{2:1,3:10,4:100,5:500}],['kitap','Mezar taşı',3.6,{}]],
  not:'Mezar taşı hem joker hem bonus. 3 tanesi 10 bedava dönüş verir; seçilen sembol bütün sütunu kaplar.'},
 teksas:{ad:'Vahşi Teksas',tip:'cizgi',sut:5,sat:3,cizgi:Z5,wild:8,yildiz:9,fs:8,fsKat:3,olcek:13.3,fiyat:21,
  s:[['on','10',18,{3:.6,4:1.6,5:5}],['j','J',18,{3:.6,4:1.6,5:5}],['q','Q',17,{3:.8,4:2,5:6}],['nal','Nal',14,{3:1.2,4:4,5:14}],['kaktus','Kaktüs',12,{3:1.6,4:6,5:22}],['cizme','Çizme',10,{3:2,4:9,5:34}],['sapka','Şapka',8,{3:3,4:14,5:60}],['boga','Longhorn',6,{3:5,4:30,5:150}],['sheriff','Şerif yıldızı',4,{3:6,4:40,5:250}],['dinamit','Dinamit',3.4,{}]],
  not:'Şerif yıldızı joker. 3 dinamit 8 bedava dönüş verir ve bütün kazançlar 3 katına çıkar.'},
 seker:{ad:'Şeker Yağmuru',tip:'yagmur',sut:6,sat:5,yildiz:9,fs:10,olcek:3.6,fiyat:38,bomba:'fs',bombaP:.028,
  s:[['muz','Muz',17,[.25,.75,2]],['uzum','Üzüm',16,[.4,.9,4]],['karpuz','Karpuz',15,[.5,1,5]],['mavi','Mavi şeker',13,[.8,1.2,8]],['yesil','Yeşil şeker',12,[1,1.5,10]],['mor','Mor şeker',11,[1.5,2,12]],['turuncu','Portakal şekeri',9,[2,5,15]],['pembe','Pembe jöle',7.5,[2.5,10,25]],['kalp','Kalp şeker',6,[10,25,50]],['lolipop','Lolipop',2.6,null]],
  not:'Aynı sembolden 8 tane nerede olursa olsun öder, patlar, üstten yenisi düşer. 4 lolipop 10 bedava dönüş; bombalar kazancı 100 kata kadar çarpar.'},
 zeus:{ad:'Zeus: Yıldırım',tip:'yagmur',sut:6,sat:5,yildiz:9,fs:12,olcek:1.75,fiyat:20,bomba:'hep',bombaP:.012,birik:true,
  s:[['mavi','Safir',17,[.25,.75,2]],['yesil','Zümrüt',16,[.4,.9,4]],['sari','Topaz',15,[.5,1,5]],['mor','Ametist',13,[.8,1.2,8]],['kirmizi','Yakut',12,[1,1.5,10]],['kadeh','Kadeh',11,[1.5,2,12]],['yuzuk','Yüzük',9,[2,5,15]],['saat','Kum saati',7.5,[2.5,10,25]],['tac','Taç',6,[10,25,50]],['zeus','Zeus',2.6,null]],
  not:'8 tane öder ve patlar. Zeus yıldırım atarsa çarpan küreleri düşer. 4 Zeus 12 bedava dönüş verir ve bedava dönüşlerde çarpanlar birikir.'}};
const bombaDeg=()=>{const r=Math.random();return r<.5?2:r<.7?3:r<.83?5:r<.91?8:r<.955?10:r<.98?15:r<.991?25:r<.997?50:100};
for(const k in SLOT){const S=SLOT[k];S.top=S.s.reduce((a,x)=>a+x[2],0)}
const slotSec=S=>{let r=Math.random()*S.top;for(let i=0;i<S.s.length;i++)if((r-=S.s[i][2])<0)return i;return 0};
const izgara=S=>Array.from({length:S.sut},()=>Array.from({length:S.sat},()=>slotSec(S)));
function cizgiOde(S,g){const kaz=[];let x=0;const n=S.cizgi.length;
 S.cizgi.forEach((L,ci)=>{let iyi=null;const ilk=g[0][L[0]];
  for(let a=0;a<S.s.length;a++){if(a===S.yildiz&&a!==S.wild)continue;if(a!==ilk&&ilk!==S.wild)continue;if(!Object.keys(S.s[a][3]||{}).length)continue;
   let k=0;while(k<S.sut&&(g[k][L[k]]===a||g[k][L[k]]===S.wild))k++;const o=(S.s[a][3][k]||0)*S.olcek/n;if(o&&(!iyi||o>iyi.x))iyi={c:ci,s:a,k,x:o}}
  if(iyi){kaz.push(iyi);x+=iyi.x}});return{kaz,x}}
const sayim=(g,a)=>g.reduce((t,s)=>t+s.filter(x=>x===a).length,0);
function cizgiDon(S,fs,ozel){const g=izgara(S);let{kaz,x}=cizgiOde(S,g);const r={g,kaz,x};
 if(S.sut===3&&g.every(s=>s.every(a=>a===g[0][0]))){r.x*=2;r.tam=1}
 if(fs&&ozel!=null){const st=g.map((s,i)=>s.includes(ozel)?i:-1).filter(i=>i>=0),o=S.s[ozel][3][st.length]||0;if(o){r.genis=st;r.x=x+o*S.olcek}}
 if(fs&&S.fsKat)r.x*=S.fsKat;
 r.yil=S.yildiz!=null?sayim(g,S.yildiz):0;return r}
function yagmurDon(S,fs,birik){let g=izgara(S);const adim=[];let x=0;const bom=[];
 const bombaVar=S.bomba==='hep'||(S.bomba==='fs'&&fs),ekle=(yeni)=>{if(!bombaVar)return;for(const[i,j]of yeni)if(g[i][j]!==S.yildiz&&Math.random()<S.bombaP){const d=bombaDeg();g[i][j]=-d;bom.push(d)}};
 ekle(g.flatMap((s,i)=>s.map((_,j)=>[i,j])));let yil=sayim(g,S.yildiz);
 for(;;){const kaz=[];S.s.forEach((s,a)=>{if(!s[3])return;const n=sayim(g,a);if(n>7)kaz.push({s:a,k:n,x:s[3][n>11?2:n>9?1:0]*S.olcek})});
  adim.push({g:g.map(s=>s.slice()),kaz});if(!kaz.length)break;x+=kaz.reduce((t,k)=>t+k.x,0);
  const sil=new Set(kaz.map(k=>k.s)),yeni=[];g=g.map((s,i)=>{const k=s.filter(a=>!sil.has(a)),e=S.sat-k.length;const y=Array.from({length:e},()=>slotSec(S));for(let j=0;j<e;j++)yeni.push([i,j]);return[...y,...k]});
  ekle(yeni);yil=Math.max(yil,sayim(g,S.yildiz));if(adim.length>40)break}
 let carpan=1;if(x>0&&bom.length){const t=bom.reduce((a,b)=>a+b,0);carpan=S.birik&&fs?birik.t+=t:t}
 return{adim,ham:x,bom,carpan,x:x*carpan,yil}}
export function slotOyna(ad,bonus=false){const S=SLOT[ad],don=S.tip==='cizgi'?(f,o)=>cizgiDon(S,f,o):(f,o,b)=>yagmurDon(S,f,b),sp=[];let top=0;
 const esik=S.tip==='cizgi'?3:4;let ana;
 if(bonus&&S.fs)do ana=don(false);while(ana.yil<esik);else ana=don(false);
 sp.push(ana);top+=ana.x;let ozel=null;
 if(S.fs&&ana.yil>=esik){ozel=S.genis?rnd(S.s.length-1):null;const birik={t:0};let n=S.fs;for(let i=0;i<n&&i<60;i++){const r=don(true,ozel,birik);r.fs=1;r.birik=birik.t;if(r.yil>=esik-(S.tip==='yagmur'?1:0)){n+=S.tip==='yagmur'?5:S.fs;r.ek=1}sp.push(r);top+=r.x;if(top>10000)break}ana.bonus=S.fs}
 return{ad,sp,ozel,x:Math.min(10000,Math.round(top*100)/100)}}
