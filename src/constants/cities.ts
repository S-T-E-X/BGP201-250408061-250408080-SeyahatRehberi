import type { City, MealSlot, Place, PlaceCategory } from '../types';

// Yer kayıtlarını kısa yazabilmek için yardımcılar
function place(
  category: PlaceCategory,
  id: string,
  name: string,
  coords: [number, number],
  durationMin: number,
  description: string,
  tip: string,
  meals?: MealSlot[],
): Place {
  const [latitude, longitude] = coords;
  return { id, category, name, latitude, longitude, durationMin, description, tip, meals };
}

type Coords = [number, number];

const sight = (id: string, name: string, coords: Coords, min: number, text: string, tip: string) =>
  place('sight', id, name, coords, min, text, tip);

const museum = (id: string, name: string, coords: Coords, min: number, text: string, tip: string) =>
  place('museum', id, name, coords, min, text, tip);

const food = (id: string, name: string, coords: Coords, min: number, meals: MealSlot[], text: string, tip: string) =>
  place('food', id, name, coords, min, text, tip, meals);

export const CITIES: City[] = [
  {
    id: 'istanbul',
    name: 'İstanbul',
    country: 'Türkiye',
    latitude: 41.01,
    longitude: 28.96,
    description: 'İki kıtayı birleştiren, imparatorluklara başkentlik yapmış şehir.',
    places: [
      sight('ist-ayasofya', 'Ayasofya', [41.0085, 28.98], 75, '537 yılında tamamlanan, kubbesiyle ünlü anıt yapı.', 'Kalabalık artmadan kubbeyi ve mozaikleri gör.'),
      sight('ist-sultanahmet', 'Sultanahmet Camii', [41.0054, 28.9768], 45, 'Mavi çinileri ve altı minaresiyle tanınan 17. yüzyıl camisi.', 'Çinileri incele, ibadet saatlerine dikkat et.'),
      sight('ist-yerebatan', 'Yerebatan Sarnıcı', [41.0084, 28.9779], 45, 'Bizans döneminden kalma, sütunlu yer altı su sarnıcı.', 'Medusa başlı sütunları bul.'),
      sight('ist-kapalicarsi', 'Kapalıçarşı', [41.0107, 28.968], 75, 'Dünyanın en eski ve büyük kapalı çarşılarından biri.', 'Ara sokaklarda dolaş, hediyelik eşyalara bak.'),
      sight('ist-galata', 'Galata Kulesi', [41.0256, 28.9741], 60, 'Haliç ve Boğaz manzaralı tarihî kule.', 'Seyir balkonundan şehrin fotoğrafını çek.'),
      sight('ist-kizkulesi', 'Kız Kulesi', [41.0211, 29.0041], 60, 'Üsküdar açıklarında, küçük bir ada üzerindeki kule.', 'Salacak sahilinden manzarayı izle.'),
      museum('ist-topkapi', 'Topkapı Sarayı', [41.0115, 28.9834], 150, 'Osmanlı padişahlarının yaklaşık dört yüzyıl kullandığı saray.', 'Avluları, hazine bölümünü ve Harem\'i gez.'),
      museum('ist-arkeoloji', 'İstanbul Arkeoloji Müzeleri', [41.0117, 28.9814], 90, 'İskender Lahdi\'ne ev sahipliği yapan müze grubu.', 'İskender Lahdi\'ni gör.'),
      museum('ist-dolmabahce', 'Dolmabahçe Sarayı', [41.0391, 29.0005], 120, 'Boğaz kıyısındaki 19. yüzyıl Osmanlı sarayı.', 'Muayede Salonu\'nu ve bahçeyi gez.'),
      food('ist-koftecisi', 'Tarihi Sultanahmet Köftecisi', [41.0077, 28.9764], 60, ['lunch', 'dinner'], 'Divanyolu\'nda köfte ve piyazıyla bilinen lokanta.', 'Köfte ve piyaz ye.'),
      food('ist-pandeli', 'Pandeli', [41.0166, 28.9706], 75, ['lunch'], 'Mısır Çarşısı\'nın üst katında, turkuaz çinili tarihî lokanta.', 'Osmanlı mutfağından bir yemek dene.'),
      food('ist-gulluoglu', 'Karaköy Güllüoğlu', [41.0245, 28.9772], 40, ['snack'], 'Karaköy\'de baklavasıyla ünlü tatlıcı.', 'Fıstıklı baklava ye, çay iç.'),
      food('ist-vankahvalti', 'Van Kahvaltı Evi', [41.0318, 28.9836], 60, ['breakfast'], 'Cihangir\'de Van usulü kahvaltı sunan mekân.', 'Otlu peynir ve murtuğa içeren kahvaltıyı dene.'),
    ],
  },
  {
    id: 'ankara',
    name: 'Ankara',
    country: 'Türkiye',
    latitude: 39.93,
    longitude: 32.86,
    description: 'Cumhuriyetin başkenti; müzeleri ve tarihî kalesiyle öne çıkar.',
    places: [
      sight('ank-anitkabir', 'Anıtkabir', [39.9251, 32.8369], 120, 'Mustafa Kemal Atatürk\'ün anıt mezarı ve müzesi.', 'Aslanlı Yol\'dan yürü, müzeyi gez.'),
      sight('ank-kale', 'Ankara Kalesi', [39.9419, 32.8645], 60, 'Şehre tepeden bakan tarihî kale.', 'Surlardan Ankara manzarasını izle.'),
      sight('ank-hamamonu', 'Hamamönü', [39.931, 32.865], 60, 'Restore edilmiş eski Ankara evlerinin bulunduğu semt.', 'Tarihî sokaklarda yürü, el sanatlarına bak.'),
      sight('ank-kocatepe', 'Kocatepe Camii', [39.9166, 32.8607], 40, 'Şehrin en büyük camilerinden biri.', 'İç mekân süslemelerini incele.'),
      sight('ank-hacibayram', 'Hacı Bayram Camii', [39.9443, 32.858], 40, 'Augustus Tapınağı\'nın hemen yanındaki 15. yüzyıl camisi.', 'Yanındaki Augustus Tapınağı kalıntısını da gör.'),
      museum('ank-medeniyet', 'Anadolu Medeniyetleri Müzesi', [39.9384, 32.8619], 120, 'Paleolitik çağdan bugüne Anadolu eserlerini sergileyen müze.', 'Hitit eserleri bölümünü kaçırma.'),
      museum('ank-etnografya', 'Etnografya Müzesi', [39.933, 32.8547], 60, 'Selçuklu ve Osmanlı döneminden halk sanatları müzesi.', 'Ahşap eserler ve kıyafet koleksiyonunu gez.'),
      museum('ank-rahmikoc', 'Rahmi M. Koç Müzesi', [39.9383, 32.864], 90, 'Çengelhan\'da ulaşım, sanayi ve iletişim müzesi.', 'Eski araçları ve atölyeleri gör.'),
      food('ank-uludag', 'Uludağ Kebapçısı', [39.9405, 32.8543], 60, ['lunch', 'dinner'], 'Ulus\'ta uzun yıllardır döner kebap sunan lokanta.', 'Tereyağlı döner kebap ye.'),
      food('ank-aspava', 'Aspava dürümcüleri', [39.906, 32.8605], 60, ['lunch', 'dinner'], 'Dürüm yanında bol ikramıyla bilinen Ankara klasiği.', 'Dürüm söyle, ikramlara yer bırak.'),
      food('ank-simit', 'Ankara simidi molası', [39.9208, 32.8541], 30, ['breakfast'], 'Pekmezli ve çıtır Ankara simidi, Kızılay fırınlarında.', 'Sıcak simit, peynir ve çayla güne başla.'),
      food('ank-kahve', 'Hamamönü kahvecileri', [39.9306, 32.8648], 40, ['snack'], 'Eski konaklarda Türk kahvesi molası.', 'Közde Türk kahvesi iç.'),
    ],
  },
  {
    id: 'izmir',
    name: 'İzmir',
    country: 'Türkiye',
    latitude: 38.42,
    longitude: 27.13,
    description: 'Kordon boyu, antik kentleri ve Ege lezzetleriyle deniz şehri.',
    places: [
      sight('izm-saatkulesi', 'İzmir Saat Kulesi', [38.4189, 27.1287], 30, 'Konak Meydanı\'nda 1901 yapımı, şehrin simgesi kule.', 'Meydanda fotoğraf çek.'),
      sight('izm-kemeralti', 'Kemeraltı Çarşısı', [38.4185, 27.1325], 90, 'Hanları ve dükkânlarıyla yaşayan tarihî çarşı.', 'Kızlarağası Hanı\'na uğra.'),
      sight('izm-asansor', 'Tarihi Asansör', [38.4117, 27.1203], 45, 'Yamaçtaki iki semti birbirine bağlayan 1907 yapımı asansör.', 'Terasından körfezi izle.'),
      sight('izm-agora', 'Smyrna Agorası', [38.4187, 27.1389], 60, 'Şehir merkezinde Roma döneminden kalan agora.', 'Kemerli bodrum galerilerini gez.'),
      sight('izm-efes', 'Efes Antik Kenti', [37.9411, 27.3419], 180, 'Selçuk\'ta, Celsus Kütüphanesi ile ünlü antik kent.', 'Celsus Kütüphanesi ve Büyük Tiyatro\'yu gör, su al.'),
      museum('izm-arkeoloji', 'İzmir Arkeoloji Müzesi', [38.4142, 27.1283], 75, 'Ege bölgesindeki kazılardan çıkan eserler.', 'Bronz heykelleri incele.'),
      museum('izm-ataturk', 'Atatürk Müzesi', [38.4331, 27.139], 45, 'Birinci Kordon\'da Atatürk\'ün İzmir\'de kaldığı ev.', 'Dönem eşyalarını gör, ardından Kordon\'da yürü.'),
      food('izm-boyoz', 'Dostlar Fırını', [38.4353, 27.1436], 30, ['breakfast'], 'Alsancak\'ta boyozuyla bilinen fırın.', 'Boyoz ve haşlanmış yumurtayla kahvaltı yap.'),
      food('izm-kumru', 'Kumrucu Şevki', [38.4362, 27.1424], 40, ['lunch', 'dinner'], 'İzmir\'in meşhur sıcak sandviçi kumruyu sunar.', 'Karışık kumru ye.'),
      food('izm-deniz', 'Deniz Restaurant', [38.4283, 27.1335], 90, ['lunch', 'dinner'], 'Kordon\'da deniz ürünleri ve Ege mezeleri.', 'Ege otlarından meze ve günün balığını dene.'),
      food('izm-lokma', 'Kemeraltı lokmacıları', [38.4192, 27.1318], 30, ['snack'], 'Sıcak ve şerbetli İzmir lokması.', 'Sıcak lokma ye.'),
    ],
  },
  {
    id: 'antalya',
    name: 'Antalya',
    country: 'Türkiye',
    latitude: 36.89,
    longitude: 30.7,
    description: 'Falezleri, plajları ve antik kentleriyle Akdeniz\'in turizm merkezi.',
    places: [
      sight('ant-kaleici', 'Kaleiçi', [36.8841, 30.7056], 90, 'Eski Antalya evleri ve yat limanı.', 'Dar sokaklardan limana in.'),
      sight('ant-hadrian', 'Hadrian Kapısı', [36.8853, 30.7086], 30, 'İmparator Hadrianus onuruna yapılan üç kemerli kapı.', 'Kemerlerin altından Kaleiçi\'ne gir.'),
      sight('ant-duden', 'Düden Şelalesi', [36.9636, 30.7269], 75, 'Şehre yakın, mağaralı ve yeşil şelale parkı.', 'Şelalenin arkasındaki mağara yolundan yürü.'),
      sight('ant-konyaalti', 'Konyaaltı Plajı', [36.8697, 30.6536], 120, 'Beydağları manzaralı uzun çakıl plaj.', 'Yüz, dağ manzarasını izle.'),
      sight('ant-aspendos', 'Aspendos', [36.9389, 31.1722], 90, 'Dünyanın en iyi korunmuş Roma tiyatrolarından biri.', 'Üst basamaklara çıkıp akustiği dene.'),
      sight('ant-perge', 'Perge Antik Kenti', [36.9614, 30.8539], 90, 'Sütunlu caddesi ve stadyumuyla Pamfilya kenti.', 'Sütunlu caddede yürü.'),
      museum('ant-muze', 'Antalya Müzesi', [36.8856, 30.6803], 90, 'Perge heykelleriyle tanınan arkeoloji müzesi.', 'Perge heykellerini gör; açık olup olmadığını önceden kontrol et.'),
      food('ant-borekci', 'Börekçi Tevfik', [36.8872, 30.7069], 40, ['breakfast'], 'Elde açılan serpme böreğiyle bilinen küçük dükkân.', 'Taze serpme börek ye.'),
      food('ant-piyazci', 'Piyazcı Sami', [36.8889, 30.7035], 50, ['lunch'], 'Tahinli Antalya piyazı ve şiş köfte.', 'Tahinli piyazı mutlaka dene.'),
      food('ant-7mehmet', '7 Mehmet', [36.8836, 30.6644], 90, ['lunch', 'dinner'], 'Antalya mutfağını deniz manzarasıyla sunan restoran.', 'Mezelerden bir seçki söyle.'),
      food('ant-dondurma', 'Yanık dondurma', [36.8862, 30.7051], 30, ['snack'], 'Keçi sütüyle yapılan, isli tadıyla yöresel dondurma.', 'Yanık dondurmayı tat.'),
    ],
  },
  {
    id: 'kapadokya',
    name: 'Kapadokya',
    country: 'Türkiye',
    latitude: 38.64,
    longitude: 34.83,
    description: 'Peribacaları, kaya kiliseleri ve balonlarıyla ünlü Nevşehir bölgesi.',
    places: [
      sight('kap-uchisar', 'Uçhisar Kalesi', [38.6303, 34.8056], 60, 'Bölgenin en yüksek noktalarından biri olan kaya kale.', 'Zirveden vadileri izle.'),
      sight('kap-pasabag', 'Paşabağ', [38.6778, 34.8547], 60, 'Şapkalı peribacalarıyla tanınan vadi.', 'Üç başlı peribacasını bul.'),
      sight('kap-derinkuyu', 'Derinkuyu Yeraltı Şehri', [38.3735, 34.7351], 90, 'Kat kat aşağı inen, kayaya oyulmuş yer altı şehri.', 'Dar geçitlere hazırlıklı ol, hırka al.'),
      sight('kap-gomeda', 'Güvercinlik Vadisi', [38.6352, 34.8135], 90, 'Kayalara oyulmuş güvercin yuvalarıyla yürüyüş vadisi.', 'Uçhisar ile Göreme arasında yürü.'),
      sight('kap-avanos', 'Avanos', [38.715, 34.8469], 75, 'Kızılırmak kıyısında çömlekçilik kasabası.', 'Bir atölyede çömlek yapmayı dene.'),
      museum('kap-goreme', 'Göreme Açık Hava Müzesi', [38.6396, 34.8453], 120, 'Freskli kaya kiliselerinin bulunduğu UNESCO alanı.', 'Karanlık Kilise\'deki freskleri gör.'),
      museum('kap-zelve', 'Zelve Açık Hava Müzesi', [38.6697, 34.8636], 90, '1950\'lere kadar yaşam süren terk edilmiş kaya yerleşimi.', 'Üç vadiyi birleştiren yolu yürü.'),
      food('kap-ziggy', 'Ziggy Cafe', [38.6303, 34.9114], 75, ['lunch', 'dinner'], 'Ürgüp\'te teraslı meze restoranı.', 'Meze tadım menüsünü dene.'),
      food('kap-dibek', 'Dibek', [38.6432, 34.8303], 90, ['lunch', 'dinner'], 'Göreme\'de testi kebabıyla bilinen tarihî ev.', 'Testi kebabını önceden sipariş et.'),
      food('kap-topdeck', 'Topdeck Cave Restaurant', [38.6428, 34.8322], 75, ['dinner'], 'Göreme\'de mağara içinde aile işletmesi restoran.', 'Ev yapımı yemeklerden dene, yer ayırt.'),
    ],
  },
  {
    id: 'gaziantep',
    name: 'Gaziantep',
    country: 'Türkiye',
    latitude: 37.06,
    longitude: 37.38,
    description: 'UNESCO gastronomi şehri; kebabı, baklavası ve mozaikleriyle ünlü.',
    places: [
      sight('gaz-kale', 'Gaziantep Kalesi', [37.0661, 37.3833], 60, 'Şehrin ortasında yükselen tarihî kale.', 'Çevresinde yürü; içine girişin açık olup olmadığını kontrol et.'),
      sight('gaz-bakircilar', 'Bakırcılar Çarşısı', [37.0631, 37.3839], 75, 'Çekiç sesleriyle yaşayan tarihî zanaat çarşısı.', 'Bakır ustalarını izle, baharat al.'),
      sight('gaz-rumkale', 'Rumkale', [37.2711, 37.8381], 150, 'Fırat kıyısında, kayalık üzerindeki kale.', 'Tekne turuyla kaleyi sudan gör.'),
      museum('gaz-zeugma', 'Zeugma Mozaik Müzesi', [37.0753, 37.3858], 120, 'Çingene Kızı mozaiğiyle tanınan dünyaca ünlü müze.', 'Çingene Kızı mozaiğini gör.'),
      museum('gaz-arkeoloji', 'Gaziantep Arkeoloji Müzesi', [37.0741, 37.3807], 60, 'Bölgedeki kazılardan çıkan eserler.', 'Kronolojik salonları gez.'),
      museum('gaz-emine', 'Emine Göğüş Mutfak Müzesi', [37.0648, 37.3829], 45, 'Antep mutfak kültürünü tanıtan tarihî konak.', 'Yöresel mutfak araçlarını incele.'),
      food('gaz-katmer', 'Katmerci Zekeriya Usta', [37.0613, 37.3817], 45, ['breakfast'], 'Fıstıklı ve kaymaklı Antep katmeri.', 'Güne sıcak katmerle başla.'),
      food('gaz-metanet', 'Metanet Lokantası', [37.0628, 37.3807], 45, ['breakfast', 'lunch'], 'Beyran çorbasıyla tanınan lokanta.', 'Beyranı erken saatte iç.'),
      food('gaz-imamcagdas', 'İmam Çağdaş', [37.0628, 37.3835], 75, ['lunch', 'dinner'], '1887\'den beri kebap ve baklava.', 'Lahmacun, Ali Nazik ve baklava söyle.'),
      food('gaz-halil', 'Kebapçı Halil Usta', [37.0693, 37.3893], 75, ['lunch'], 'Küşlemesiyle bilinen öğle mekânı.', 'Küşleme ye; erken bitebildiği için geç kalma.'),
      food('gaz-tahmis', 'Tahmis Kahvesi', [37.0617, 37.3822], 40, ['snack'], '17. yüzyıldan kalma tarihî kahvehane.', 'Menengiç kahvesi iç.'),
    ],
  },
  {
    id: 'trabzon',
    name: 'Trabzon',
    country: 'Türkiye',
    latitude: 41.0,
    longitude: 39.72,
    description: 'Yaylaları, manastırı ve Karadeniz mutfağıyla yeşil şehir.',
    places: [
      sight('tra-sumela', 'Sümela Manastırı', [40.69, 39.6583], 150, 'Maçka\'da sarp kayalığa kurulmuş manastır.', 'Rahat ayakkabı giy, freskleri gör.'),
      sight('tra-uzungol', 'Uzungöl', [40.6194, 40.2961], 150, 'Çaykara\'da dağlar arasında göl ve yayla köyü.', 'Göl çevresinde yürü, seyir noktasına çık.'),
      sight('tra-boztepe', 'Boztepe', [40.9947, 39.7317], 60, 'Şehri ve denizi tepeden gören seyir terası.', 'Semaverde çay iç, manzarayı izle.'),
      sight('tra-ayasofya', 'Trabzon Ayasofyası', [41.0033, 39.6961], 45, '13. yüzyıldan kalma, freskleriyle ünlü yapı.', 'Deniz manzaralı bahçesinde dolaş.'),
      museum('tra-ataturk', 'Atatürk Köşkü', [40.9797, 39.6878], 60, 'Çam ormanı içinde 20. yüzyıl başından köşk.', 'Köşkü ve bahçesini gez.'),
      museum('tra-muze', 'Trabzon Müzesi', [41.0053, 39.7269], 60, 'Kostaki Konağı\'nda arkeoloji ve etnografya müzesi.', 'Konağın tavan süslemelerini incele.'),
      food('tra-kuymak', 'Kuymaklı Karadeniz kahvaltısı', [41.0045, 39.7262], 60, ['breakfast'], 'Mısır unu, tereyağı ve peynirle yapılan kuymak.', 'Sıcak kuymağı mısır ekmeğiyle ye.'),
      food('tra-nihat', 'Nihat Usta', [41.0217, 39.5703], 60, ['lunch', 'dinner'], 'Akçaabat köftesiyle bilinen restoran.', 'Akçaabat köftesi ve piyaz söyle.'),
      food('tra-pide', 'Trabzon pidecileri', [41.0052, 39.7304], 50, ['lunch', 'dinner'], 'Peynirli ve tereyağlı kapalı Trabzon pidesi.', 'Yumurtalı peynirli pide dene.'),
      food('tra-laz', 'Laz böreği molası', [41.0058, 39.7291], 30, ['snack'], 'Muhallebili, şerbetli Karadeniz tatlısı.', 'Laz böreği ve çay söyle.'),
    ],
  },
  {
    id: 'bursa',
    name: 'Bursa',
    country: 'Türkiye',
    latitude: 40.18,
    longitude: 29.06,
    description: 'Osmanlı\'nın ilk başkentlerinden; Uludağ\'ın eteğinde yeşil şehir.',
    places: [
      sight('bur-ulucami', 'Ulu Cami', [40.1839, 29.0619], 45, 'Yirmi kubbeli 14. yüzyıl camisi.', 'Hat yazılarını ve iç şadırvanı gör.'),
      sight('bur-kozahan', 'Koza Han', [40.1842, 29.0639], 45, '1491 yapımı ipek hanı.', 'Avluda çay iç, ipek dükkânlarına bak.'),
      sight('bur-yesil', 'Yeşil Türbe', [40.1819, 29.0747], 45, 'Çinileriyle tanınan Çelebi Mehmed türbesi.', 'Karşısındaki Yeşil Cami\'yi de gez.'),
      sight('bur-cumalikizik', 'Cumalıkızık', [40.1753, 29.1728], 90, 'Yüzlerce yıllık evleriyle UNESCO listesindeki köy.', 'Taş sokaklarda yürü, köy ürünleri al.'),
      sight('bur-uludag', 'Uludağ', [40.1167, 29.0833], 180, 'Kayak merkezi ve millî park.', 'Teleferikle çık, sıcak giyin.'),
      museum('bur-panorama', 'Panorama 1326 Fetih Müzesi', [40.1856, 29.0761], 75, 'Bursa\'nın fethini panoramik resimle anlatan müze.', 'Kubbeli panorama salonunu gör.'),
      museum('bur-kent', 'Bursa Kent Müzesi', [40.1828, 29.0669], 60, 'Şehrin tarihini ve zanaatlarını anlatan müze.', 'Zanaatkârlar çarşısı bölümünü gez.'),
      museum('bur-arkeoloji', 'Bursa Arkeoloji Müzesi', [40.1958, 29.0408], 60, 'Bitinya ve Misya bölgesinden eserler.', 'Kültürpark gezisiyle birleştir.'),
      food('bur-iskender', 'Kebapçı İskender', [40.1829, 29.0657], 60, ['lunch', 'dinner'], 'İskender kebabın doğduğu ailenin lokantası.', 'Tereyağlı İskender ye, şıra iç.'),
      food('bur-cicek', 'Çiçek Izgara', [40.1838, 29.0661], 60, ['lunch', 'dinner'], 'Tarihî çarşı yakınında ızgara köfte.', 'Köfte ve piyaz söyle.'),
      food('bur-tahinli', 'Tahinli pide', [40.1834, 29.0628], 30, ['breakfast'], 'Bursa fırınlarının kahvaltılık klasiği.', 'Sıcak tahinli pideyi çayla ye.'),
      food('bur-kestane', 'Kestane şekeri molası', [40.1836, 29.0633], 30, ['snack'], 'Bursa\'nın en bilinen tatlısı.', 'Tadına bak, hediyelik bir kutu al.'),
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'Fransa',
    latitude: 48.86,
    longitude: 2.35,
    description: 'Müzeleri, bulvarları ve kafeleriyle sanat şehri.',
    places: [
      sight('par-eyfel', 'Eyfel Kulesi', [48.8583, 2.2945], 120, '1889 yapımı, Paris\'in simgesi demir kule.', 'Bileti önceden al, Trocadéro\'dan fotoğraf çek.'),
      sight('par-notredame', 'Notre-Dame Katedrali', [48.853, 2.3499], 60, '2024\'te yeniden açılan Gotik katedral.', 'Gül pencerelerini gör.'),
      sight('par-zafer', 'Zafer Takı', [48.8738, 2.295], 60, 'Şanzelize\'nin başındaki anıt.', 'Terasa çıkıp bulvarları izle.'),
      sight('par-sacre', 'Sacré-Cœur', [48.8867, 2.3431], 75, 'Montmartre tepesindeki beyaz bazilika.', 'Montmartre sokaklarında dolaş.'),
      sight('par-luksemburg', 'Lüksemburg Bahçesi', [48.8469, 2.3372], 60, 'Heykelleri ve havuzuyla şehir parkı.', 'Havuz başında dinlen.'),
      museum('par-louvre', 'Louvre Müzesi', [48.8606, 2.3376], 180, 'Mona Lisa\'nın sergilendiği dünyaca ünlü müze.', 'Önce Mona Lisa ve Semadirek Zaferi\'ni gör.'),
      museum('par-orsay', 'Orsay Müzesi', [48.86, 2.3266], 120, 'Eski tren garında izlenimci eserler.', 'Monet ve Van Gogh salonlarını gez.'),
      museum('par-orangerie', 'Orangerie Müzesi', [48.8638, 2.3227], 75, 'Monet\'nin Nilüferler dizisi.', 'Oval salonlarda Nilüferler\'i izle.'),
      food('par-flore', 'Café de Flore', [48.8541, 2.3326], 60, ['breakfast', 'snack'], 'Yazar ve sanatçıların uğrak yeri olmuş kafe.', 'Kruvasan ve sıcak çikolata söyle.'),
      food('par-chartier', 'Bouillon Chartier', [48.8719, 2.3431], 75, ['lunch', 'dinner'], '1896\'dan beri uygun fiyatlı Fransız mutfağı.', 'Klasik bir Fransız yemeği dene.'),
      food('par-procope', 'Le Procope', [48.853, 2.3388], 90, ['lunch', 'dinner'], '1686\'da kurulan, şehrin en eski kafelerinden.', 'Tarihî salonlarda akşam yemeği ye.'),
      food('par-angelina', 'Angelina', [48.8651, 2.3285], 45, ['snack'], 'Rivoli Caddesi\'nde ünlü çay salonu.', 'Mont-Blanc tatlısını dene.'),
    ],
  },
  {
    id: 'roma',
    name: 'Roma',
    country: 'İtalya',
    latitude: 41.9,
    longitude: 12.48,
    description: 'Antik kalıntıları, meydanları ve mutfağıyla açık hava müzesi.',
    places: [
      sight('rom-kolezyum', 'Kolezyum', [41.8902, 12.4922], 120, 'Antik Roma\'nın en büyük amfitiyatrosu.', 'Bileti önceden al, Roma Forumu\'nu da gez.'),
      sight('rom-trevi', 'Trevi Çeşmesi', [41.9009, 12.4833], 30, 'Barok dönemin en ünlü çeşmesi.', 'Çeşmeye bozuk para at.'),
      sight('rom-pantheon', 'Pantheon', [41.8986, 12.4769], 45, 'Kubbesindeki açıklıkla tanınan Roma tapınağı.', 'Kubbedeki ışık açıklığına bak.'),
      sight('rom-navona', 'Navona Meydanı', [41.8992, 12.4731], 45, 'Bernini\'nin Dört Nehir Çeşmesi\'nin bulunduğu meydan.', 'Sokak ressamlarını izle.'),
      sight('rom-ispanyol', 'İspanyol Merdivenleri', [41.906, 12.4828], 30, 'Trinità dei Monti\'ye çıkan 18. yüzyıl merdivenleri.', 'Yukarı çıkıp meydanı izle; basamaklara oturmak yasak.'),
      museum('rom-vatikan', 'Vatikan Müzeleri', [41.9065, 12.4536], 180, 'Sistina Şapeli\'ni de kapsayan müze.', 'Bileti önceden al, Sistina Şapeli\'ne zaman ayır.'),
      museum('rom-borghese', 'Borghese Galerisi', [41.9142, 12.4922], 120, 'Bernini heykelleri ve Caravaggio tabloları.', 'Rezervasyon yaptır, Apollo ve Daphne\'yi gör.'),
      museum('rom-capitol', 'Capitolini Müzeleri', [41.8931, 12.4828], 90, 'Capitolino Tepesi\'nde Roma heykelleri.', 'Dişi kurt heykelini gör.'),
      food('rom-enzo', 'Da Enzo al 29', [41.8881, 12.4777], 75, ['lunch', 'dinner'], 'Trastevere\'de geleneksel Roma mutfağı.', 'Carbonara dene, sıra olabilir.'),
      food('rom-roscioli', 'Roscioli', [41.8944, 12.4742], 75, ['lunch', 'dinner'], 'Şarküteri ve restoran bir arada.', 'Cacio e pepe söyle.'),
      food('rom-eustachio', 'Sant\'Eustachio Il Caffè', [41.8983, 12.4754], 30, ['breakfast'], '1938\'den beri kahvesiyle tanınan kafe.', 'Espresso ve kornettoyla güne başla.'),
      food('rom-giolitti', 'Giolitti', [41.9012, 12.4772], 30, ['snack'], 'Roma\'nın en eski dondurmacılarından.', 'İki çeşit gelato seç.'),
    ],
  },
];

export const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  sight: 'Gezilecek yerler',
  museum: 'Müzeler',
  food: 'Yeme içme',
};

const ALL_PLACES = new Map(CITIES.flatMap((city) => city.places.map((item) => [item.id, { item, city }] as const)));

export function getCity(cityId: string | null): City | undefined {
  return CITIES.find((city) => city.id === cityId);
}

export function getPlace(placeId: string | null): Place | undefined {
  return placeId ? ALL_PLACES.get(placeId)?.item : undefined;
}

export function getCityOfPlace(placeId: string): City | undefined {
  return ALL_PLACES.get(placeId)?.city;
}
