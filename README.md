# CasinoVril

Tarayıcıda çalışan, arkadaşlarla oynanan 3 boyutlu gazino oyunu. Yalnızca oyun içi çip kullanır, gerçek para yoktur.

Oyna: https://granze-192.github.io/cadisme-oyun/

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Yayındaki oyun. `kaynak/` klasöründen üretilir, elle düzenlenmez. |
| `supabase.sql` | Hesap sistemi. Supabase projesinde bir kez çalıştırılır. |
| `kaynak/` | Okunabilir kaynak kod. |

`kaynak/` içinde en çok lazım olacaklar:

- `oyunlar.js`: oyun kuralları, ödeme tabloları, slot ayarları
- `esyalar.js`: mağaza ürünleri, fiyatlar, rozetler, günlük görevler
- `salonlar.js`: katlar, masalar, ışıklar
- `mac.js`: maç verisi, oranlar, kupon sonuçlandırma
- `hesap.js`: Supabase adresi, anahtarı ve kayıt

## Değiştirip yeniden derlemek

Node.js gerekir.

    cd kaynak
    npm install
    npm run derle     # index.html dosyasını üretir
    npm run oran      # oyunların ödeme oranlarını simülasyonla ölçer

## Bilinmesi gerekenler

- Odayı kuran kişinin tarayıcısı ortak masaları yürütür. O çıkarsa diğerleri kendi başına devam eder, açık bahisleri iade edilir.
- Para ve ilerleme oyuncunun tarayıcısında hesaplanıp Supabase'e yazılır. Arkadaş oyunu için yeterlidir, hileye karşı korumalı değildir.
- Maçlar ESPN'in anahtarsız skor servisinden gelir. Resmî olarak belgelenmemiştir, bir gün değişirse `mac.js` güncellenmelidir.
