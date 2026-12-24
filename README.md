# Seyahat ve Şehir Rehberi

BGP 201 Mobil Programlama dönem projesi (Seyahat ve Şehir Rehberi kategorisi, 2 kişilik grup).

## Görev dağılımı

### 250408061 Muhammed Yusuf Deliceoğlu

- Uygulamanın görsel tasarımını (renkler, menüler ve ekran yerleşimleri) hazırlamak.
- Kullanıcıların uygulamayı kolay ve rahat bir şekilde kullanabilmesini (UX) sağlamak.
- Tasarımları kodlayarak ekranlar arası geçişleri oluşturmak.

### 250408080 Aziz Can Bağci

- Kullanıcıların gezi notları alıp günlük tutabileceği sistemi kurmak.
- Fotoğraf ekleme, galeri oluşturma ve medya yönetimini sağlamak.
- Rehberde yer alacak şehir ve mekan içeriklerini sisteme entegre etmek.

## Uygulamanın amacı

Gezi planlamayı kolaylaştırmak, gidilen şehri tanıtmak ve gezi anılarını tek yerde saklamak.
Kullanıcı şehir seçer, gezmek ve yemek istediği yerleri işaretler, gün sayısını girer; uygulama saat saat gezi planı çıkarır.

## Özellikler

- 10 şehir ve 114 öneri: gezilecek yerler, müzeler, yemek yerleri
- Şehir ve yer arama, kategori filtreleri
- Otomatik gezi planı: yakın yerler aynı güne toplanır, öğünler uygun saatlere konur, süreye sığmayanlar bildirilir
- Planda her durak için saat, yapılacak iş, fotoğraf ve o günün hava tahmini
- Durakları "gezildi" olarak işaretleme, plan tarihini değiştirme, planı silme
- Gezi günlüğü: not ekleme, düzenleme, silme, arama ve aylara göre gruplama
- Fotoğraf çekme veya galeriden seçme, albüm oluşturma, açıklama ve şehir ekleme
- Yerlere 1-5 yıldız puan ve yorum verme
- E-posta ile kayıt, giriş, şifre yenileme ve çıkış
- Ek özellikler: karanlık tema, yeri haritada açma

## Ekran görüntüleri

| Giriş | Keşfet | Şehir | Gezi planı |
| --- | --- | --- | --- |
| ![Giriş](docs/01-giris.jpg) | ![Keşfet](docs/02-kesfet.jpg) | ![Şehir](docs/03-sehir.jpg) | ![Gezi planı](docs/04-plan.jpg) |

| Yer ve yorum | Not formu | Günlük | Profil (koyu) |
| --- | --- | --- | --- |
| ![Yer](docs/05-yer-yorum.jpg) | ![Not formu](docs/06-not-formu.jpg) | ![Günlük](docs/07-gunluk.jpg) | ![Profil](docs/08-profil-koyu.jpg) |

## Kullanılan kütüphaneler ve API'ler

- Expo SDK 58, React Native, TypeScript
- React Navigation (native stack + bottom tabs)
- Firebase Authentication ve Cloud Firestore (JS SDK)
- AsyncStorage, expo-image, expo-image-picker, expo-file-system, datetimepicker
- [Open-Meteo](https://open-meteo.com) hava durumu API'si (anahtar gerekmez)
- Yer fotoğrafları: [Wikimedia Commons](https://commons.wikimedia.org) (fotoğrafçı ve lisans yer sayfasında yazar)

## Kurulum ve çalıştırma

Gerekenler: Node.js LTS ve telefonda SDK 58 destekleyen Expo Go.

```bash
npm install
npx expo start
```

Terminaldeki QR kodu Android'de Expo Go, iPhone'da Kamera uygulamasıyla okutulur. Telefon ve bilgisayar aynı ağda olmalıdır; bağlanmazsa `npx expo start --tunnel` denenir.

### Firebase ayarı

Projenin Firebase bağlantısı e-posta ve şifreyle giriş için Firebase Authentication, veriler için Cloud Firestore kullanır. `.env` dosyası GitHub'a gönderilmez. Bu dosya yoksa uygulama demo modunda açılır ve veriler yalnızca telefonda saklanır.

**Ekip projesine bağlanmak için** Firebase erişimi olan bir ekip üyesinden web uygulamasının yapılandırmasını alın. `.env.example` dosyasını `.env` adıyla kopyalayıp altı alanı doldurun. Ardından `npx expo start --clear` çalıştırın. Mevcut bağlantı için yeni veritabanı oluşturmanız veya kuralları tekrar yayımlamanız gerekmez.

**Kendi Firebase projenizi kullanmak için**

1. [Firebase konsolunda](https://console.firebase.google.com) proje oluşturun.
2. Project settings bölümünden bir **Web** uygulaması ekleyin.
3. Cloud Firestore'da varsayılan `(default)` veritabanını oluşturun.
4. `npx firebase-tools login` ile giriş yapın. Aşağıdaki komutta `PROJE_KIMLIGI` yerine kendi proje kimliğinizi yazın. Komut e-posta ve şifreyle girişi açar ve hedef veritabanının erişim kurallarını `firestore.rules` ile değiştirir.

   ```bash
   npx firebase-tools deploy --only "auth,firestore:rules" --project PROJE_KIMLIGI
   ```

5. `.env.example` dosyasını `.env` adıyla kopyalayıp değerleri doldurun.
6. `npx expo start --clear` ile yeniden başlatın.

### Firestore yapısı

| Yol | İçerik | Erişim |
| --- | --- | --- |
| `users/{uid}/trips` | Gezi planları | Yalnızca sahibi |
| `users/{uid}/journal` | Günlük notları | Yalnızca sahibi |
| `users/{uid}/albums`, `users/{uid}/photos` | Albüm ve fotoğraf bilgileri | Yalnızca sahibi |
| `reviews` | Puan ve yorumlar | Giriş yapan herkes okur, yazarı değiştirir |

Fotoğraf dosyaları telefonda saklanır, Firestore'da yalnızca bilgileri tutulur. Bu yüzden başka bir telefonda görünmezler.

## Haftalara göre konular

| Hafta | Konu | Projedeki yeri |
| --- | --- | --- |
| 4-5 | Bileşenler, layout, tema | `src/constants/theme.ts`, `src/components/` |
| 6 | State yönetimi | `src/context/` |
| 7 | Navigasyon | `src/navigation/` |
| 9 | Formlar ve doğrulama | `src/utils/validation.ts`, `RegisterScreen`, `PlanCreateScreen`, `JournalFormScreen` |
| 10 | Asenkron programlama | `src/services/api.ts`, `src/hooks/useWeather.ts` |
| 11 | Listeler | `HomeScreen`, `CityDetailScreen`, `JournalScreen`, `GalleryScreen` |
| 12 | Firebase Authentication, Firestore ve erişim kuralları | `src/services/`, `firebase.json`, `firestore.rules` |
| 13 | Cihaz donanımı | `src/services/media.ts`, `src/hooks/usePhotoActions.ts` |
| 14 | Canlı Firebase bağlantısı, erişim testleri ve teslim belgeleri | `README.md`, `docs/` |

İlk commit 1–9. haftaları kapsar. Sonraki commitler 10–14. haftaların konularına göre ayrı ayrı düzenlenmiştir.
