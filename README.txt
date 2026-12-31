# AI Studio OS — ilk iPhone PWA prototipi

Bu paket, AI Studio OS'un ilk arayüz prototipidir. iPhone Safari üzerinden açılabilecek PWA yapısına sahiptir.

## Şu anda çalışanlar
- Mobil uyumlu yönetim paneli
- Konu / bölüm / hedef süre girişi
- Senaryo → AI jüri → tek kazanan → prodüksiyon iş akışının gösterimi
- Demo jüri kararı
- Servis kotası alanları (şimdilik bağlantı bekliyor)

## Henüz bağlı olmayanlar
Bu prototip henüz gerçek AI servislerine bağlanmaz; gerçek senaryo üretmez, gerçek video render etmez ve gerçek kota bilgisi çekmez. Bunlar için API anahtarları, servislerin izin verdiği bağlantılar ve çalışan bir backend/hosting gerekir. Ücretsiz planların limitleri ve ticari kullanım koşulları servis bazında doğrulanmalıdır.

## Çalıştırma
Node.js 20+ kurulu bir bilgisayarda:
```bash
npm install
npm run dev
```
Terminalde verilen yerel adresi açın.

Üretim derlemesi:
```bash
npm run build
```
Çıktı `dist/` klasörüne gelir.

## iPhone'a kurma
PWA'nın iPhone'da kurulabilmesi için HTTPS üzerinden yayınlanması gerekir. Siteyi HTTPS destekli bir hostinge deploy edin, iPhone Safari'de açın, Paylaş → Ana Ekrana Ekle seçin.

## Sonraki geliştirme aşaması
1. Backend (ör. FastAPI) ve güvenli API anahtarı saklama
2. Metin üretimi için ilk ücretsiz/uygun AI sağlayıcısı bağlantısı
3. Üç senaryoyu ayrı ayrı üretme ve yapılandırılmış jüri değerlendirmesi
4. Tek kazananı seçme ve kullanıcı onayı
5. Görsel/video/ses servis adaptörleri, kota takibi ve iş kuyruğu
6. Render, dublaj, altyazı, kalite kontrol ve yayın paketi

API anahtarlarını asla tarayıcı tarafındaki JavaScript'e koymayın.
