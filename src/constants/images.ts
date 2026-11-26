import type { PlaceImage } from '../types';

// Fotoğraflar Wikimedia Commons'tan yüklenir; fotoğrafçı ve lisans bilgisi yer sayfasında gösterilir
export const PLACE_IMAGES: Record<string, PlaceImage> = {
  'istanbul': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Bosphorus_Bridge_%28235499411%29.jpeg/960px-Bosphorus_Bridge_%28235499411%29.jpeg',
    credit: 'Alexxx Malev, CC BY-SA 3.0',
  },
  'ankara': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Ankara_asv2021-10_img11_view_from_Atakule_mall.jpg/960px-Ankara_asv2021-10_img11_view_from_Atakule_mall.jpg',
    credit: 'A.Savin, FAL',
  },
  'izmir': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/%C4%B0zmir_Clock_Tower%2C_December_2018.jpg/960px-%C4%B0zmir_Clock_Tower%2C_December_2018.jpg',
    credit: 'BSRF, CC BY-SA 4.0',
  },
  'antalya': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg',
    credit: 'Esginmurat, CC BY-SA 4.0',
  },
  'kapadokya': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/END-IMG_3201-Edit1.jpg/960px-END-IMG_3201-Edit1.jpg',
    credit: 'E. Nedim Dövencioğlu, CC BY-SA 4.0',
  },
  'gaziantep': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Gaziantep_Kalesi_%28Gaziantep_Castle%29.jpg/960px-Gaziantep_Kalesi_%28Gaziantep_Castle%29.jpg',
    credit: 'Boubacar Amadou Cisse, CC BY-SA 4.0',
  },
  'trabzon': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Trabzon_Kalesi.jpeg/960px-Trabzon_Kalesi.jpeg',
    credit: 'İlayda.tr, CC BY-SA 4.0',
  },
  'bursa': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Teleferik%2C_Uluda%C4%9F.jpg/960px-Teleferik%2C_Uluda%C4%9F.jpg',
    credit: 'Ahmet Baris Isitan, CC BY-SA 3.0',
  },
  'ist-ayasofya': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/960px-Hagia_Sophia_%28228968325%29.jpeg',
    credit: 'Adli Wahid, CC BY-SA 3.0',
  },
  'ist-sultanahmet': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Istanbul_%2834223582516%29_%28cropped%29.jpg/960px-Istanbul_%2834223582516%29_%28cropped%29.jpg',
    credit: 'Pedro Szekely from Los Angeles, USA, CC BY-SA 2.0',
  },
  'ist-yerebatan': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Yerebatan_Sarn%C4%B1c%C4%B1_RT.jpg/960px-Yerebatan_Sarn%C4%B1c%C4%B1_RT.jpg',
    credit: 'R.Tasci, CC BY-SA 4.0',
  },
  'ist-kapalicarsi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Istanbul_asv2021-11_img41_Grand_Bazaar.jpg/960px-Istanbul_asv2021-11_img41_Grand_Bazaar.jpg',
    credit: 'A.Savin, FAL',
  },
  'ist-galata': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Istanbul_asv2020-02_img48_Galata_Tower.jpg/960px-Istanbul_asv2020-02_img48_Galata_Tower.jpg',
    credit: 'A.Savin, FAL',
  },
  'ist-kizkulesi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Istanbul_K%C4%B1z_Kulesi_%2854511155871%29_%28cropped%29.jpg/960px-Istanbul_K%C4%B1z_Kulesi_%2854511155871%29_%28cropped%29.jpg',
    credit: 'Jorge Franganillo, CC BY 2.0',
  },
  'ist-topkapi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Topkap%C4%B1_-_01.jpg/960px-Topkap%C4%B1_-_01.jpg',
    credit: 'Carlos Delgado, CC BY-SA 3.0',
  },
  'ist-arkeoloji': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Istanbularcheology.jpg/960px-Istanbularcheology.jpg',
    credit: 'Metuboy, CC BY-SA 4.0',
  },
  'ist-dolmabahce': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Dolmabahce_Istanbul_Turkey.jpg/960px-Dolmabahce_Istanbul_Turkey.jpg',
    credit: 'flowcomm, CC BY 2.0',
  },
  'ank-anitkabir': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Ataturk%27s_Mausoleum_%286225341313%29.jpg/960px-Ataturk%27s_Mausoleum_%286225341313%29.jpg',
    credit: 'William Neuheisel from DC, US, CC BY 2.0',
  },
  'ank-kale': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Ankara_Castle.jpg/960px-Ankara_Castle.jpg',
    credit: 'Bernard Gagnon, CC BY-SA 3.0',
  },
  'ank-kocatepe': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ankara_asv2021-10_img40_Kocatepe_Mosque.jpg/960px-Ankara_asv2021-10_img40_Kocatepe_Mosque.jpg',
    credit: 'A.Savin, FAL',
  },
  'ank-hacibayram': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Haci_Bayram_Mosque_02.jpg/960px-Haci_Bayram_Mosque_02.jpg',
    credit: 'Bernard Gagnon, CC BY-SA 3.0',
  },
  'ank-medeniyet': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Anadolu_Medeniyetleri_M%C3%BCzesi_G%C3%BCne%C5%9F_Kursu.jpg/960px-Anadolu_Medeniyetleri_M%C3%BCzesi_G%C3%BCne%C5%9F_Kursu.jpg',
    credit: 'Dursun Sülük, CC BY-SA 4.0',
  },
  'ank-etnografya': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Ankara_asv2021-10_img62_Ethnography_Museum.jpg/960px-Ankara_asv2021-10_img62_Ethnography_Museum.jpg',
    credit: 'A.Savin, FAL',
  },
  'izm-saatkulesi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Izmir_square_clock_tower.jpg/960px-Izmir_square_clock_tower.jpg',
    credit: 'User:Sailko, CC BY-SA 3.0',
  },
  'izm-kemeralti': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/TR_Izmir_asv2020-02_img06_Kemeralt%C4%B1.jpg/960px-TR_Izmir_asv2020-02_img06_Kemeralt%C4%B1.jpg',
    credit: 'A.Savin, FAL',
  },
  'izm-efes': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ephesus_Celsus_Library_Fa%C3%A7ade.jpg/960px-Ephesus_Celsus_Library_Fa%C3%A7ade.jpg',
    credit: 'Benh LIEU SONG, CC BY-SA 3.0',
  },
  'izm-arkeoloji': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Museo_archeologico_di_izmir%2C_veduta.JPG/960px-Museo_archeologico_di_izmir%2C_veduta.JPG',
    credit: 'sailko, CC BY-SA 3.0',
  },
  'izm-ataturk': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Dis_mekan.jpg/960px-Dis_mekan.jpg',
    credit: 'Dilara Zeynep, CC BY-SA 4.0',
  },
  'ant-kaleici': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Antalya_kalei%C3%A7i_2.jpg/960px-Antalya_kalei%C3%A7i_2.jpg',
    credit: 'REHBER0770, CC BY-SA 4.0',
  },
  'ant-duden': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/D%C3%BCdenWaterfalls01.jpg',
    credit: 'داود مجتهدی, Public domain',
  },
  'ant-aspendos': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Aspendos_Amphitheatre.jpg/960px-Aspendos_Amphitheatre.jpg',
    credit: 'Saffron Blaze, CC BY-SA 3.0',
  },
  'ant-muze': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Turkey-2622_%282216327975%29_%282%29.jpg/960px-Turkey-2622_%282216327975%29_%282%29.jpg',
    credit: 'Dennis G. Jarvis, CC BY-SA 2.0',
  },
  'ant-perge': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Perge_city_overview.jpg/960px-Perge_city_overview.jpg',
    credit: 'Saffron Blaze, CC BY-SA 3.0',
  },
  'kap-uchisar': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Nev%C5%9Fehir_Castle_2026_74.jpg/960px-Nev%C5%9Fehir_Castle_2026_74.jpg',
    credit: 'Gökhan Can, CC BY-SA 4.0',
  },
  'kap-derinkuyu': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Derinkuyu-14-martijnmunneke.jpg',
    credit: 'Martijn Munneke from Netherlands, CC BY 2.0',
  },
  'kap-avanos': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Avanos%2C_Turkey_01.jpg',
    credit: 'The original uploader was Katpatuka at Turkish Wikipedia., Public domain',
  },
  'kap-goreme': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/G%C3%B6reme_Open_Air_Museum_01.jpg/960px-G%C3%B6reme_Open_Air_Museum_01.jpg',
    credit: 'Bernard Gagnon, CC BY-SA 3.0',
  },
  'gaz-kale': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Gaziantep%2C_Turkey_-_panoramio_%288%29.jpg/960px-Gaziantep%2C_Turkey_-_panoramio_%288%29.jpg',
    credit: 'Ben Bender, CC BY-SA 3.0',
  },
  'gaz-rumkale': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Halfeti_-_Rumkale.jpg',
    credit: 'Argilli, CC BY-SA 4.0',
  },
  'gaz-zeugma': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Antep_1250575b.jpg/960px-Antep_1250575b.jpg',
    credit: 'Antep_1250575.jpg: Nevit Dilmen (talk) derivative work: Duro, CC BY-SA 3.0',
  },
  'tra-sumela': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Sumela_Showing_Location.JPG/960px-Sumela_Showing_Location.JPG',
    credit: 'Bjørn Christian Tørrissen, CC BY-SA 3.0',
  },
  'tra-uzungol': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Uzung%C3%B6l_lake_and_town.jpg/960px-Uzung%C3%B6l_lake_and_town.jpg',
    credit: 'İhsan Deniz Kılıçoğlu, CC BY-SA 3.0',
  },
  'tra-muze': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Trabzon_museum.jpg/960px-Trabzon_museum.jpg',
    credit: 'Radosław Botev, Attribution',
  },
  'bur-ulucami': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/71_Bursa_la_Grande_Moschea_%28Edited%29.jpg/960px-71_Bursa_la_Grande_Moschea_%28Edited%29.jpg',
    credit: 'Beñat Irasuegi, CC BY-SA 4.0',
  },
  'bur-yesil': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Turkey-1353_%282216628788%29.jpg/960px-Turkey-1353_%282216628788%29.jpg',
    credit: 'Dennis G. Jarvis, CC BY-SA 2.0',
  },
  'bur-cumalikizik': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Cumal%C4%B1k%C4%B1z%C4%B1k_7121.jpg/960px-Cumal%C4%B1k%C4%B1z%C4%B1k_7121.jpg',
    credit: 'User:Darwinek, CC BY-SA 3.0',
  },
  'bur-uludag': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Uludag.JPG/960px-Uludag.JPG',
    credit: 'Julian Nyča, CC BY-SA 4.0',
  },
  'bur-kozahan': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Koza_han_DSCF1631.jpg/960px-Koza_han_DSCF1631.jpg',
    credit: 'R Prazeres, CC BY-SA 4.0',
  },
  'bur-panorama': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Bursa_Panorama_1326_Bursa_Conquest_Museum_2018_0039.jpg/960px-Bursa_Panorama_1326_Bursa_Conquest_Museum_2018_0039.jpg',
    credit: 'Dosseman, CC BY-SA 4.0',
  },
  'ist-koftecisi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sultanahmet_K%C3%B6ftesi.jpg/960px-Sultanahmet_K%C3%B6ftesi.jpg',
    credit: 'Tarihi Sultanahmet Köftecisi, CC BY-SA 3.0',
  },
  'ist-gulluoglu': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Baklava%281%29.png',
    credit: 'Sakaman, CC BY-SA 4.0',
  },
  'ank-uludag': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/%C4%B0skender_Kebap.jpg/960px-%C4%B0skender_Kebap.jpg',
    credit: 'Garrett Ziegler, CC BY-SA 4.0',
  },
  'ank-aspava': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/D%C3%BCr%C3%BCm_%28veal%29.jpg/960px-D%C3%BCr%C3%BCm_%28veal%29.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'ank-kahve': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Turkish_coffee_in_Istanbul.jpg/960px-Turkish_coffee_in_Istanbul.jpg',
    credit: 'Tema, CC BY-SA 3.0',
  },
  'ank-simit': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Simit%2C_Istanbul%2C_Turkey_%2849579014147%29.jpg/960px-Simit%2C_Istanbul%2C_Turkey_%2849579014147%29.jpg',
    credit: 'Andrey Filippov 安德烈, CC BY 2.0',
  },
  'izm-boyoz': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Boyoz_g%C3%B6sterim.jpg',
    credit: 'Originally created and uploaded to the Turkish Wikipedia by , CC0',
  },
  'izm-lokma': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Sam%27dan_lokma_tatlisi.jpg',
    credit: 'elif ayse, CC BY 2.0',
  },
  'ant-7mehmet': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Food_fromTurkey.jpg/960px-Food_fromTurkey.jpg',
    credit: 'Banu from TÜRKİYE, CC BY 2.0',
  },
  'ant-piyazci': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Piyaz_01.jpg/960px-Piyaz_01.jpg',
    credit: 'Chapultepec, Public domain',
  },
  'ant-borekci': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Meat_burek_%28GAK_bakery%2C_Belgrade%2C_Serbia%29.jpg/960px-Meat_burek_%28GAK_bakery%2C_Belgrade%2C_Serbia%29.jpg',
    credit: 'Petar Milošević, CC BY-SA 4.0',
  },
  'ant-dondurma': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Ice_cream_with_whipped_cream%2C_chocolate_syrup%2C_and_a_wafer_%28cropped%29.jpg/960px-Ice_cream_with_whipped_cream%2C_chocolate_syrup%2C_and_a_wafer_%28cropped%29.jpg',
    credit: 'Nicolas Ettlin, CC BY-SA 4.0',
  },
  'kap-topdeck': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Kayseride_bir_restoranda_Kayseri_mant%C4%B1s%C4%B1_%28cropped%29.jpg/960px-Kayseride_bir_restoranda_Kayseri_mant%C4%B1s%C4%B1_%28cropped%29.jpg',
    credit: 'Kızılkum, CC BY-SA 4.0',
  },
  'kap-ziggy': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Ac%C4%B1l%C4%B1_Ezme.jpg/960px-Ac%C4%B1l%C4%B1_Ezme.jpg',
    credit: 'Garrett Ziegler, CC BY-SA 4.0',
  },
  'gaz-imamcagdas': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Lahmacun.jpg/960px-Lahmacun.jpg',
    credit: 'No machine-readable author provided. Rainer Zenz assumed (ba, CC BY-SA 3.0',
  },
  'gaz-metanet': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Beyran_again.jpg/960px-Beyran_again.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'gaz-katmer': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Katmer_%28Antep%29.jpg/960px-Katmer_%28Antep%29.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'gaz-tahmis': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Qehweya_kurd%C3%AE_Amed_2012.JPG/960px-Qehweya_kurd%C3%AE_Amed_2012.JPG',
    credit: 'MikaelF, CC BY-SA 3.0',
  },
  'gaz-halil': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Dana_%C5%9Fi%C5%9F.jpg/960px-Dana_%C5%9Fi%C5%9F.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'tra-kuymak': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Kuymak%2C_2020.jpg/960px-Kuymak%2C_2020.jpg',
    credit: 'Basak, CC BY-SA 4.0',
  },
  'tra-pide': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/K%C4%B1r_pidesiiii.jpg/960px-K%C4%B1r_pidesiiii.jpg',
    credit: 'Satirdan kahraman, CC BY-SA 4.0',
  },
  'tra-laz': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Lazboregi.jpg/960px-Lazboregi.jpg',
    credit: 'Laz, CC BY-SA 4.0',
  },
  'paris': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/960px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg',
    credit: 'Yann Caradec from Paris, France, CC BY-SA 2.0',
  },
  'roma': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg/960px-Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg',
    credit: 'Anil Öztas, CC BY 4.0',
  },
  'ank-rahmikoc': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Rahmi_M._Ko%C3%A7_Museum%2C_Ankara.jpg/960px-Rahmi_M._Ko%C3%A7_Museum%2C_Ankara.jpg',
    credit: 'User:Quintucket, CC BY-SA 3.0',
  },
  'ant-hadrian': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/P9271452_Hadrians_Gate.jpg/960px-P9271452_Hadrians_Gate.jpg',
    credit: 'Joe Wallace, CC BY-SA 2.0',
  },
  'ant-konyaalti': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg',
    credit: 'Esginmurat, CC BY-SA 4.0',
  },
  'kap-zelve': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Zelve_Cappadocia.JPG/960px-Zelve_Cappadocia.JPG',
    credit: 'Noumenon, CC BY-SA 3.0',
  },
  'gaz-bakircilar': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Gaziantep_Gaziantep_Markets_in_2011_2280.jpg/960px-Gaziantep_Gaziantep_Markets_in_2011_2280.jpg',
    credit: 'Dosseman, CC BY-SA 4.0',
  },
  'gaz-arkeoloji': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Gaziantep_Archaeological_Museum_0399.jpg/960px-Gaziantep_Archaeological_Museum_0399.jpg',
    credit: 'Dosseman, CC BY-SA 4.0',
  },
  'bur-arkeoloji': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bursa_Arkeoloji_M%C3%BCzesi_03.JPG/960px-Bursa_Arkeoloji_M%C3%BCzesi_03.JPG',
    credit: 'Hbasak, CC BY-SA 4.0',
  },
  'par-eyfel': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/960px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg',
    credit: 'Benh LIEU SONG, Public domain',
  },
  'par-notredame': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Notre-Dame_de_Paris%2C_4_October_2017.jpg/960px-Notre-Dame_de_Paris%2C_4_October_2017.jpg',
    credit: 'Ali Sabbagh, CC0',
  },
  'par-zafer': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg/960px-Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg',
    credit: 'ZeusUpsistos, CC BY-SA 4.0',
  },
  'par-sacre': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Le_sacre_coeur.jpg/960px-Le_sacre_coeur.jpg',
    credit: 'Tonchino, CC BY-SA 3.0',
  },
  'par-luksemburg': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/LuxembourgMontparnasse.JPG/960px-LuxembourgMontparnasse.JPG',
    credit: 'Kirua, Public domain',
  },
  'par-louvre': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/960px-Louvre_Museum_Wikimedia_Commons.jpg',
    credit: 'Benh LIEU SONG (Flickr), CC BY-SA 3.0',
  },
  'par-orsay': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg/960px-Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg',
    credit: 'DXR, CC BY-SA 3.0',
  },
  'par-orangerie': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Mus%C3%A9e_de_l%E2%80%99Orangerie_exterior.JPG/960px-Mus%C3%A9e_de_l%E2%80%99Orangerie_exterior.JPG',
    credit: 'Homonihilis, CC BY-SA 3.0',
  },
  'rom-kolezyum': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg',
    credit: 'FeaturedPics, CC BY-SA 4.0',
  },
  'rom-trevi': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Trevi_Fountain_-_Roma_cropped.jpg/960px-Trevi_Fountain_-_Roma_cropped.jpg',
    credit: 'NikonZ7II, CC BY-SA 4.0',
  },
  'rom-pantheon': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pantheon_%28Rome%29_-_Right_side_and_front.jpg/960px-Pantheon_%28Rome%29_-_Right_side_and_front.jpg',
    credit: 'NikonZ7II, CC BY-SA 4.0',
  },
  'rom-navona': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Piazza_Navona_%28Rome%29_at_night.jpg/960px-Piazza_Navona_%28Rome%29_at_night.jpg',
    credit: 'NikonZ7II, CC BY-SA 4.0',
  },
  'rom-ispanyol': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Piazza_di_Spagna_%28Rome%29_0004.jpg/960px-Piazza_di_Spagna_%28Rome%29_0004.jpg',
    credit: 'Arnaud 25, CC BY-SA 3.0',
  },
  'rom-vatikan': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Galleria_delle_carte_geografiche_%28Vatican_Museums%29_September_2015-5.jpg/960px-Galleria_delle_carte_geografiche_%28Vatican_Museums%29_September_2015-5.jpg',
    credit: 'Alvesgaspar, CC BY-SA 4.0',
  },
  'rom-borghese': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Rome_-_Gallerie_Borghese_avant_restauration_-_1963.jpg/960px-Rome_-_Gallerie_Borghese_avant_restauration_-_1963.jpg',
    credit: 'Jacques Boutigny, CC BY-SA 3.0',
  },
  'rom-capitol': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/0_Cordonata_-_Dioscuri_-_Palazzo_Senatorio.JPG/960px-0_Cordonata_-_Dioscuri_-_Palazzo_Senatorio.JPG',
    credit: 'Jean-Pol GRANDMONT, CC BY-SA 3.0',
  },
  'ist-vankahvalti': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Breakfast_in_Turkey.jpg/960px-Breakfast_in_Turkey.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'izm-deniz': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Barbun_Tava.jpg/960px-Barbun_Tava.jpg',
    credit: 'Garrett Ziegler, CC BY-SA 4.0',
  },
  'tra-nihat': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Akcaabatkofte.jpg/960px-Akcaabatkofte.jpg',
    credit: 'Original uploader was Cemertem at tr.wikipedia, CC BY-SA 3.0',
  },
  'bur-iskender': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/%C4%B0skender_Kebap.jpg/960px-%C4%B0skender_Kebap.jpg',
    credit: 'Garrett Ziegler, CC BY-SA 4.0',
  },
  'bur-cicek': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/%C4%B0neg%C3%B6l_k%C3%B6fte.jpg/960px-%C4%B0neg%C3%B6l_k%C3%B6fte.jpg',
    credit: 'E4024, CC BY-SA 4.0',
  },
  'bur-kestane': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Marrons_glac%C3%A9s.jpg/960px-Marrons_glac%C3%A9s.jpg',
    credit: '"passamanerie" / flaviab, CC BY-SA 3.0',
  },
  'bur-tahinli': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Bursa_tahinli_pidesi.jpg/960px-Bursa_tahinli_pidesi.jpg',
    credit: 'Samizambak, CC BY-SA 4.0',
  },
  'par-flore': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Caf%C3%A9_de_Flore%2C_172_boulevard_Saint-Germain%2C_Paris_6e.jpg/960px-Caf%C3%A9_de_Flore%2C_172_boulevard_Saint-Germain%2C_Paris_6e.jpg',
    credit: 'Celette, CC BY-SA 4.0',
  },
  'par-chartier': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Chez_Chartier_1.JPG',
    credit: 'Arnaud 25, Public domain',
  },
  'par-procope': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Le_Procope_1%2C_Paris_2010.jpg/960px-Le_Procope_1%2C_Paris_2010.jpg',
    credit: 'Jean-Marie Hullot from France, CC BY-SA 2.0',
  },
  'rom-enzo': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Espaguetis_carbonara.jpg/960px-Espaguetis_carbonara.jpg',
    credit: 'Javier Somoza, CC BY-SA 4.0',
  },
  'rom-roscioli': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Cacio_e_pepe.jpg/960px-Cacio_e_pepe.jpg',
    credit: 'Popo le Chien, CC BY-SA 3.0',
  },
  'rom-eustachio': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg/960px-Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg',
    credit: 'Lemone, CC BY-SA 4.0',
  },
  'rom-giolitti': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Delicious_Gelato_on_display.jpg/960px-Delicious_Gelato_on_display.jpg',
    credit: 'EquipmentAndConcepts, CC BY-SA 4.0',
  },
  'izm-asansor': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Asans%C3%B6r_%28alttan%29.jpg/960px-Asans%C3%B6r_%28alttan%29.jpg',
    credit: 'Yılmaz Uğurlu (metoikos_) from İzmir, Turkey, CC BY-SA 2.0',
  },
  'izm-agora': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/TR_Izmir_asv2020-02_img62_Smyrna_Agora.jpg/960px-TR_Izmir_asv2020-02_img62_Smyrna_Agora.jpg',
    credit: 'A.Savin, FAL',
  },
  'tra-ayasofya': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Trabzon_Hagia_Sophia_Resurrection_4857.jpg/960px-Trabzon_Hagia_Sophia_Resurrection_4857.jpg',
    credit: 'Dosseman, CC BY-SA 4.0',
  },
  'tra-boztepe': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Trabzon%2Charbour.jpg/960px-Trabzon%2Charbour.jpg',
    credit: 'Bertramz, CC BY-SA 3.0',
  },
  'bur-kent': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Kent_m%C3%BCzesi_bursa-heykel_-_panoramio.jpg/960px-Kent_m%C3%BCzesi_bursa-heykel_-_panoramio.jpg',
    credit: 'Mustafa DUMAN, CC BY 3.0',
  },
  'ist-pandeli': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/20180114_SpiceBazaar_7432_%2839247519165%29.jpg/960px-20180114_SpiceBazaar_7432_%2839247519165%29.jpg',
    credit: 'Ray Swi-hymn from Sijhih-Taipei, Taiwan, CC BY-SA 2.0',
  },
  'par-angelina': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/226_Rue_de_Rivoli%2C_Paris_%2802%29.png/960px-226_Rue_de_Rivoli%2C_Paris_%2802%29.png',
    credit: 'Neoclassicism Enthusiast, CC BY-SA 4.0',
  },
  'izm-kumru': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Kumru_in_%C3%87e%C5%9Fme.jpg/960px-Kumru_in_%C3%87e%C5%9Fme.jpg',
    credit: 'BSRF, CC BY-SA 4.0',
  },
  'kap-gomeda': {
    uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/G%C3%BCvercinlik_Vadisi._U%C3%A7hisar-G%C3%B6reme.jpg/960px-G%C3%BCvercinlik_Vadisi._U%C3%A7hisar-G%C3%B6reme.jpg',
    credit: 'José Luis Filpo Cabana, CC BY 3.0',
  },
  'ank-hamamonu': {
    uri: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Hamam%C3%B6n%C3%BC_%289663854025%29.jpg',
    credit: 'Omer Unlu from Ankara, Turkey, CC BY 2.0',
  },
};
