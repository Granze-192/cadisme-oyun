// index.html'i kaynak dosyalarından üretir: npm i && npm run derle
import {build} from 'esbuild';import {readFileSync,writeFileSync} from 'fs';import {dirname,join} from 'path';import {fileURLToPath} from 'url';
const d=dirname(fileURLToPath(import.meta.url)),r=await build({entryPoints:[join(d,'ana.js')],bundle:true,minify:true,write:false,format:'iife',target:'es2021',charset:'utf8',legalComments:'none',nodePaths:(process.env.NODE_PATH||'').split(':').filter(Boolean)});
const kod=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'),css=readFileSync(join(d,'stil.css'),'utf8');
const lis='/* three.js (MIT) https://threejs.org · PeerJS (MIT) https://peerjs.com */';
writeFileSync(join(d,'..','index.html'),readFileSync(join(d,'sablon.html'),'utf8').replace('/*STIL*/',()=>css).replace('/*KOD*/',()=>lis+kod));console.log('index.html',(kod.length/1024|0)+' KB');
