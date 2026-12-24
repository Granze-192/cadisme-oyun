// 3B yapı araçları: köşe renkli geometrileri tek ağda birleştirir, böylece binlerce parça birkaç çizim çağrısına iner.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
export const TAU=Math.PI*2, V=(x,y,z)=>new T.Vector3(x,y,z), lerp=(a,b,t)=>a+(b-a)*t, kis=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const YF='"Barlow Condensed","Arial Narrow",system-ui,sans-serif', DF='"Alfa Slab One","Rockwell","Georgia",serif';
export const MALZ={
 mat:new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0}),
 parlak:new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.05}),
 metal:new T.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.95}),
 isik:new T.MeshBasicMaterial({vertexColors:true}),
 pencere:new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.045,depthWrite:false,side:2}),
 cam:new T.MeshStandardMaterial({vertexColors:true,roughness:.18,metalness:.1,transparent:true,opacity:.2,depthWrite:false,side:2})};
const _m=new T.Matrix4,_q=new T.Quaternion,_e=new T.Euler,_c=new T.Color;
const gz={};const on=(k,f)=>gz[k]||(gz[k]=f());
export const G={
 kutu:(w,h,d,r=0)=>r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),
 sil:(a,b,h,n=20,ac=false)=>on(`s${a},${b},${h},${n},${ac}`,()=>new T.CylinderGeometry(a,b,h,n,1,ac)),
 kure:(r,n=16)=>on(`k${r},${n}`,()=>new T.SphereGeometry(r,n,Math.ceil(n*.7))),
 yarim:(r,n=20,te=Math.PI/2)=>on(`y${r},${n},${te}`,()=>new T.SphereGeometry(r,n,Math.ceil(n*.6),0,TAU,0,te)),
 kap:(r,h,n=12)=>on(`c${r},${h},${n}`,()=>new T.CapsuleGeometry(r,h,5,n)),
 koni:(r,h,n=16)=>on(`o${r},${h},${n}`,()=>new T.ConeGeometry(r,h,n)),
 tor:(r,t,n=24,a=TAU,m=8)=>on(`t${r},${t},${n},${a},${m}`,()=>new T.TorusGeometry(r,t,m,n,a)),
 duz:(w,h)=>on(`d${w},${h}`,()=>new T.PlaneGeometry(w,h)),
 dis:(r,n=32)=>on(`i${r},${n}`,()=>new T.CircleGeometry(r,n)),
 don:(p,n=20,a=0,b=TAU)=>new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),n,a,b),
 sekil:(f,kal=.05,o={})=>{const s=new T.Shape;f(s);return new T.ExtrudeGeometry(s,{depth:kal,bevelEnabled:false,curveSegments:10,...o})}};
export const yildizS=(R,r=R*.42,n=5)=>s=>{for(let i=0;i<n*2;i++){const a=Math.PI/2+i*Math.PI/n,q=i%2?r:R;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath()};
export class Yap{
 constructor(){this.p={};this.ust=null}
 // o: rx,ry,rz, s:[x,y,z] veya sayı, m: malzeme, k: ışık gücü
 ekle(geo,renk,x=0,y=0,z=0,o={}){const m=o.m||'mat',g=geo.clone();for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal')g.deleteAttribute(a);g.morphAttributes={};
  const s=o.s||1;_m.compose(V(x,y,z),_q.setFromEuler(_e.set(o.rx||0,o.ry||0,o.rz||0,o.sira||'YXZ')),Array.isArray(s)?V(...s):V(s,s,s));if(this.ust)_m.premultiply(this.ust);g.applyMatrix4(_m);
  const n=g.attributes.position.count,c=new Float32Array(n*3);_c.set(renk);const k=m==='isik'?(o.k||1.5):1;for(let i=0;i<n;i++){c[i*3]=_c.r*k;c[i*3+1]=_c.g*k;c[i*3+2]=_c.b*k}g.setAttribute('color',new T.BufferAttribute(c,3));
  if(!g.index){const ix=n>65535?new Uint32Array(n):new Uint16Array(n);for(let i=0;i<n;i++)ix[i]=i;g.setIndex(new T.BufferAttribute(ix,1))}
  if(_m.determinant()<0){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+2];a[i+2]=t}}
  (this.p[m]=this.p[m]||[]).push(g);return this}
 // alt parçaları bir konuma göre ekle
 yerel(x,y,z,ry,f){const e=this.ust,m=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry||0,0)),V(1,1,1));this.ust=e?e.clone().multiply(m):m;f(this);this.ust=e;return this}
 kutu(w,h,d,r,x,y,z,o={}){return this.ekle(G.kutu(w,h,d,o.r||0),r,x,y,z,o)}
 sil(a,b,h,r,x,y,z,o={}){return this.ekle(G.sil(a,b,h,o.n||20),r,x,y,z,o)}
 kure(a,r,x,y,z,o={}){return this.ekle(G.kure(a,o.n||16),r,x,y,z,o)}
 kap(a,h,r,x,y,z,o={}){return this.ekle(G.kap(a,h,o.n||12),r,x,y,z,o)}
 koni(a,h,r,x,y,z,o={}){return this.ekle(G.koni(a,h,o.n||16),r,x,y,z,o)}
 tor(a,t,r,x,y,z,o={}){return this.ekle(G.tor(a,t,o.n||24,o.a||TAU,o.t||8),r,x,y,z,o)}
 bitir(golge=true,g=new T.Group){for(const m in this.p){const L=this.p[m],b=L.length>1?mergeGeometries(L,false):L[0];if(L.length>1)L.forEach(x=>x.dispose());const e=new T.Mesh(b,MALZ[m]);e.castShadow=golge&&m!=='isik'&&m!=='cam'&&m!=='pencere';e.receiveShadow=golge&&m!=='isik'&&m!=='pencere';if(m==='cam'||m==='pencere')e.renderOrder=3;g.add(e)}this.p={};return g}}
export function tuval(w,h,f,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f&&f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=o.an||8;t.c=c;t.x=x;if(o.tek){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...o.tek)}return t}
export function duzlem(g,w,h,mat,x,y,z,ry=0,rx=0){const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');g.add(m);return m}
export const isikMat=(map,k=1.3,o={})=>new T.MeshBasicMaterial({map,color:new T.Color(k,k,k),...o});
// neon yazı: saydam zemin, parlama bloom ile gelir
export function neon(g,yazi,w,h,renk,x,y,z,ry=0,o={}){const t=tuval(1024,Math.round(1024*h/w),(c,W,H)=>{let s=H*.72;const f=o.f||DF;c.font=`${s}px ${f}`;const q=c.measureText(yazi).width;if(q>W*.9){s*=W*.9/q;c.font=`${s}px ${f}`}c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  if(o.dolu){c.fillStyle=o.dolu;c.fillRect(0,0,W,H)}
  c.shadowColor=renk;c.shadowBlur=H*.16;c.strokeStyle=renk;c.lineWidth=s*.09;c.strokeText(yazi,W/2,H*.54);c.shadowBlur=0;c.strokeStyle='#fff';c.lineWidth=s*.025;c.strokeText(yazi,W/2,H*.54);if(o.ic){c.fillStyle=o.ic;c.fillText(yazi,W/2,H*.54)}});
 return duzlem(g,w,h,isikMat(t,o.k||1.7,{transparent:!o.dolu,depthWrite:!!o.dolu,side:2}),x,y,z,ry)}
export function tabela(g,yazi,w,h,zem,ren,x,y,z,ry=0,k=1){const t=tuval(1024,Math.round(1024*h/w),(c,W,H)=>{c.fillStyle=zem;c.fillRect(0,0,W,H);c.strokeStyle=ren;c.lineWidth=H*.05;c.strokeRect(H*.07,H*.07,W-H*.14,H-H*.14);c.fillStyle=ren;c.textAlign='center';c.textBaseline='middle';let s=H*.56;c.font=`${s}px ${DF}`;const q=c.measureText(yazi).width;if(q>W*.86){s*=W*.86/q;c.font=`${s}px ${DF}`}c.fillText(yazi,W/2,H*.54)});return duzlem(g,w,h,isikMat(t,k),x,y,z,ry)}
export const aciYak=(a,b,t)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+d*t};
export const yum=x=>1-Math.pow(1-kis(x),3);
export function sil3(o){o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&!Object.values(MALZ).includes(m.material)&&!m.material.ortak){if(m.material.map&&!m.material.map.ortak)m.material.map.dispose();m.material.dispose()}});o.removeFromParent()}
