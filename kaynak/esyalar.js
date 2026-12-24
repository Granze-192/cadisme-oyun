// Mağaza, oda eşyaları, rozetler ve günlük görevler. Fiyatı 0 olanlar herkese açıktır.
export const TEN=['#ffe0c4','#f6c9a0','#e8ae7e','#cf8f5f','#a86a42','#7d4a2c','#5a3320','#8fd1a5','#8ab6e8'];
export const SAC_RENK=['#1d1512','#3f2718','#6d4526','#a86f35','#d9a84e','#f0dfa8','#c4472a','#8d8f98','#f2f2f4','#d9518f','#7a4bd1','#2f7fd6','#2bb58a'];
export const GOZ_RENK=['#4a2c17','#8a5a2b','#2e7d5b','#3b7fd1','#6d7480','#7a3fb5','#c8283c','#d9a441'];
export const KUM_RENK=['#c8283c','#8c1c3a','#ff6a2b','#d9a441','#2f8f5b','#2bb5a6','#2f6fd6','#1d2a5b','#7a4bd1','#e84a8f','#f3ede0','#8f8a94','#3a3340','#17141d','#7a4526'];
const X=(id,ad,f=0,ek)=>({id,ad,f,...ek});
export const AV={
 sac:{ad:'Saç',L:[X('kel','Kel'),X('kisa','Kısa'),X('yan','Yana taralı'),X('kut','Küt'),X('uzun','Uzun'),X('kuyruk','At kuyruğu'),X('topuz','Topuz'),X('kivir','Kıvırcık'),X('orgu','Çift örgü',400),X('pomp','Pompadour',600),X('mullet','Teksas mullet',700),X('afro','Afro',800),X('diken','Dikenli',900),X('mohawk','Mohawk',1500)]},
 goz:{ad:'Göz',L:[X('yuvarlak','Yuvarlak'),X('badem','Badem'),X('uykulu','Uykulu'),X('kirpik','Kirpikli'),X('keskin','Keskin'),X('buyuk','Kocaman'),X('cizgi','Gülen'),X('capraz','Şaşı',500),X('para','Dolar göz',2500),X('yildiz','Yıldız göz',2500)]},
 kas:{ad:'Kaş',L:[X('ince','İnce'),X('kalin','Kalın'),X('kizgin','Çatık'),X('saskin','Kalkık'),X('tek','Tek kaş'),X('yok','Yok')]},
 agiz:{ad:'Ağız',L:[X('gulus','Gülümseme'),X('siritis','Sırıtış'),X('duz','Poker suratı'),X('acik','Şaşkın'),X('dudak','Dudak'),X('uzgun','Üzgün'),X('carpik','Çarpık gülüş'),X('dil','Dil çıkaran',300),X('altin','Altın diş',3000)]},
 burun:{ad:'Burun',L:[X('kucuk','Küçük'),X('yuvarlak','Yuvarlak'),X('uzun','Uzun'),X('kemer','Kemerli')]},
 sakal:{ad:'Sakal',L:[X('yok','Yok'),X('kirli','Kirli sakal'),X('biyik','Bıyık'),X('keci','Keçi sakalı'),X('dolu','Dolu sakal'),X('kovboy','Şerif bıyığı',500),X('buyuk','Büyücü sakalı',1800)]},
 iz:{ad:'Yüz detayı',L:[X('yok','Yok'),X('cil','Çil'),X('allik','Allık'),X('ben','Ben'),X('yara','Yara izi',300),X('dovme','Yıldız dövme',900),X('goz','Far',400)]},
 ust:{ad:'Üst',L:[X('tisort','Tişört'),X('gomlek','Gömlek'),X('atlet','Atlet'),X('kapson','Kapüşonlu',300),X('forma','Futbol forması',450),X('hawaii','Hawaii gömleği',600),X('kovboy','Kovboy yeleği',900),X('deri','Deri ceket',1400),X('takim','Takım elbise',2200),X('elbise','Pullu elbise',2200),X('smokin','Smokin',4500),X('kurk','Kürk manto',9000),X('altin','Altın ceket',25000)]},
 alt:{ad:'Alt',L:[X('kot','Kot'),X('kumas','Kumaş pantolon'),X('sort','Şort'),X('etek','Etek',250),X('chaps','Kovboy tozluğu',800)]},
 ayak:{ad:'Ayakkabı',L:[X('spor','Spor ayakkabı'),X('klasik','Klasik',300),X('cizme','Kovboy çizmesi',900),X('altin','Altın spor',6000)]},
 sapka:{ad:'Şapka',L:[X('yok','Yok'),X('bere','Bere'),X('kep','Kep'),X('huni','Huni',200),X('noel','Noel şapkası'),X('kulaklik','Kulaklık',500),X('fotr','Fötr',700),X('kovboy','Kovboy şapkası',900),X('silindir','Silindir',1500),X('korsan','Korsan',1800),X('boynuz','Longhorn boynuzu',3500),X('tac','Taç',15000),X('hale','Hale',30000)]},
 gozluk:{ad:'Gözlük',L:[X('yok','Yok'),X('yuvarlak','Yuvarlak'),X('gunes','Güneş gözlüğü',400),X('kalp','Kalp gözlük',700),X('monokl','Monokl',1200),X('piksel','Piksel gözlük',2000),X('bant','Göz bandı',500)]},
 aks:{ad:'Aksesuar',L:[X('yok','Yok'),X('puro','Puro',750),X('pipo','Pipo',900),X('kurdan','Kürdan',100),X('sakiz','Balon sakız',250)]},
 boyun:{ad:'Boyun',L:[X('yok','Yok'),X('papyon','Papyon',200),X('bandana','Bandana',300),X('zincir','Altın zincir',2500),X('yildiz','Şerif rozeti',3200),X('elmas','Elmas kolye',20000)]},
 sirt:{ad:'Sırt',L:[X('yok','Yok'),X('canta','Sırt çantası',350),X('gitar','Gitar',1800),X('pelerin','Pelerin',2800),X('kanat','Melek kanadı',18000),X('jet','Jetpack',35000)]}};
export const AV_RENK={ten:['Ten',TEN],sacR:['Saç rengi',SAC_RENK],gozR:['Göz rengi',GOZ_RENK],ustR:['Üst rengi',KUM_RENK],altR:['Alt rengi',KUM_RENK],ayakR:['Ayakkabı rengi',KUM_RENK],sapR:['Şapka rengi',KUM_RENK]};
export const AV_ILK={ten:1,sac:'kisa',sacR:1,goz:'yuvarlak',gozR:0,kas:'kalin',agiz:'gulus',burun:'kucuk',sakal:'yok',iz:'yok',ust:'gomlek',ustR:5,alt:'kot',altR:7,ayak:'spor',ayakR:10,sapka:'yok',sapR:0,gozluk:'yok',aks:'yok',boyun:'yok',sirt:'yok',boy:1,kilo:1};
export const avBul=(g,id)=>AV[g].L.find(x=>x.id===id)||AV[g].L[0];
export function avRastgele(){const a={...AV_ILK};for(const g in AV){const L=AV[g].L.filter(x=>!x.f);a[g]=L[Math.floor(Math.random()*L.length)].id}for(const r in AV_RENK)a[r]=Math.floor(Math.random()*(r==='ten'?7:AV_RENK[r][1].length));a.sapka=Math.random()<.7?'yok':a.sapka;a.sakal=Math.random()<.6?'yok':a.sakal;a.iz=Math.random()<.6?'yok':a.iz;return a}
export const avTemiz=a=>{const o={...AV_ILK};if(a&&typeof a==='object'){for(const g in AV)if(AV[g].L.some(x=>x.id===a[g]))o[g]=a[g];for(const r in AV_RENK){const n=a[r]|0;if(n>=0&&n<AV_RENK[r][1].length)o[r]=n}for(const k of['boy','kilo'])if(+a[k])o[k]=Math.max(.85,Math.min(1.2,+a[k]))}return o};

// ---- oda ---- boyut: [genişlik, derinlik]; d: duvara asılır
export const MOB={
 yatak:X('yatak','Tek kişilik yatak',0,{b:[1.4,2.4]}),yatak2:X('yatak2','Kral yatağı',4500,{b:[2.8,2.7]}),koltuk:X('koltuk','Koltuk',300,{b:[1.2,1.1]}),kanepe:X('kanepe','Deri kanepe',1200,{b:[2.8,1.1]}),
 sehpa:X('sehpa','Sehpa',0,{b:[1.2,.8]}),masa:X('masa','Çalışma masası',500,{b:[1.8,.9]}),sandalye:X('sandalye','Sandalye',0,{b:[.7,.7]}),dolap:X('dolap','Gardırop',400,{b:[1.8,.8]}),kitaplik:X('kitaplik','Kitaplık',600,{b:[1.6,.5]}),
 lamba:X('lamba','Lambader',0,{b:[.6,.6]}),bitki:X('bitki','Saksı bitkisi',80,{b:[.7,.7]}),kaktus:X('kaktus','Dev kaktüs',250,{b:[.9,.7]}),hali:X('hali','Yuvarlak halı',200,{b:[3,3],yer:1}),inek:X('inek','İnek postu',900,{b:[3,2.4],yer:1}),
 tv:X('tv','Dev ekran TV',2500,{b:[2.6,.6]}),bar:X('bar','Mini bar',3200,{b:[2.4,1]}),plak:X('plak','Müzik kutusu',4200,{b:[1.2,.9]}),bilardo:X('bilardo','Bilardo masası',6500,{b:[3.2,1.9]}),akvaryum:X('akvaryum','Akvaryum',5200,{b:[2,.7]}),
 slot:X('slot','Eski slot makinesi',3800,{b:[1,.9]}),piyano:X('piyano','Kuyruklu piyano',14000,{b:[2.2,2.4]}),jakuzi:X('jakuzi','Jakuzi',18000,{b:[2.6,2.6]}),heykel:X('heykel','Altın boğa heykeli',40000,{b:[1.6,1]}),kupa:X('kupa','Kupa vitrini',2800,{b:[1.4,.6]}),somine:X('somine','Şömine',7500,{b:[2.4,.8]}),noel:X('noel','Yılbaşı ağacı',500,{b:[1.4,1.4]}),
 tablo:X('tablo','Çöl tablosu',350,{b:[1.6,.15],d:1}),tablo2:X('tablo2','Soyut tablo',700,{b:[1.4,.15],d:1}),neon:X('neon','Neon yıldız',1600,{b:[1.4,.15],d:1}),neon2:X('neon2','Neon VRIL yazısı',2600,{b:[2.2,.15],d:1}),geyik:X('geyik','Longhorn kafatası',1100,{b:[1.8,.3],d:1})};
export const DUVAR={krem:['Krem',0,'#e9dcc3'],yesil:['Zeytin',150,'#5d6b4a'],bordo:['Bordo damask',500,'#5f1524'],lacivert:['Gece mavisi',500,'#1d2a4a'],turkuaz:['Turkuaz',400,'#2b8f88'],ahsap:['Ahşap lambri',1200,'#7a4a2a'],pembe:['Flamingo',400,'#e79bb0'],siyah:['Siyah altın',5000,'#17141d']};
export const YER={mese:['Meşe parke',0,'#a8723f'],ceviz:['Ceviz parke',400,'#5a3622'],hali:['Kırmızı halı',300,'#8c1c2e'],mermer:['Beyaz mermer',2500,'#e8e4dc'],dama:['Dama taşı',900,'#d8cfc0'],siyahm:['Siyah mermer',6000,'#1b1a20']};
export const MANZARA={sehir:['Şehir (canlı hava)',0],col:['Çölde gün batımı',800],okyanus:['Okyanus',1500],dag:['Karlı dağlar',1500],uzay:['Uzay',8000],neon:['Neon şehir',5000]};
export const ODA_ILK={duvar:'krem',yer:'mese',manzara:'sehir',isik:1,m:[['yatak',-4.2,-2.6,0],['sehpa',.6,-.4,0],['lamba',-5.4,-4,0],['sandalye',2.4,.6,3]]};
export const odaTemiz=o=>{const r={duvar:'krem',yer:'mese',manzara:'sehir',isik:1,m:[]};if(!o||typeof o!=='object')return{...ODA_ILK,m:ODA_ILK.m.map(x=>x.slice())};if(DUVAR[o.duvar])r.duvar=o.duvar;if(YER[o.yer])r.yer=o.yer;if(MANZARA[o.manzara])r.manzara=o.manzara;r.isik=Math.max(.3,Math.min(1.4,+o.isik||1));if(Array.isArray(o.m))r.m=o.m.filter(x=>Array.isArray(x)&&Object.hasOwn(MOB,x[0])).slice(0,40).map(x=>[x[0],Math.max(-6,Math.min(6,+x[1]||0)),Math.max(-5,Math.min(5,+x[2]||0)),(x[3]|0)&3]);return r};

// ---- büfe (bilet ile) ----
export const BUFE={
 sig:['Sigorta poliçesi',2,'Sonraki kaybın tamamı geri gelir. En çok 2.000 çip.'],
 alt:['Altın çip',3,'Sonraki kazancının kârı ikiye katlanır. En çok 10.000 çip ek.'],
 tav:['Tavşan ayağı',3,'Sonraki 15 slot dönüşünde kazançlar %20 artar.'],
 kur:['Kristal küre',1,'Sıradaki rulet rengini fısıldar. %75 tutar.'],
 kah:['Sert kahve',1,'Süren kota görevine 45 saniye ekler.']};

// ---- istatistik anahtarı -> oyun adı ----
export const OYUN_AD={rul:'Rulet',bj:'Blackjack',bak:'Bakara',sb:'Sic Bo',pok:"Hold'em",dev:'Dev Çark',kov:'Kovboy Çarkı',roc:'Roket',at:'At yarışı',slot:'Slot',mayin:'Mayın',plinko:'Plinko',zar:'Zar',hilo:'Yüksek Düşük',kule:'Vril Kulesi',keno:'Keno',para:'Yazı tura',kasa:'Üç Kasa',kupon:'Kupon'};
// rozet: [ad, simge, seviye(1 bronz 2 gümüş 3 altın 4 elmas), açıklama, koşul(ist), ödül]
const o=(i,g)=>i.oy&&i.oy[g]||{n:0,k:0,b:0}, oran=(i,g)=>{const x=o(i,g);return x.n?x.k/x.n:0}, oranliR=(g,n,y)=>i=>o(i,g).n>=n&&oran(i,g)>=y;
export const ROZET={
 ilk:['Hoş Geldin','🎲',1,'İlk bahsini oyna',i=>i.bahis>0,200],
 bj1:['21 Çırağı','🃏',1,"Blackjack'te en az 20 elde %40 kazan",oranliR('bj',20,.4),500],
 bj2:['21 Ustası','🂡',3,"Blackjack'te en az 60 elde %45 kazan",oranliR('bj',60,.45),3000],
 bj3:['Kart Sayan','🧠',4,"Blackjack'te en az 150 elde %47 kazan",oranliR('bj',150,.47),12000],
 rul1:['Tam İsabet','🎯',2,'Rulette tek sayı tuttur',i=>i.sayi>0,800],
 rul2:['Çarkın Efendisi','🎡',3,'Rulette 50 tur kazan',i=>o(i,'rul').k>=50,3000],
 bak1:['Punto Banco','🎴',2,'Bakarada 25 el kazan',i=>o(i,'bak').k>=25,1500],
 pok1:['River Rat','♠️',2,"Hold'em'de 20 el kazan",i=>o(i,'pok').k>=20,1500],
 pok2:['Full Hesap','👑',3,"Hold'em'de full veya üstü yap",i=>i.pokIyi>=6,2500],
 slot1:['Kol Çeken','🎰',1,'Slotlarda 100 dönüş yap',i=>o(i,'slot').n>=100,800],
 slot2:['Bedavacı','🎁',2,'Bir slotta bedava dönüş yakala',i=>i.fs>0,700],
 slot3:['Büyük Vurgun','⚡',4,'Slotta bahsinin 200 katını kazan',i=>i.slotX>=200,10000],
 may1:['Mayın Uzmanı','💣',2,'Mayında 5 kat ve üstünde çek',i=>i.mayinX>=5,1200],
 may2:['Çelik Sinir','🧨',4,'Mayında 25 kat ve üstünde çek',i=>i.mayinX>=25,8000],
 pli1:['Yerçekimi','🟡',2,'Plinkoda 25 kat ve üstü yakala',i=>i.plinkoX>=25,2000],
 kule1:['Zirve','🗼',3,'Vril Kulesinin tepesine çık',i=>i.kuleTepe>0,3000],
 roc1:['Astronot','🚀',2,'Rokette 5 katta atla',i=>i.rocX>=5,1500],
 roc2:['Ay Yolcusu','🌙',4,'Rokette 25 katta atla',i=>i.rocX>=25,9000],
 at1:['Jokey','🐎',2,'At yarışında 10 kez bil',i=>o(i,'at').k>=10,1500],
 kup1:['Kuponcu','🎫',1,'İlk kuponunu yap',i=>i.kupSay>0,300],
 kup2:['Tek Maç Yatmadı','⚽',3,'En az 4 maçlık kupon tuttur',i=>i.kupMac>=4,5000],
 kup3:['Kâhin','🔮',4,'20 oran ve üstü kupon tuttur',i=>i.kupOran>=20,15000],
 seri:['Alev Aldı','🔥',3,'Art arda 7 bahis kazan',i=>i.seriB>=7,3000],
 dip:['Dipten Dönen','🪙',2,'100 çipin altına düştükten sonra 10.000 çipe ulaş',i=>i.donus>0,4000],
 z1:['Cebi Dolu','💵',1,'10.000 çipe ulaş',i=>i.enPara>=1e4,500],
 z2:['Yüksek Bahisçi','💰',2,'100.000 çipe ulaş',i=>i.enPara>=1e5,5000],
 z3:['Milyoner','💎',4,'1.000.000 çipe ulaş',i=>i.enPara>=1e6,50000],
 kota1:['Takım Oyuncusu','🤝',2,'3 kota görevi tamamla',i=>i.kota>=3,1500],
 kota2:['Kule Fatihi','🏆',4,'5. seviye kotayı geç',i=>i.kotaSev>=5,12000],
 gez:['Gezgin','🧭',1,'Bütün katları gez',i=>(i.kat||[]).length>=7,500],
 moda:['Moda İkonu','🕶️',2,'10 kıyafet veya aksesuar satın al',i=>i.alis>=10,2000],
 mimar:['İç Mimar','🛋️',2,'Odana 12 eşya yerleştir',i=>i.esyaOda>=12,2000],
 dans:['Pistin Yıldızı','🕺',1,'50 emote yap',i=>i.emote>=50,500],
 zip:['Kanguru','🦘',1,'500 kez zıpla',i=>i.zip>=500,500],
 gece:['Gececi','🌃',1,'Şehirde 3 farklı havaya tanık ol',i=>(i.hava||[]).length>=3,500]};
export const ROZ_RENK=['','#b87345','#b9c2cf','#f0b93a','#7fe3ff'];
// günlük görevler: [anahtar, metin, hedef, ödül, bilet]
export const GOREV=[['slotK','Slotta 10 kez kazan',10,600,1],['rulK','Rulette 5 tur kazan',5,600,1],['bjK','Blackjackte 5 el kazan',5,700,1],['bakK','Bakarada 4 el kazan',4,600,1],['sbK','Sic Bo masasında 4 kez kazan',4,600,1],['pokK',"Hold'em'de 3 el kazan",3,700,1],['cark','Çark salonunda 5 tur oyna',5,500,1],['rocK','Rokette 3 kez zamanında atla',3,700,1],['mayinK','Mayında 3 kez çek',3,600,1],['plinkoN','Plinkoda 15 top bırak',15,500,1],['kuleK','Vril Kulesinden 3 kez sağ in',3,600,1],['kup','Bir futbol kuponu yap',1,500,1],['atK','At yarışında 2 kez bil',2,700,1],['kota','Bir kota görevini tamamla',1,1000,2],['tur','8 farklı oyun dene',8,1000,2],['kar','Tek seferde 1.000 çip kâr et',1,800,1]];
export const seviye=xp=>1+Math.floor(Math.sqrt(Math.max(0,xp)/400));
export const seviyeXp=l=>400*(l-1)*(l-1);
