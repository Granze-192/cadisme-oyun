// Görüntüleyici: ışık havuzu, gölge, parlama ve kat geçişi.
import {T,V,lerp,kis,MALZ} from './yap.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {gokKur} from './gok.js';
import {KAT_YUK} from './salonlar.js';
const NL=7;
export class Sahne{
 constructor(cv,kalite=1){this.R=new T.WebGLRenderer({canvas:cv,antialias:kalite<1,powerPreference:'high-performance'});const R=this.R;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.info.autoReset=false;
  this.s=new T.Scene;this.kam=new T.PerspectiveCamera(60,1,.08,3200);const pm=new T.PMREMGenerator(R);this.s.environment=pm.fromScene(new RoomEnvironment,.04).texture;pm.dispose();
  this.hem=new T.HemisphereLight('#fff','#443',1);this.s.add(this.hem);this.gun=new T.DirectionalLight('#fff',1);this.gun.castShadow=true;this.gun.shadow.mapSize.set(2048,2048);Object.assign(this.gun.shadow.camera,{left:-30,right:30,top:26,bottom:-26,near:1,far:120});this.gun.shadow.bias=-.0004;this.gun.shadow.normalBias=.05;this.s.add(this.gun,this.gun.target);
  this.nok=Array.from({length:NL},()=>{const l=new T.PointLight('#fff',0,14,1.7);this.s.add(l);return l});this.gok=gokKur(this.s);this.gT=0;this.ayar(kalite)}
 ayar(k){this.k=k;this.boyutla&&this.boyut(this.w,this.h)}
 boyut(w,h){this.w=w;this.h=h;this.boyutla=1;const R=this.R,k=this.k,po=[.8,1,1.5][k]*1;R.setPixelRatio(Math.min(devicePixelRatio,po));R.setSize(w,h,false);this.kam.aspect=w/h;this.kam.fov=w<h?74:60;this.kam.updateProjectionMatrix();if(this.co){this.co.renderTarget1.dispose();this.co.renderTarget2.dispose();this.blm.dispose()}this.co=null;
  if(k>0){const pr=R.getPixelRatio(),rt=new T.WebGLRenderTarget(w*pr,h*pr,{type:T.HalfFloatType,samples:k>1?4:2});this.co=new EffectComposer(R,rt);this.co.setPixelRatio(pr);this.co.setSize(w,h);this.co.addPass(new RenderPass(this.s,this.kam));this.blm=new UnrealBloomPass(new T.Vector2(w/2,h/2),.4,.5,1.12);this.co.addPass(this.blm);this.co.addPass(new OutputPass)}}
 katlar(L){this.L=L;for(const k of L){k.g.visible=false;this.s.add(k.g)}}
 kat(K){if(this.K&&this.K!==K)this.K.g.visible=false;for(const k of this.L)k.g.visible=k===K;if(!this.L.includes(K)){this.s.add(K.g);K.g.visible=true}this.K=K;this.nok.forEach((l,i)=>{const n=K.isik[i];if(n){l.position.set(n.x,n.y,n.z);l.color.set(n.c);l.distance=n.uz;l.k0=n.k}else l.k0=0});this.gok.kat(K.yuk??KAT_YUK[K.no],K.acik?0:K.w/2,K.acik?0:K.d/2);this.gok.goster(!K.kapaliGok);this.R.shadowMap.needsUpdate=true}
 ciz(t,dt){const G=this.gok.guncelle(t,this.kam),K=this.K,d=this.gun,g=G.U.gunY.value,gc=G.guc;
  if(K){const ic=K.acik?0:1;d.position.copy(g).multiplyScalar(60);if(g.y<.08)d.position.y=5;d.color.copy(G.U.gunR.value);const gk=kis(g.y*4+.25)*kis((G.guc-.14)*1.6)*(K.gunes??1);d.intensity=gk*(ic?3.6:3.4);if(!ic&&gk<.05){d.position.copy(G.U.ayY.value).multiplyScalar(60);d.intensity=.35;d.color.set('#8fa8ff')}
   const o=K.ort,dis=K.acik?1:.42;this.hem.color.copy(G.U.ufuk.value).lerp(_b.set('#ffe6c8'),ic?.7:.15);this.hem.groundColor.set(K.zem);this.hem.intensity=o*(ic?1.25:.35)+gc*dis*(K.gunes??1)*1.15+G.U.simsek.value*1.5;this.s.environmentIntensity=o*.42+gc*dis*.35;for(const l of this.nok)l.intensity=(l.k0||0)*(K.acik?lerp(1,.25,gc):lerp(1,.82,gc))*(K.kis??1);
   if(t-this.gT>4){this.gT=t;this.R.shadowMap.needsUpdate=true}}
  this.R.info.reset();if(this.co)this.co.render(dt);else this.R.render(this.s,this.kam)}}
const _b=new T.Color;
