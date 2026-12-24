// Ödeme oranı kontrolü: node kaynak/test-oran.mjs
import * as O from './oyunlar.js';
const N=+process.argv[2]||4e5, yz=x=>(x*100).toFixed(2)+'%';
for(const k in O.SLOT){let t=0,h=0,b=0,mx=0;for(let i=0;i<N;i++){const r=O.slotOyna(k);t+=r.x;if(r.x>0)h++;if(r.sp.length>1)b++;mx=Math.max(mx,r.x)}let bt=0;const M=O.SLOT[k].fs?N/40|0:0;for(let i=0;i<M;i++)bt+=O.slotOyna(k,true).x;
 console.log(k.padEnd(9),'oran',yz(t/N),'isabet',yz(h/N),'bonus 1/'+(b?Math.round(N/b):'-'),'en büyük',mx+'x',M?'bonus değeri '+(bt/M).toFixed(1)+'x':'')}
for(const s in O.PLINKO)for(const r in O.PLINKO[s]){const T=O.PLINKO[s][r];let c=1,t=0;for(let k=0;k<=s;k++){t+=c*T[k];c=c*(s-k)/(k+1)}console.log('plinko',s,r,yz(t/2**s))}
for(let n=1;n<11;n++){let t=0;for(const h in O.KENO[n])t+=O.KENO[n][h]*O.kenoP(n,+h);console.log('keno',n,yz(t),JSON.stringify(O.KENO[n]))}
for(const c in O.CARKLAR){const K=O.CARKLAR[c];console.log(K.ad,K.dizi.length,Object.entries(K.tur).map(([k,[n,x]])=>k+':'+yz(n*x/K.dizi.length)).join(' '))}
{let d=[],T={oyn:0,ban:0,ber:0,cfo:0,cfb:0};const cek=()=>{if(d.length<10)d=O.deste(8);return d.pop()};for(let i=0;i<N;i++){const r=O.bakara(cek);for(const y in T)T[y]+=O.bkTut(y,r)}console.log('bakara',Object.entries(T).map(([k,v])=>k+':'+yz(v/N)).join(' '))}
{const K=['kuc','buy','tek','cif','uc','z1','t4','t5','t6','t7','t8','t9','t10'],T={};for(const k of K){let t=0;for(let a=1;a<7;a++)for(let b=1;b<7;b++)for(let c=1;c<7;c++)t+=O.sbTut(k,[a,b,c]);T[k]=yz(t/216)}console.log('sicbo',JSON.stringify(T))}
{let t=0,y=0;const M=N/4|0;for(let i=0;i<M;i++){const d=O.deste(),b=[d[0],d[1]],k=[d[2],d[3]],f=[d[4],d[5],d[6]];const e=O.pokEl([...b,...f]),mx=Math.max(...b.map(c=>c%13===0?14:c%13+1));y+=1;if(e[0]>0||mx>10){y+=2;t+=O.pokSonuc(b,k,[...f,d[7],d[8]]).g}}console.log("hold'em",yz(1+(t-y)/M),'(ante başına)')}
{let t=0;for(let i=0;i<N;i++)if(O.roketPatla()>2)t+=2;console.log('roket 2x hedef',yz(t/N))}
