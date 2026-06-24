# Cozy/Cute UI Araştırma Notları

Tarih: 2026-06-24

## Yön

- "Meal planner" ekranları genelde çok dashboard gibi oluyor; bu uygulamada ana deneyim daha çok küçük bir pazar ritüeli gibi hissetmeli.
- "Cozy paper planner" fikri iyi: sıcak arka plan, hafif kağıt hissi, net ama yumuşak bölümleme.
- "Bento UI" yaklaşımı bu ürüne doğal uyuyor: gün kartlarını büyük boş beyaz kartlar yerine ana/karbonhidrat/yan bölmeleri gibi göstermek.
- Cute hissi için şimdilik karakter/mascot eklemek yerine lunchbox/bento görsel dili daha güvenli temel. Faz 2'de animasyon ve görsel asset eklemek için yer bırakıyor.

## Uygulanan Kararlar

- İlk ekran tek çekiliş sahnesi oldu.
- Haftalık sonuç ekranında tab bar kaldırıldı; hamburger menüye taşındı.
- Gün kartlarındaki tag kalabalığı kaldırıldı.
- Gün kartı bento bölmelerine ayrıldı: Ana, Karbonhidrat, Yan.
- Meyve/kuruyemiş varsayılan menüden çıkarıldı.
- CSS tabanlı lunchbox görseli kaldırıldı; verilen PNG sticker assetleri ve LottieFiles animasyonları kullanılacak.
- Giriş ekranı slot/jackpot makinesi metaforuna taşındı: ana yemek, karbonhidrat ve yan ürün üç ayrı reel gibi davranır.
- Büyük oval hafta özeti kaldırıldı; hafta ekranında sadece küçük durum metni kalır.
- Hayvan/food stickerları watermark gibi değil, gün kartlarında görünür küçük mascot olarak kullanılacak.
- Tek font ailesi olarak Nunito seçildi: rounded ama okunabilir, mobil UI için daha az dağınık.
- Font ağırlıkları azaltıldı; ana metin 500-700 bandında, sadece başlıklar 800.
- Palet sıcak krem + soft red + mint + butter + sky tonlarına çekildi.
- Çekiliş ekranında Lottie, hafta ekranında küçük mascot/sticker kullanımı hedeflendi.

## Kaynaklar

- Dribbble meal planner ve food planner aramaları: mobil meal-planning ekranlarında sıcak renk, görsel gıda kartları ve basit hiyerarşi yaygın.
- Pinterest meal planner ve bento planner aramaları: cute lunchbox/bento illüstrasyon dili bu konseptle uyumlu.
- Mockplus bento box design yazısı: bento yaklaşımı içeriği net bölümlere ayırmak için iyi bir temel.
- Reddit cozy paper planner örneği: meal planning'in verimlilik aracı gibi değil, kişisel planlayıcı gibi hissetmesi fikri.
- Google Fonts Nunito: rounded terminal yapısı nedeniyle cute/cozy ama okunur bir UI fontu.
- Envato cute/cozy typography trend notları: rounded letterform ve sıcak tipografi bu görsel yönle uyumlu.
- Figma color resources ve cozy/pastel palette araştırmaları: çok renk yerine sınırlı, uyumlu pastel sistem kullanmak daha iyi.
