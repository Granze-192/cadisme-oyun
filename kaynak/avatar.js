// Karakterler: yüz çizimi, saç, kıyafet, aksesuar, animasyon ve emote'lar.
import {T,G,Yap,MALZ,tuval,TAU,V,lerp,kis,YF,yildizS} from './yap.js';
import {TEN,SAC_RENK,GOZ_RENK,KUM_RENK,ROZET,ROZ_RENK,avTemiz} from './esyalar.js';
const koyu=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
const BR=.3; // baş yarıçapı
// ---- yüz ----
function yuzCiz(c,W,a,hal){c.clearRect(0,0,W,W);c.save();c.translate(W/2,W*.47);c.scale(W/256*1.13,W/256*1.13);c.translate(-128,-256*.47);const ten=TEN[a.ten],kk=SAC_RENK[a.sacR],goz=GOZ_RENK[a.gozR],ix=54,gy=112;c.lineCap=c.lineJoin='round';
 const el=(x,y,rx,ry,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fill()},ciz=(f,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();f();c.stroke()};
 // yanak ve detaylar
 if(a.iz==='allik'){c.globalAlpha=.4;el(56,156,22,13,'#ff5f7a');el(200,156,22,13,'#ff5f7a');c.globalAlpha=1}
 if(a.iz==='cil')for(const[x,y]of[[62,146],[74,152],[56,156],[70,162],[194,146],[182,152],[200,156],[186,162]])el(x,y,3,3,koyu(ten,.68));
 if(a.iz==='ben')el(176,176,4.5,4.5,'#3a2018');
 if(a.iz==='yara'){ciz(()=>{c.moveTo(58,72);c.lineTo(78,158)},koyu(ten,.6),5);for(let i=0;i<4;i++)ciz(()=>{c.moveTo(54+i*5,90+i*17);c.lineTo(70+i*5,86+i*17)},koyu(ten,.6),3)}
 if(a.iz==='dovme'){c.save();c.translate(196,152);c.fillStyle='#1d2a5b';c.beginPath();for(let k=0;k<10;k++){const q=k%2?5:12,w=-Math.PI/2+k*Math.PI/5;c.lineTo(q*Math.cos(w),q*Math.sin(w))}c.fill();c.restore()}
 if(a.sakal==='kirli'||a.sakal==='dolu'){c.globalAlpha=a.sakal==='dolu'?0:.42;c.fillStyle=kk;c.beginPath();c.moveTo(8,130);c.quadraticCurveTo(40,172,96,168);c.quadraticCurveTo(128,160,160,168);c.quadraticCurveTo(216,172,248,130);c.lineTo(256,256);c.lineTo(0,256);c.filter='blur(5px)';c.fill();c.filter='none';c.globalAlpha=1}
 // gözler
 for(const s of[-1,1]){const x=128+s*ix*.92;
  if(a.iz==='goz'){c.globalAlpha=.55;el(x,gy-10,30,22,KUM_RENK[a.ustR]);c.globalAlpha=1}
  if(hal==='kapali'||hal==='gul'||a.goz==='cizgi'){ciz(()=>{if(hal==='gul'||(a.goz==='cizgi'&&hal!=='kapali'))c.arc(x,gy+10,20,Math.PI*1.12,Math.PI*1.88);else c.arc(x,gy-8,20,Math.PI*.15,Math.PI*.85)},'#1d1512',7);continue}
  if(a.goz==='para'){el(x,gy,24,27,'#e9ffe6');c.fillStyle='#1f8a45';c.font='800 46px '+YF;c.textAlign='center';c.textBaseline='middle';c.fillText('$',x,gy+3);ciz(()=>c.ellipse(x,gy,24,27,0,0,7),'#1f6a38',4);continue}
  if(a.goz==='yildiz'){el(x,gy,24,27,'#fff');c.fillStyle='#f4b52e';c.beginPath();for(let k=0;k<10;k++){const q=k%2?9:20,w=-Math.PI/2+k*Math.PI/5;c.lineTo(x+q*Math.cos(w),gy+q*Math.sin(w))}c.fill();ciz(()=>c.ellipse(x,gy,24,27,0,0,7),'#1d1512',4);continue}
  const[rx,ry]={yuvarlak:[21,25],badem:[25,17],uykulu:[23,22],kirpik:[23,24],keskin:[25,15],buyuk:[28,33],capraz:[23,26]}[a.goz]||[21,25],dx=a.goz==='capraz'?-s*9:s*-2;
  c.save();c.beginPath();c.ellipse(x,gy,rx,ry,a.goz==='badem'||a.goz==='keskin'?s*-.18:0,0,7);c.fillStyle='#fff';c.fill();c.clip();const ir=Math.min(ry,rx)*.7;el(x+dx,gy+2,ir,ir,goz);el(x+dx,gy+2,ir*.55,ir*.55,'#120c0a');el(x+dx-ir*.32,gy-ir*.3,ir*.26,ir*.26,'#fff');
  if(a.goz==='uykulu'){c.fillStyle=koyu(ten,.86);c.fillRect(x-30,gy-30,60,27)}if(a.goz==='keskin'){c.fillStyle='#0002';c.fillRect(x-30,gy-20,60,10)}c.restore();
  ciz(()=>c.ellipse(x,gy,rx,ry,a.goz==='badem'||a.goz==='keskin'?s*-.18:0,Math.PI*1.02,Math.PI*1.98),'#1d1512',5.5);
  if(a.goz==='uykulu')ciz(()=>{c.moveTo(x-rx,gy-3);c.lineTo(x+rx,gy-3)},'#1d1512',5.5);
  if(a.goz==='kirpik')for(let k=0;k<3;k++)ciz(()=>{const w=-.35-k*.38,u=s>0?w:Math.PI-w;c.moveTo(x+Math.cos(u)*rx,gy+Math.sin(u)*ry);c.lineTo(x+Math.cos(u)*(rx+10),gy+Math.sin(u)*(ry+10))},'#1d1512',4.5)}
 // kaşlar
 const ky=74;if(a.kas!=='yok')for(const s of[-1,1]){const x=128+s*ix*.92;const w={ince:5,kalin:12,kizgin:11,saskin:8,tek:11}[a.kas],y1=a.kas==='kizgin'?-9:a.kas==='saskin'?6:3,y2=a.kas==='kizgin'?10:a.kas==='saskin'?-2:-2,up=a.kas==='saskin'?-14:0;ciz(()=>{c.moveTo(x+s*24,ky+y1+up);c.quadraticCurveTo(x,ky-9+up,x-s*24,ky+y2+up)},a.sac==='kel'&&a.sacR===0?'#2a1b14':koyu(kk,.8),w)}
 if(a.kas==='tek')ciz(()=>{c.moveTo(100,74);c.lineTo(156,74)},koyu(kk,.8),11);
 // ağız
 const ay=192,m=hal==='gul'?'siritis':hal==='uzgun'?'uzgun':hal==='acik'?'acik':a.agiz,ko='#5a1a1f';
 if(m==='gulus')ciz(()=>c.arc(128,ay-26,34,Math.PI*.2,Math.PI*.8),ko,7);
 if(m==='siritis'||m==='altin'||m==='dil'){c.beginPath();c.moveTo(90,ay-14);c.quadraticCurveTo(128,ay-6,166,ay-14);c.quadraticCurveTo(160,ay+26,128,ay+26);c.quadraticCurveTo(96,ay+26,90,ay-14);c.fillStyle='#5a1a1f';c.fill();c.save();c.clip();c.fillStyle='#fff';c.fillRect(86,ay-18,84,18);if(m==='altin'){c.fillStyle='#f0b93a';c.fillRect(112,ay-18,15,18);c.fillRect(143,ay-18,14,18)}el(128,ay+26,22,13,'#e2596b');c.restore();if(m==='dil'){el(140,ay+26,15,20,'#e2596b');ciz(()=>{c.moveTo(140,ay+16);c.lineTo(140,ay+36)},'#b83b4e',3)}ciz(()=>{c.moveTo(90,ay-14);c.quadraticCurveTo(128,ay-6,166,ay-14);c.quadraticCurveTo(160,ay+26,128,ay+26);c.quadraticCurveTo(96,ay+26,90,ay-14)},ko,4)}
 if(m==='duz')ciz(()=>{c.moveTo(100,ay);c.lineTo(156,ay)},ko,7);
 if(m==='acik'){el(128,ay+2,15,19,ko);el(128,ay+12,10,8,'#e2596b')}
 if(m==='dudak'){el(128,ay+5,26,11,'#d23c56');c.fillStyle='#b82a44';c.beginPath();c.moveTo(100,ay+2);c.quadraticCurveTo(114,ay-14,128,ay-5);c.quadraticCurveTo(142,ay-14,156,ay+2);c.quadraticCurveTo(128,ay+8,100,ay+2);c.fill()}
 if(m==='uzgun')ciz(()=>c.arc(128,ay+26,30,Math.PI*1.2,Math.PI*1.8),ko,7);
 if(m==='carpik')ciz(()=>{c.moveTo(100,ay+2);c.quadraticCurveTo(136,ay+12,162,ay-14)},ko,7);
 if(hal==='uzgun'){el(62,150,7,12,'#7fd0ff');el(194,158,7,12,'#7fd0ff')}
 c.restore()}
// ---- gövde kumaşı ---- ön orta W/2; y=0 üst
function kumas(a){const R=KUM_RENK[a.ustR],ten=TEN[a.ten];return tuval(512,256,(c,W,H)=>{const o=W/2;c.fillStyle=R;c.fillRect(0,0,W,H);const dug=(n,x,f='#fff',b=60)=>{for(let i=0;i<n;i++){c.fillStyle=f;c.beginPath();c.arc(x,b+i*42,5,0,7);c.fill()}},ucg=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](o+x,y));c.fill()};
  const yaka=(g,d,f)=>ucg([[-g,0],[g,0],[0,d]],f);
  switch(a.ust){
   case'tisort':yaka(34,16,ten);c.fillStyle='#fff';c.font='64px "Alfa Slab One",serif';c.textAlign='center';c.fillText('★',o,140);break;
   case'gomlek':yaka(26,40,ten);ucg([[-46,0],[-20,0],[-2,44],[-34,34]],koyu(R,1.25));ucg([[46,0],[20,0],[2,44],[34,34]],koyu(R,1.25));c.fillStyle=koyu(R,.8);c.fillRect(o-9,42,18,H);dug(5,o,'#f6e7c8',64);break;
   case'atlet':c.fillStyle=ten;c.fillRect(0,0,W,34);c.fillStyle=R;c.fillRect(o-70,0,22,40);c.fillRect(o+48,0,22,40);c.fillRect(0,0,30,40);c.fillRect(W-30,0,30,40);break;
   case'kapson':c.fillStyle=koyu(R,.8);c.beginPath();c.roundRect(o-62,140,124,66,18);c.fill();ucg([[-40,0],[40,0],[0,46]],koyu(R,.65));c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(o-14,30);c.lineTo(o-16,90);c.moveTo(o+14,30);c.lineTo(o+16,84);c.stroke();break;
   case'forma':c.fillStyle='#fff';for(let i=0;i<8;i++)c.fillRect(i*64+16,0,32,H);yaka(30,30,ten);c.fillStyle='#17141d';c.font='800 90px '+YF;c.textAlign='center';c.lineWidth=10;c.strokeStyle='#fff';c.strokeText('10',o,150);c.fillText('10',o,150);c.strokeText('10',o-W/2+50,150);break;
   case'hawaii':for(let i=0;i<34;i++){const x=i*97%W,y=i*61%H;c.fillStyle=['#ffe27a','#ff7aa8','#8ff0c9','#fff'][i%4];for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.257)*11,y+Math.sin(k*1.257)*11,8,0,7);c.fill()}c.fillStyle='#e8703a';c.beginPath();c.arc(x,y,6,0,7);c.fill()}yaka(34,56,ten);dug(4,o,'#fff',80);break;
   case'kovboy':c.fillStyle='#f3ede0';c.fillRect(o-70,0,140,H);yaka(20,26,ten);dug(5,o,'#b08a5a',52);c.fillStyle=R;c.fillRect(0,0,o-46,H);c.fillRect(o+46,0,W,H);c.strokeStyle='#e9c98a';c.lineWidth=4;c.setLineDash([9,6]);c.strokeRect(o-190,8,138,H-20);c.strokeRect(o+52,8,138,H-20);c.setLineDash([]);break;
   case'deri':c.fillStyle='#fff';c.fillRect(o-24,0,48,H);yaka(22,20,ten);c.fillStyle=R;ucg([[-W/2,0],[-20,0],[-34,H],[-W/2,H]],R);ucg([[W/2,0],[20,0],[34,H],[W/2,H]],R);ucg([[-22,0],[-78,0],[-66,74],[-30,96]],koyu(R,1.35));ucg([[22,0],[78,0],[66,74],[30,96]],koyu(R,1.35));c.strokeStyle='#d8d8de';c.lineWidth=5;c.beginPath();c.moveTo(o-34,96);c.lineTo(o-32,H);c.moveTo(o+34,96);c.lineTo(o+32,H);c.moveTo(o+60,140);c.lineTo(o+104,126);c.stroke();break;
   case'takim':case'smokin':case'altin':{const sm=a.ust==='smokin',al=a.ust==='altin',ce=al?'#d9a02a':R;c.fillStyle=ce;c.fillRect(0,0,W,H);ucg([[-34,0],[34,0],[0,150]],al?'#17141d':'#fbf7ee');if(sm){dug(3,o,'#17141d',52)}else{ucg([[-9,6],[9,6],[13,96],[0,120],[-13,96]],al?'#f0b93a':koyu(R,.45)==='#000000'?'#c8283c':'#c8283c');ucg([[-11,0],[11,0],[7,16],[-7,16]],'#8c1c2e')}
     const kl=sm?'#0b0a0e':al?'#f6d266':koyu(ce,1.3);ucg([[-34,0],[-74,0],[-70,60],[-88,72],[0,156],[-4,140]],kl);ucg([[34,0],[74,0],[70,60],[88,72],[0,156],[4,140]],kl);dug(2,o,sm?'#0b0a0e':'#f6e7c8',178);c.fillStyle='#fff';ucg([[70,96],[108,96],[104,84],[96,92],[88,80],[80,92]],'#fff');if(al)for(let i=0;i<90;i++){c.fillStyle='#ffffff88';c.fillRect(i*89%W,i*53%H,3,3)}break}
   case'elbise':yaka(60,54,ten);for(let i=0;i<260;i++){c.fillStyle=i%3?koyu(R,1.5):'#ffffffaa';c.beginPath();c.arc(i*71%W,58+i*37%(H-58),3.5,0,7);c.fill()}break;
   case'kurk':for(let i=0;i<900;i++){c.strokeStyle=['#ffffff22','#00000026',koyu(R,1.3)][i%3];c.lineWidth=4;const x=i*131%W,y=i*47%H;c.beginPath();c.moveTo(x,y);c.lineTo(x+4,y+16);c.stroke()}ucg([[-30,0],[30,0],[18,H],[-18,H]],'#17141d');yaka(22,30,ten);break}
  c.fillStyle='#0003';c.fillRect(0,H-12,W,12)})}
const KISA=new Set(['tisort','forma','hawaii','atlet','elbise']), KOLSUZ=new Set(['atlet','elbise','kovboy']);
// ---- saç ----
function sacYap(y,a,sapkali){const r=BR,c=SAC_RENK[a.sacR],k2=koyu(c,.82),cap=(k=1.07,te=1.75,rx=-.5)=>y.ekle(G.yarim(r*k,26,te),c,0,.02,-.012,{rx,s:[1.02,1.03,1.02],m:'parlak'}),t=(x,yy,z,q,s,f=c)=>y.kure(q,f,x,yy,z,{s,m:'parlak',n:14});
 switch(a.sac){case'kel':return;
  case'kisa':cap();if(!sapkali)for(let i=-2;i<3;i++)t(i*.075,.265-Math.abs(i)*.018,.13,.085,[1,.7,1.25]);break;
  case'yan':cap();if(!sapkali){for(let i=0;i<5;i++)t(-.16+i*.075,.235+i*.018,.165-i*.012,.09,[1.3,.75,1]);t(.2,.2,.08,.09)}break;
  case'pomp':cap();if(!sapkali){t(0,.32,.12,.17,[1.25,.85,1.25]);t(0,.36,.02,.17,[1.2,.7,1.1])}break;
  case'afro':if(sapkali){cap(1.1);for(const s of[-1,1])t(s*.3,0,-.05,.17);t(0,-.02,-.26,.2)}else{y.kure(.44,c,0,.2,-.17,{s:[1,.95,.85],n:22});y.kure(.3,c,0,.3,.0,{s:[1.25,.75,.9],n:20});for(let i=0;i<26;i++){const u=i*2.4,q=.12+i%5*.16;t(Math.cos(u)*.39*Math.cos(q),.2+Math.sin(q)*.4,-.18+Math.sin(u)*.3*Math.cos(q),.09)}}break;
  case'uzun':cap(1.09,1.85,-.42);t(0,-.16,-.21,.24,[1.12,1.55,.5]);t(0,-.38,-.2,.2,[1.1,1,.45],k2);for(const s of[-1,1])t(s*.275,-.14,-.02,.1,[.62,2.7,1.1]);break;
  case'mullet':cap();t(0,-.13,-.24,.19,[1.15,1.35,.55]);t(0,-.29,-.235,.14,[1.15,1,.5],k2);if(!sapkali)for(let i=-2;i<3;i++)t(i*.075,.27,.11,.08,[1,.8,1.2]);break;
  case'kuyruk':cap();t(0,.14,-.32,.075,1,'#c8283c');for(let i=0;i<5;i++)t(0,.12-i*.1,-.38-Math.sin(i*.8)*.05,.1-i*.012,[1,1.2,1]);break;
  case'topuz':cap();if(!sapkali){t(0,.37,-.06,.14);y.tor(.09,.025,'#d9a441',0,.29,-.06,{rx:Math.PI/2})}break;
  case'mohawk':y.ekle(G.yarim(r*1.02,24,1.5),koyu(c,.6),0,.012,-.01,{rx:-.5,s:[1.01,1.01,1.01]});if(!sapkali)for(let i=0;i<10;i++){const u=-1+i*.3;y.koni(.075,.24,i%2?c:k2,0,.02+Math.cos(u)*.36,-Math.sin(u)*.35,{rx:-u,s:[.55,1,1],n:8,m:'parlak'})}break;
  case'kut':cap(1.1,1.9,-.34);for(let i=0;i<13;i++){const u=Math.PI*.02+i/12*Math.PI*.96+Math.PI;t(Math.cos(u)*.285,-.12,Math.sin(u)*.27+.03,.1,[1,1.75,1])}if(!sapkali)for(let i=-3;i<4;i++)t(i*.06,.2-Math.abs(i)*.01,.215-Math.abs(i)*.012,.06,[1,1.15,.6]);break;
  case'kivir':cap(1.08);for(let i=0;i<34;i++){const u=i*2.4,q=(i%6)*.24-.1;if(sapkali&&q>.35)continue;const z=Math.sin(u)*Math.cos(q)*.31-.05,yy=.07+Math.sin(q)*.31;if(z>.13&&yy<.2)continue;t(Math.cos(u)*Math.cos(q)*.32,yy,z,.085,1,i%3?c:k2)}break;
  case'orgu':cap(1.08,1.8,-.45);for(const s of[-1,1]){for(let i=0;i<6;i++)t(s*(.27+i*.006),-.1-i*.085,.1,.062-(i%2)*.006,[1,.9,1],i%2?k2:c);t(s*.3,-.62,.1,.04,1,'#c8283c')}break;
  case'diken':cap();if(!sapkali)for(let i=0;i<22;i++){const u=i*2.4,q=.35+(i%4)*.33,d=V(Math.cos(u)*Math.cos(q),Math.sin(q),Math.sin(u)*Math.cos(q)-.15).normalize();const Q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d),e=new T.Euler().setFromQuaternion(Q,'YXZ');if(d.z>.5&&d.y<.5)continue;y.koni(.065,.24,i%2?c:k2,d.x*.34,.03+d.y*.35,d.z*.34,{rx:e.x,ry:e.y,rz:e.z,n:7,m:'parlak'})}break}}
function sakalYap(y,a){const c=koyu(SAC_RENK[a.sacR],.9),t=(x,yy,z,q,s)=>y.kure(q,c,x,yy,z,{s,n:12});
 if(a.sakal==='biyik')for(const s of[-1,1])t(s*.052,-.105,.286,.05,[1.35,.55,.6]);
 if(a.sakal==='kovboy')for(const s of[-1,1]){t(s*.05,-.1,.29,.055,[1.3,.65,.7]);t(s*.115,-.155,.265,.036,[.8,1.9,.8]);t(s*.12,-.215,.25,.026,[.8,1.3,.8])}
 if(a.sakal==='keci'){t(0,-.25,.225,.06,[.95,1.3,.8]);t(0,-.32,.215,.04,[.9,1.2,.8])}
 const kabuk=(k,yy)=>{const g=new T.SphereGeometry(BR*k,26,12,0.12,Math.PI-.24,1.95,.95);y.ekle(g,c,0,yy,0,{s:[1.01,1.1,1.02]});for(let i=0;i<11;i++){const u=.3+i/10*(Math.PI-.6);t(Math.cos(u)*.225,-.2-Math.sin(u)*.055,Math.sin(u)*.185+.02,.07,[1.35,1,.9])}};
 if(a.sakal==='dolu'){kabuk(1.05,0);for(const s of[-1,1])t(s*.05,-.1,.283,.05,[1.35,.5,.6])}
 if(a.sakal==='buyuk'){kabuk(1.05,0);t(0,-.33,.175,.17,[1.1,1.15,.62]);t(0,-.5,.2,.115,[.95,1.6,.6]);for(const s of[-1,1])t(s*.055,-.1,.285,.055,[1.4,.6,.6])}}
function sapkaYap(y,a){const c=KUM_RENK[a.sapR],k=koyu(c,.7),r=BR;
 switch(a.sapka){
  case'bere':y.ekle(G.yarim(r*1.13,24),c,0,.075,-.01,{});y.tor(r*1.1,.05,koyu(c,1.25),0,.09,-.01,{rx:Math.PI/2,n:28});y.kure(.075,'#f3ede0',0,.42,-.01);break;
  case'kep':y.ekle(G.yarim(r*1.12,24),c,0,.09,-.015,{});y.sil(.2,.2,.025,k,0,.115,.26,{s:[1.15,1,1.15],n:24});y.kure(.025,k,0,.425,-.015);y.ekle(G.sekil(yildizS(.06),.01),'#f3ede0',0,.23,.285,{rx:-.35});break;
  case'huni':y.koni(.24,.62,'#ff6a2b',0,.55,-.02,{n:24});y.sil(.34,.34,.035,'#ff6a2b',0,.255,-.02,{n:4,ry:.78});y.sil(.115,.155,.11,'#fff',0,.53,-.02,{n:24});break;
  case'noel':y.tor(r*1.08,.06,'#f7f5f0',0,.12,-.01,{rx:Math.PI/2,n:28});y.koni(.3,.38,'#c8283c',0,.32,-.03,{n:22,rx:-.15});y.koni(.15,.3,'#c8283c',.1,.47,-.1,{rz:-1.2,n:16});y.kure(.075,'#f7f5f0',.27,.42,-.12);break;
  case'kulaklik':y.tor(.345,.028,'#17141d',0,.03,0,{a:Math.PI,n:26});for(const s of[-1,1]){y.sil(.105,.105,.08,c,s*.325,-.01,0,{rz:Math.PI/2,m:'parlak'});y.tor(.085,.012,c,s*.37,-.01,0,{ry:Math.PI/2,m:'isik',k:1.4})}break;
  case'fotr':y.sil(.44,.44,.022,c,0,.18,-.01,{s:[1,1,1.08],n:30});y.sil(.24,.3,.24,c,0,.3,-.01,{n:26});y.kure(.12,k,0,.42,.02,{s:[.6,.25,1.4]});y.sil(.3,.305,.06,'#17141d',0,.215,-.01,{n:26});break;
  case'kovboy':{const g=new T.CylinderGeometry(.56,.56,.024,36,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,p.getY(i)+x*x*.62-z*z*.12)}g.computeVertexNormals();y.ekle(g,c,0,.185,-.01,{s:[.92,1,1.02]});y.sil(.215,.29,.26,c,0,.31,-.01,{s:[.92,1,1.08],n:26});y.kure(.21,c,0,.43,-.01,{s:[.92,.34,1.08]});y.kure(.1,k,0,.49,.02,{s:[.45,.3,1.9]});y.sil(.288,.294,.045,'#3a2416',0,.215,-.01,{s:[.92,1,1.08],n:26});y.ekle(G.sekil(yildizS(.04),.014),'#f0b93a',0,.225,.3,{m:'metal'});break}
  case'silindir':y.sil(.44,.44,.025,'#17141d',0,.2,-.01,{n:30});y.sil(.29,.26,.44,'#17141d',0,.42,-.01,{n:28,m:'parlak'});y.sil(.272,.268,.075,c,0,.255,-.01,{n:28});break;
  case'korsan':{y.ekle(G.yarim(.33,22),'#17141d',0,.13,-.01,{});for(const s of[0,1])y.ekle(G.sekil(q=>{q.moveTo(-.46,0);q.quadraticCurveTo(0,.42,.46,0);q.quadraticCurveTo(0,-.1,-.46,0)},.03),'#17141d',0,.17,s?-.24:.24,{rx:s?.15:-.15});y.kure(.055,'#f3ede0',0,.29,.275,{s:[1,1,.5]});for(const s of[-1,1])y.kap(.013,.15,'#f3ede0',0,.215,.29,{rz:s*1.1});break}
  case'boynuz':y.sil(.27,.32,.07,'#4a2c1a',0,.17,-.01,{n:26});for(const s of[-1,1])for(let i=0;i<9;i++){const u=i/8;y.kure(.062*(1-u*.72),i>6?'#3a2a20':'#efe4cc',s*(.27+u*.4),.2+Math.sin(u*2.4)*.05+u*u*.24,-.02,{n:10,m:'parlak'})}break;
  case'tac':y.sil(.27,.25,.12,'#f0b93a',0,.27,-.01,{n:20,m:'metal'});for(let i=0;i<8;i++){const u=i*TAU/8;y.koni(.055,.16,'#f0b93a',Math.sin(u)*.24,.39,Math.cos(u)*.24-.01,{n:4,m:'metal'});y.kure(.026,['#c8283c','#2bb5a6','#5b8def'][i%3],Math.sin(u)*.268,.27,Math.cos(u)*.268-.01,{n:8,m:'isik',k:.9})}break;
  case'hale':y.tor(.24,.025,'#ffe9a0',0,.56,-.02,{rx:Math.PI/2,n:32,m:'isik',k:2.2});break}}
function yuzAks(y,a){const z=.285,gy=.018,cer='#17141d';
 const iki=f=>{for(const s of[-1,1])f(s)};
 switch(a.gozluk){
  case'yuvarlak':iki(s=>{y.tor(.075,.011,'#d9a441',s*.108,gy,z+.012,{n:22,m:'metal',ry:s*.3});y.kutu(.012,.012,.27,'#d9a441',s*.235,gy+.01,.14,{ry:s*-.42,m:'metal'})});y.kutu(.07,.012,.012,'#d9a441',0,gy+.01,z+.025,{m:'metal'});break;
  case'gunes':iki(s=>{y.kutu(.17,.115,.03,cer,s*.105,gy,z+.012,{r:.03,ry:s*.3,m:'parlak'});y.kutu(.014,.02,.28,cer,s*.25,gy+.02,.14,{ry:s*-.36})});y.kutu(.09,.025,.02,cer,0,gy+.03,z+.03);break;
  case'kalp':iki(s=>{y.kure(.052,'#e8283c',s*.105-.034,gy+.025,z+.012,{s:[1,1,.4],m:'parlak'});y.kure(.052,'#e8283c',s*.105+.034,gy+.025,z+.012,{s:[1,1,.4],m:'parlak'});y.koni(.088,.12,'#e8283c',s*.105,gy-.045,z+.01,{rz:Math.PI,s:[1,1,.28],m:'parlak'})});y.kutu(.08,.014,.014,'#e8283c',0,gy+.03,z+.03);break;
  case'monokl':y.tor(.08,.012,'#d9a441',.108,gy,z+.016,{n:22,m:'metal',ry:.3});for(let i=0;i<7;i++)y.kure(.009,'#d9a441',.185+Math.sin(i*.4)*.012,gy-.06-i*.034,z-.045,{n:6,m:'metal'});break;
  case'piksel':for(let i=-7;i<8;i++)y.kutu(.036,.036,.03,cer,i*.034,gy+.05,z+.028-Math.abs(i)*.0075,{});iki(s=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++)if(!(j&&(i===0||i===3)))y.kutu(.036,.036,.03,(i+j)%3===1?'#fff':cer,s*.105+(i-1.5)*.034,gy+.015-j*.034,z+.02-Math.abs(s*.105+(i-1.5)*.034)*.22)});break;
  case'bant':y.sil(.075,.075,.02,cer,-.108,gy,z+.01,{rx:Math.PI/2,ry:-.35});y.tor(.303,.009,cer,0,.05,0,{rx:Math.PI/2,rz:.25,n:30});break}
 const ag=-.175;
 if(a.aks==='puro'){y.sil(.024,.022,.2,'#6b3d1f',.07,ag,z+.075,{rx:1.45,rz:-.3,n:10});y.sil(.025,.025,.022,'#f0b93a',.055,ag+.002,z+.03,{rx:1.45,rz:-.3,n:10,m:'metal'});y.kure(.024,'#ff5a1f',.099,ag+.012,z+.172,{n:8,m:'isik',k:2.4})}
 if(a.aks==='pipo'){y.sil(.012,.012,.17,'#17141d',.07,ag-.015,z+.06,{rx:1.75,rz:-.3,n:8});y.sil(.042,.034,.09,'#6b3018',.1,ag-.01,z+.15,{n:14,m:'parlak'});y.sil(.03,.03,.01,'#ff5a1f',.1,ag+.037,z+.15,{n:12,m:'isik',k:1.8})}
 if(a.aks==='kurdan')y.sil(.005,.005,.15,'#e9c98a',.06,ag,z+.05,{rx:1.4,rz:-.5,n:6});
 if(a.aks==='sakiz')y.kure(.075,'#ff8fc0',0,ag,z+.05,{m:'parlak'})}
function boyunSirt(y,a){const c=KUM_RENK[a.sapR];
 if(a.boyun==='papyon'){for(const s of[-1,1])y.koni(.06,.1,a.ust==='smokin'?'#c8283c':c,s*.055,.52,.165,{rz:s*Math.PI/2,s:[1,1,.5]});y.kure(.025,'#17141d',0,.52,.175)}
 if(a.boyun==='bandana'){y.tor(.135,.045,c,0,.545,.015,{rx:Math.PI/2+.1});y.koni(.14,.17,c,0,.47,.15,{rz:Math.PI,rx:.18,s:[1,1,.35],n:4,ry:.78})}
 const kolye=(q,f,m)=>{for(let i=0;i<19;i++){const u=-1.35+i/18*2.7;y.kure(q,f,Math.sin(u)*.15,.51-Math.cos(u)*.16+.04,.12+Math.cos(u)*.09,{n:8,m})}};
 if(a.boyun==='zincir'){kolye(.02,'#f0b93a','metal');y.sil(.05,.05,.02,'#f0b93a',0,.36,.225,{rx:Math.PI/2,m:'metal'})}
 if(a.boyun==='elmas'){kolye(.018,'#dff6ff','metal');y.kure(.045,'#9fe8ff',0,.355,.228,{n:6,m:'isik',k:1.3})}
 if(a.boyun==='yildiz')y.ekle(G.sekil(yildizS(.075),.02),'#f0b93a',.13,.36,.185,{m:'metal',ry:.35});
 if(a.sirt==='canta'){y.kutu(.36,.42,.18,c,0,.27,-.29,{r:.07});y.kutu(.26,.18,.08,koyu(c,.75),0,.17,-.4,{r:.03});for(const s of[-1,1])y.tor(.15,.022,koyu(c,.7),s*.15,.33,-.02,{ry:Math.PI/2,s:[1.1,1.15,1]})}
 if(a.sirt==='gitar'){y.kure(.17,'#b5651d',.06,.12,-.27,{s:[1,1.05,.28],m:'parlak'});y.kure(.135,'#b5651d',0,.33,-.27,{s:[1,1,.32],m:'parlak'});y.sil(.05,.05,.01,'#17141d',.045,.18,-.325,{rx:Math.PI/2});y.kutu(.045,.5,.03,'#3a2416',-.1,.66,-.27,{rz:.24});y.kutu(.075,.13,.035,'#3a2416',-.175,.95,-.27,{rz:.24})}
 if(a.sirt==='pelerin'){for(let i=0;i<7;i++)y.kap(.055,.78,i%2?c:koyu(c,.85),(i-3)*.075,.05,-.2-Math.cos((i-3)*.4)*.05,{rx:.12,n:8});y.tor(.16,.035,'#f0b93a',0,.53,0,{rx:Math.PI/2,m:'metal'})}
 if(a.sirt==='kanat')for(const s of[-1,1])for(let i=0;i<7;i++)y.kure(.12,i%2?'#ffffff':'#eef3ff',s*(.16+i*.085),.42+Math.sin(i*.45)*.14-i*.012,-.24-i*.012,{s:[.42,2.1-i*.16,.2],rz:s*(.25+i*.1)});
 if(a.sirt==='jet'){for(const s of[-1,1]){y.sil(.09,.1,.4,'#cfd4dc',s*.11,.26,-.27,{m:'metal'});y.koni(.09,.12,'#c8283c',s*.11,.52,-.27,{m:'parlak'});y.sil(.06,.09,.09,'#3a3a42',s*.11,.02,-.27);y.koni(.055,.18,'#ff9a2b',s*.11,-.1,-.27,{rz:Math.PI,m:'isik',k:2.2})}y.kutu(.12,.3,.08,'#3a3a42',0,.27,-.25)}}
// ---- isim levhası ----
export function rozetCiz(c,id,x,y,r){const R=ROZET[id];if(!R)return;const g=c.createLinearGradient(x,y-r,x,y+r);g.addColorStop(0,'#fff');g.addColorStop(.25,ROZ_RENK[R[2]]);g.addColorStop(1,koyu(ROZ_RENK[R[2]],.55));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#17141d';c.beginPath();c.arc(x,y,r*.8,0,7);c.fill();c.font=`${r*1.05}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(R[1],x,y+r*.08)}
export function levha(ad,roz=[],lv=0,z='#17141de0',r='#f6e7c8'){const t=tuval(768,144,(c,W,H)=>{c.font='700 62px '+YF;const yz=c.measureText(ad).width,lw=lv?70:0,rw=roz.length*66,w=Math.min(W-8,yz+lw+rw+56);let x=(W-w)/2;c.fillStyle=z;c.beginPath();c.roundRect(x,18,w,104,52);c.fill();c.strokeStyle='#d9a441';c.lineWidth=4;c.stroke();x+=26;if(lv){c.fillStyle='#d9a441';c.beginPath();c.roundRect(x-6,40,58,60,14);c.fill();c.fillStyle='#17141d';c.font='800 44px '+YF;c.textAlign='center';c.textBaseline='middle';c.fillText(lv,x+23,73,52);x+=lw}for(const k of roz){rozetCiz(c,k,x+28,70,29);x+=66}c.font='700 62px '+YF;c.textAlign='left';c.textBaseline='middle';c.fillStyle=r;c.fillText(ad,x,74,W-x-24)});
 const m=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,toneMapped:false}));m.scale.set(2.5,.469,1);m.renderOrder=9;return m}
export function balonYap(x){const t=tuval(768,200,(c,W,H)=>{c.font='600 46px '+YF;const k=x.split(' ');const L=[''];for(const s of k){if(c.measureText(L[L.length-1]+' '+s).width>W-70&&L[L.length-1])L.push(s);else L[L.length-1]=(L[L.length-1]+' '+s).trim()}const S=L.slice(0,3),w=Math.min(W-6,Math.max(...S.map(s=>c.measureText(s).width))+56),h=S.length*52+28;c.fillStyle='#fffaf0';c.beginPath();c.roundRect((W-w)/2,H-24-h,w,h,26);c.fill();c.beginPath();c.moveTo(W/2-16,H-26);c.lineTo(W/2+16,H-26);c.lineTo(W/2,H-4);c.fill();c.fillStyle='#17141d';c.textAlign='center';c.textBaseline='middle';S.forEach((s,i)=>c.fillText(s,W/2,H-24-h+40+i*52,W-40))});
 const m=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,toneMapped:false}));m.scale.set(2.3,.6,1);m.renderOrder=10;return m}
// ---- karakter ----
let kuponGeo=null,kuponMat=null;
export function avatar(av,o={}){const a=o.hazir?av:avTemiz(av),g=new T.Group,b=new T.Group;g.add(b);g.b=b;g.av=a;const ten=TEN[a.ten],R=a.ust==='altin'?'#d9a02a':KUM_RENK[a.ustR],A=KUM_RENK[a.altR],AY=KUM_RENK[a.ayakR],ks=a.kilo;
 const grp=(p,x,y,z)=>{const q=new T.Group;q.position.set(x,y,z);p.add(q);return q};
 const gv=g.gv=grp(b,0,.76,0); // kalça
 // gövde
 const tex=kumas(a),pr=[[.001,-.03],[.19,-.03],[.205,.03],[.2,.14],[.215,.3],[.235,.42],[.2,.52],[.11,.575],[.07,.6],[.001,.6]];const lg=G.don(pr,26,Math.PI,TAU);{const p=lg.attributes.position,uv=lg.attributes.uv;for(let i=0;i<p.count;i++)uv.setY(i,kis((p.getY(i)+.03)/.6))}
 const gm=new T.Mesh(lg,new T.MeshStandardMaterial({map:tex,roughness:a.ust==='altin'||a.ust==='elbise'?.35:a.ust==='deri'?.4:.85,metalness:a.ust==='altin'?.5:0}));gm.scale.set(1.12*ks,1,.78*ks);gv.add(gm);
 {const y=new Yap;y.sil(.075,.085,.12,ten,0,.61,0,{n:14});const pc=a.alt==='chaps'?'#2f4a7a':A;y.kure(.215,pc,0,-.01,0,{s:[1.06*ks,.62,.8*ks]});if(a.alt!=='etek')y.sil(.226,.226,.045,'#2a1a12',0,.02,0,{s:[1.06*ks,1,.8*ks]}).kutu(.07,.05,.03,'#f0b93a',0,.02,.185*ks,{m:'metal'});
  if(a.alt==='etek'||a.ust==='elbise')y.ekle(G.sil(.2,.37,.42,24,true),a.ust==='elbise'?R:A,0,-.16,0,{s:[1.08*ks,1,.95*ks]}).ekle(G.sil(.2,.36,.419,24,true),koyu(a.ust==='elbise'?R:A,.6),0,-.16,0,{s:[-1.05*ks,1,.93*ks]});
  if(a.ust==='kurk')for(let i=0;i<14;i++){const u=i*TAU/14;y.kure(.085,i%2?R:koyu(R,1.25),Math.sin(u)*.19,.5-Math.max(0,Math.cos(u))*.1,Math.cos(u)*.14,{n:9})}
  if(a.ust==='kapson')y.kure(.17,koyu(R,.85),0,.51,-.13,{s:[1.15,.7,.7]});
  boyunSirt(y,a);y.bitir(!!o.golge,gv)}
 // baş
 const bs=g.bas=grp(gv,0,.66,0),hb=grp(bs,0,.235,0);g.hb=hb;
 {const y=new Yap;y.kure(BR,ten,0,0,0,{s:[1,1.06,.96],n:26});for(const s of[-1,1])y.kure(.065,ten,s*.295,-.01,-.01,{s:[.5,1,.8]});
  const bz=.29;if(a.burun==='kucuk')y.kure(.032,koyu(ten,.93),0,-.055,bz+.005);if(a.burun==='yuvarlak')y.kure(.055,koyu(ten,.93),0,-.055,bz+.012);if(a.burun==='uzun')y.kap(.03,.07,koyu(ten,.93),0,-.045,bz+.02,{rx:-.5});if(a.burun==='kemer'){y.kap(.028,.07,koyu(ten,.93),0,-.03,bz+.008,{rx:-.25});y.kure(.04,koyu(ten,.93),0,-.075,bz+.02)}
  const sp=!['yok','kulaklik','hale'].includes(a.sapka);sacYap(y,a,sp);sakalYap(y,a);sapkaYap(y,a);yuzAks(y,a);y.bitir(!!o.golge,hb)}
 {const w=128,mk=h=>tuval(w*2,w*2,(c,W)=>yuzCiz(c,W,a,h),{an:4});g.yuz={normal:mk('normal'),kapali:mk('kapali')};g.yuzYap=h=>g.yuz[h]||(g.yuz[h]=mk(h));const m=new T.Mesh(new T.SphereGeometry(BR*1.012,28,24,Math.PI*.5-.98,1.96,.72,1.72),new T.MeshStandardMaterial({map:g.yuz.normal,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));m.scale.set(1,1.06,.965);hb.add(m);g.yuzM=m}
 // kollar
 g.kol=[];g.dir=[];const kolR=KOLSUZ.has(a.ust)?(a.ust==='kovboy'?'#f3ede0':ten):R,onR=KISA.has(a.ust)?ten:a.ust==='kovboy'?'#f3ede0':R;
 for(const s of[-1,1]){const k=grp(gv,s*(.262*ks+.012),.485,0),d=grp(k,s*.015,-.24,0);let y=new Yap;y.kap(.074,.17,kolR,0,-.11,0);y.kure(.08,kolR,0,-.015,0);if(a.ust==='kurk')y.kure(.11,koyu(R,1.2),0,-.02,0);y.bitir(false,k);y=new Yap;y.kap(.064,.15,onR,0,-.1,0);if(!KISA.has(a.ust))y.sil(.072,.072,.045,['takim','smokin','altin'].includes(a.ust)?'#fbf7ee':koyu(onR,.8),0,-.2,0,{n:12});y.kure(.074,ten,0,-.262,0,{s:[.85,1.1,1]});y.kure(.03,ten,-s*.05,-.245,.045);if(a.ust==='altin'||a.boyun==='zincir')y.tor(.07,.013,'#f0b93a',0,-.2,0,{rx:Math.PI/2,m:'metal'});y.bitir(false,d);g.kol.push(k);g.dir.push(d)}
 // bacaklar
 g.bac=[];g.diz=[];for(const s of[-1,1]){const k=grp(b,s*.105*ks,.74,0),d=grp(k,0,-.34,0);let y=new Yap;const kisa=a.alt==='sort',cor=a.alt==='etek'||a.ust==='elbise',ur=cor?koyu(ten,.95):a.alt==='chaps'?'#6b4423':a.alt==='kot'?A:A;y.kap(.093,.22,ur,0,-.16,0);if(kisa)y.sil(.105,.115,.26,A,0,-.13,0);y.bitir(false,k);y=new Yap;y.kap(.078,.2,kisa||cor?ten:ur,0,-.15,0);if(a.alt==='chaps')for(let i=0;i<4;i++)y.kutu(.05,.02,.02,'#e9c98a',s*.085,-.05-i*.07,0);
  if(a.ayak==='cizme'){y.sil(.095,.085,.24,AY,0,-.25,0,{m:'parlak'});y.kutu(.15,.1,.29,AY,0,-.352,.055,{r:.045,m:'parlak'});y.kutu(.11,.05,.09,'#2a1a12',0,-.385,-.045);y.ekle(G.sekil(yildizS(.04),.012),'#f0b93a',s*.088,-.22,0,{ry:s*Math.PI/2,m:'metal'})}
  else if(a.ayak==='klasik'){y.kutu(.15,.095,.3,AY,0,-.352,.06,{r:.045,m:'parlak'});y.kutu(.152,.025,.3,'#17141d',0,-.392,.06)}
  else{const alt=a.ayak==='altin';y.kutu(.165,.12,.31,alt?'#f0b93a':AY,0,-.345,.06,{r:.055,m:alt?'metal':'mat'});y.kutu(.17,.04,.32,'#fff',0,-.385,.06,{r:.018});y.kutu(.1,.03,.1,'#fff',0,-.29,.13,{rx:.5})}
  y.bitir(false,d);g.bac.push(k);g.diz.push(d)}
 g.scale.set(1,a.boy,1);
 const gl=new T.Mesh(G.dis(.42,24),golgeMat);gl.position.y=.02;gl.rotation.x=-Math.PI/2;g.add(gl);g.gl=gl;
 g.goz=Math.random()*4;g.cur={};g.dumanli=a.aks==='puro'||a.aks==='pipo';
 g.kupon=ac=>{if(ac&&!g.kp){kuponGeo=kuponGeo||new T.PlaneGeometry(.2,.32);kuponMat=kuponMat||new T.MeshStandardMaterial({side:2,roughness:.8,map:tuval(128,200,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,128,200);c.fillStyle='#c8283c';c.fillRect(0,0,128,34);c.fillStyle='#fff';c.font='800 24px '+YF;c.textAlign='center';c.fillText('KUPON',64,25);for(let i=0;i<6;i++){c.fillStyle='#3a3340';c.fillRect(10,46+i*20,66,6);c.fillStyle='#2f8f5b';c.fillRect(92,44+i*20,26,10)}for(let i=0;i<22;i++){c.fillStyle='#17141d';c.fillRect(12+i*5,172,1+i%3,20)}})});kuponMat.ortak=1;const m=new T.Mesh(kuponGeo,kuponMat);m.position.set(0,-.3,.1);m.rotation.set(-1.1,0,.15);g.dir[0].add(m);g.kp=m}else if(!ac&&g.kp){g.kp.removeFromParent();g.kp=null}};
 return g}
const golgeMat=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.32,depthWrite:false});golgeMat.ortak=1;
export function avatarSil(g){g.traverse(m=>{if(m.isMesh&&!m.geometry.parameters)m.geometry.dispose();if(m.isSprite){m.material.map&&m.material.map.dispose();m.material.dispose()}});for(const k in g.yuz)g.yuz[k].dispose();g.removeFromParent()}
export function isimKoy(g,ad,roz,lv){if(g.isim){g.isim.material.map.dispose();g.isim.removeFromParent()}g.isim=levha(ad,roz,lv);g.isim.position.y=2.28*(g.av.boy||1)/g.scale.y;g.add(g.isim)}
export function konus(g,x,sn=5){if(g.balon){g.balon.material.map.dispose();g.balon.removeFromParent()}g.balon=balonYap(x);g.balon.position.y=2.78;g.balonT=performance.now()/1000+sn;g.add(g.balon)}
// ---- emote listesi ----
export const EMOTE=[null,['El salla','👋'],['Dans','🕺'],['Robot dansı','🤖'],['Alkış','👏'],['Kahkaha','😂'],['Ağla','😭'],['Takla','🤸'],['Para saç','💸'],['Selam ver','🤠'],['Öpücük','😘'],['Kızgın','😡'],['Yere yat','💀']];
export const EM_SURE=[0,2.6,9,9,3.5,3.5,4.5,1.15,4,2.4,2.4,3,6];
// ---- parçacıklar: duman, para, kalp, damla ----
const PT={},parca=[];
const pMat=k=>PT[k]||(PT[k]=new T.SpriteMaterial({transparent:true,depthWrite:false,toneMapped:false,map:tuval(64,64,c=>{if(k==='duman'){const q=c.createRadialGradient(32,32,2,32,32,30);q.addColorStop(0,'#ffffff66');q.addColorStop(1,'#ffffff00');c.fillStyle=q;c.fillRect(0,0,64,64)}else{c.font='46px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(k,32,35)}})}));
export function parcaAt(par,k,p,v,sn,s0,s1,yer=0){if(parca.length>140)return;const m=new T.Sprite(pMat(k).clone());m.material.map=pMat(k).map;m.position.copy(p);m.v=v;m.t=0;m.sn=sn;m.s0=s0;m.s1=s1;m.yc=yer;m.scale.setScalar(s0);m.renderOrder=5;par.add(m);parca.push(m)}
export function parcaTik(dt){for(let i=parca.length-1;i>=0;i--){const m=parca[i];m.t+=dt;const u=m.t/m.sn;if(u>=1||!m.parent){m.removeFromParent();m.material.dispose();parca.splice(i,1);continue}m.v.y-=m.yc*dt;m.position.addScaledVector(m.v,dt);m.scale.setScalar(lerp(m.s0,m.s1,u));m.material.opacity=u<.7?1:(1-u)/.3;if(m.yc)m.material.rotation+=dt*3}}
const tmp=new T.Vector3;
// ---- animasyon ---- h: {mv:0/1/2, em, emT(başlangıç), hava:bool, vy, otur:bool, dus(başlangıç), inis, is:'krup' hali}
export function canlandir(g,h,t,dt){const c=g.cur,k=Math.min(1,dt*14),b=g.b,K=g.kol,D=g.dir,B=g.bac,Z=g.diz;
 const P={by:0,bx:0,bz:0,bry:0,gx:0,gz:0,gy:0,hx:0,hy:0,hz:0,k0x:.06,k0z:-.1,k1x:.06,k1z:.1,k0y:0,k1y:0,d0:-.22,d1:-.22,d0z:0,d1z:0,b0:0,b1:0,b0z:-.03,b1z:.03,z0:.02,z1:.02};let yuz=null,hiz=k;
 const mv=h.mv,em=h.em||0,et=t-(h.emT||0);
 if(h.otur){P.by=-.34;P.b0=P.b1=-1.5;P.z0=P.z1=1.45;P.b0z=-.12;P.b1z=.12;P.k0x=P.k1x=-.55;P.d0=P.d1=-.75;P.gx=.05;P.hy=Math.sin(t*.5+g.id)*.12;P.gz=Math.sin(t*.9+g.id)*.015}
 else if(h.hava){const up=kis((h.vy||0)/5,-1,1);P.b0=-.95*Math.max(.25,up)-.1;P.b1=.35-.3*up;P.z0=1.3*Math.max(.35,up);P.z1=.75;P.k0x=-1.1-.9*(1-up)*.5;P.k1x=-.5;P.k0z=-.75-(1-up)*.45;P.k1z=.75+(1-up)*.45;P.d0=P.d1=-.5;P.gx=.08+.1*up;hiz=Math.min(1,dt*18)}
 else if(mv){const w=mv>1?11.5:8.2,s=Math.sin(t*w),q=Math.cos(t*w),a=mv>1?.95:.58;P.b0=s*a;P.b1=-s*a;P.z0=Math.max(0,q)*(mv>1?1.5:.85)+.08;P.z1=Math.max(0,-q)*(mv>1?1.5:.85)+.08;P.k0x=-s*a*.95;P.k1x=s*a*.95;P.d0=P.d1=mv>1?-1.45:-.45;P.by=Math.abs(q)*(mv>1?.075:.04)-.02;P.gx=mv>1?.22:.06;P.gy=s*.11;P.hx=mv>1?-.12:-.02;P.gz=s*.03}
 else{const n=Math.sin(t*1.9+g.id);P.by=n*.006;P.gx=.012+n*.008;P.k0z-=n*.02;P.k1z+=n*.02;P.hy=Math.sin(t*.45+g.id*1.7)*.18;P.hx=Math.sin(t*.7+g.id)*.03}
 // iniş yumuşaması
 if(h.inis&&t-h.inis<.24&&!h.hava){const u=Math.sin((t-h.inis)/.24*Math.PI);P.by-=u*.13;P.b0-=u*.55;P.b1-=u*.55;P.z0+=u*1.05;P.z1+=u*1.05;P.gx+=u*.16;hiz=Math.min(1,dt*26)}
 if(em&&!mv&&!h.hava){const s=Math.sin,q=Math.cos;hiz=Math.min(1,dt*20);
  if(em===1){P.k1x=-.2;P.k1z=2.55+s(t*11)*.3;P.d1=-.25;P.d1z=s(t*11)*.35;P.hz=.1;yuz='gul'}
  if(em===2){const w=t*7.5;P.bry=s(w*.25)*.5;P.by=Math.abs(s(w))*.05-.03;P.bz=0;P.gz=s(w)*.16;P.k0x=-1.5+s(w)*.7;P.k1x=-1.5-s(w)*.7;P.d0=P.d1=-1.1;P.k0z=-.5;P.k1z=.5;P.b0=-.18-Math.max(0,s(w))*.3;P.b1=-.18-Math.max(0,-s(w))*.3;P.z0=P.z1=.45;P.hz=-s(w)*.12;yuz='gul'}
  if(em===3){const n=Math.floor(t*2.6);hiz=Math.min(1,dt*30);const r=[[-1.57,0,-1.57,.0],[0,-1.57,-1.57,0],[-1.57,0,0,1.57],[-.2,-1.4,-.2,1.4]][n%4];P.k0x=r[0];P.k0z=r[1];P.k1x=r[2];P.k1z=r[3];P.d0=n%2?-1.57:0;P.d1=n%2?0:-1.57;P.hy=n%3-1;P.gy=(n%3-1)*.3;P.b0=n%2?-.3:0;P.z0=n%2?.5:0}
  if(em===4){const u=Math.abs(s(t*10));P.k0x=P.k1x=-1.15;P.k0z=.35-u*.42;P.k1z=-.35+u*.42;P.d0=P.d1=-.9;P.by=u*.012;yuz='gul'}
  if(em===5){const u=Math.abs(s(t*13));P.gx=-.18+u*.12;P.hx=-.3+u*.15;P.k0x=P.k1x=-.75;P.k0z=.3;P.k1z=-.3;P.d0=P.d1=-1.5;P.by=u*.02;yuz='gul'}
  if(em===6){P.gx=.35;P.hx=.4+s(t*16)*.04;P.k0x=P.k1x=-1.7;P.k0z=.32;P.k1z=-.32;P.d0=P.d1=-1.75;P.b0=P.b1=-.25;P.z0=P.z1=.5;yuz='uzgun';if(Math.random()<dt*7)parcaAt(g.parent,'💧',tmp.set(g.position.x+(Math.random()-.5)*.3,g.position.y+1.5,g.position.z).clone().add(V(s(g.rotation.y)*.35,0,q(g.rotation.y)*.35)),V((Math.random()-.5),.9,(Math.random()-.5)),.8,.1,.07,6)}
  if(em===7){const u=kis(et/1.05);P.by=s(u*Math.PI)*.85;P.bx=u*TAU;P.b0=P.b1=-1.2*s(u*Math.PI);P.z0=P.z1=1.6*s(u*Math.PI);P.k0x=P.k1x=-1.4*s(u*Math.PI);hiz=1}
  if(em===8){P.k0x=-1.35;P.d0=-1;P.k0z=.1;P.k1x=-1.45+s(t*18)*.25;P.k1z=-.15;P.d1=-.7;P.gy=s(t*2)*.4;yuz='gul';if(Math.random()<dt*16)parcaAt(g.parent,'💵',tmp.set(g.position.x,g.position.y+1.35,g.position.z).clone(),V(s(g.rotation.y+(Math.random()-.5)*1.6)*2.4,2.2+Math.random()*1.6,q(g.rotation.y+(Math.random()-.5)*1.6)*2.4),1.9,.26,.22,4.2)}
  if(em===9){const u=s(kis(et/2.2)*Math.PI);P.k1x=-2.35*u;P.k1z=-.15*u;P.d1=-1.35*u;P.gx=.42*u;P.hx=.25*u;P.k0x=.35*u;P.d0=-1.2*u}
  if(em===10){const u=kis(et/.6);P.k1x=et<.9?-1.75:-1.35;P.k1z=-.3;P.d1=et<.9?-2:-.3;yuz=et<.9?'kapali':'gul';if(et>.9&&!g.opt){g.opt=1;for(let i=0;i<7;i++)parcaAt(g.parent,'❤️',V(g.position.x,g.position.y+1.55,g.position.z),V(s(g.rotation.y+(Math.random()-.5))*1.4,.6+Math.random()*.8,q(g.rotation.y+(Math.random()-.5))*1.4),1.6,.12,.36)}}else g.opt=0;
  if(em===11){const w=t*13;P.gx=.18;P.hx=.12;P.hz=s(w*1.7)*.05;P.k0x=P.k1x=.25;P.d0=P.d1=-1.7;P.k0z=-.35;P.k1z=.35;P.b0=-Math.max(0,s(w))*.75;P.b1=-Math.max(0,-s(w))*.75;P.z0=Math.max(0,s(w))*1.1;P.z1=Math.max(0,-s(w))*1.1;yuz='uzgun';if(Math.random()<dt*5)parcaAt(g.parent,'💢',V(g.position.x+(Math.random()-.5)*.5,g.position.y+2,g.position.z),V(0,.7,0),.8,.15,.28)}
  if(em===12){const u=kis(et/.55);P.bx=-Math.PI/2*u*u;P.by=.1*u;P.bz=.6*u;P.k0z=-1.2*u;P.k1z=1.2*u;P.b0z=-.25*u;P.b1z=.25*u;yuz=u===1?'kapali':'acik'}}
 // itilme
 const dg=t-(h.dus??-9);if(dg<1.1){const u=dg<.35?dg/.35:dg<.7?1:1-(dg-.7)/.4;P.bx=-1.45*u;P.by=.14*u+Math.sin(kis(dg/.35)*Math.PI)*.35;P.k0z=-1.6*u;P.k1z=1.6*u;P.b0=-.6*u;P.b1=-.3*u;yuz='acik';hiz=1}
 // krupiye hareketleri
 if(h.is==='bekle'){P.k0x=P.k1x=-.72;P.k0z=.2;P.k1z=-.2;P.d0=P.d1=-.95;P.hy=Math.sin(t*.6+g.id)*.35}
 if(h.is==='cevir'){const u=Math.sin(kis(h.ist/1.1)*Math.PI);P.k1x=-1.25-.35*u;P.k1z=.95-1.5*u;P.d1=-.3;P.gy=.55*u-.2;P.gx=.2;P.k0x=-.72;P.d0=-.95;P.k0z=.2;hiz=Math.min(1,dt*18)}
 if(h.is==='dagit'){const u=Math.abs(Math.sin(t*5));P.k1x=-1.05-u*.35;P.k1z=-.35+Math.sin(t*2.5)*.55;P.d1=-.9+u*.7;P.k0x=-.85;P.k0z=.3;P.d0=-1.15;P.hx=.2;P.gy=Math.sin(t*2.5)*.2;hiz=Math.min(1,dt*18)}
 if(h.is==='salla'){P.k0x=P.k1x=-1.9+Math.sin(t*26)*.2;P.k0z=.32;P.k1z=-.32;P.d0=P.d1=-1.1;P.gy=Math.sin(t*13)*.08;yuz='gul'}
 if(h.is==='goster'){P.k1x=-1.3;P.k1z=.5;P.d1=-.15;P.k0x=.2;P.d0=-1.1;P.gx=.12;yuz='gul'}
 if(h.is==='cizgi'){P.k0x=-1.45;P.d0=-.45;P.k1x=-1.1;P.d1=-1.2;P.k1z=-.2}
 const S=(n,v,e=k)=>c[n]=c[n]===undefined?v:lerp(c[n],v,Math.min(1,Math.max(e,hiz)));
 b.position.set(0,S('by',P.by),S('bz',P.bz));if(em===7&&et<1.1||dg<1.1){b.rotation.x=P.bx;c.bx=P.bx%TAU;if(em===7&&et>1.04)c.bx=0}else b.rotation.x=S('bx',P.bx);b.rotation.y=S('bry',P.bry);if(em===7&&et<1.1)b.position.y=P.by+Math.sin(kis(et/1.05)*Math.PI)*.1,b.position.z=0;
 const gv=g.gv;gv.rotation.set(S('gx',P.gx),S('gy',P.gy),S('gz',P.gz));g.bas.rotation.set(S('hx',P.hx),S('hy',P.hy),S('hz',P.hz));
 K[0].rotation.set(S('k0x',P.k0x),S('k0y',P.k0y),S('k0z',P.k0z));K[1].rotation.set(S('k1x',P.k1x),S('k1y',P.k1y),S('k1z',P.k1z));D[0].rotation.set(S('d0',P.d0),0,S('d0z',P.d0z));D[1].rotation.set(S('d1',P.d1),0,S('d1z',P.d1z));
 if(g.kp&&!em&&!h.otur&&!h.hava){K[0].rotation.x=c.k0x=lerp(c.k0x,-.5,.3);D[0].rotation.x=c.d0=lerp(c.d0,-1,.3)}
 B[0].rotation.set(S('b0',P.b0),0,S('b0z',P.b0z));B[1].rotation.set(S('b1',P.b1),0,S('b1z',P.b1z));Z[0].rotation.x=S('z0',P.z0);Z[1].rotation.x=S('z1',P.z1);
 // göz kırpma ve ifade
 if(!yuz){if(t>g.goz){if(t>g.goz+.13)g.goz=t+1.5+Math.random()*4;yuz='kapali'}else yuz='normal'}
 if(g.yz!==yuz){g.yz=yuz;g.yuzM.material.map=g.yuzYap(yuz)}
 if(g.dumanli&&g.parent&&g.visible&&Math.random()<dt*1.6){g.hb.getWorldPosition(tmp);g.parent.worldToLocal(tmp);tmp.add(V(Math.sin(g.rotation.y+.2)*.46,-.12,Math.cos(g.rotation.y+.2)*.46));parcaAt(g.parent,'duman',tmp.clone(),V((Math.random()-.5)*.12,.35,(Math.random()-.5)*.12),2.4,.07,.42)}
 if(g.balon&&t>g.balonT){g.balon.material.map.dispose();g.balon.removeFromParent();g.balon=null}}
// hazır karakterler: krupiye ve müşteriler
export const krupiye=(i,kad)=>avatar({ten:[1,3,0,4,2,5][i%6],sac:kad?['topuz','kut','kuyruk'][i%3]:['kisa','yan','pomp'][i%3],sacR:[1,0,6,2,4,0][i%6],goz:kad?'kirpik':'badem',gozR:i%4,kas:kad?'ince':'kalin',agiz:kad?'dudak':'gulus',burun:'kucuk',sakal:kad?'yok':['yok','biyik','kirli'][i%3],ust:'smokin',ustR:[0,4,7,13,5,8][i%6],alt:'kumas',altR:13,ayak:'klasik',ayakR:13,boyun:'papyon',sapka:'yok',gozluk:'yok',aks:'yok',sirt:'yok',iz:'yok',boy:kad?.97:1.02,kilo:kad?.93:1.03,sapR:0},{hazir:1});
