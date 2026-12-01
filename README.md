# Akıllı Kampüs

Fotoğraf ve GPS konumuyla kampüs sorunlarını bildirmek, kayıtları takip etmek ve konumlarını haritada görmek için hazırlanmış sade bir React Native uygulaması.

## Gereksinimler

- Node.js (Expo SDK 58 ile uyumlu güncel LTS sürümü)
- Telefonunda Expo Go
- Android Studio veya Xcode yalnızca simülatör kullanacaksan

## Kurulum ve çalıştırma

```bash
npm install
npx expo start
```

Terminalde gösterilen QR kodu Expo Go uygulamasıyla okut. Bilgisayar ve telefon aynı ağa bağlı olmalı. Bağlantı kurulamıyorsa `npx expo start --tunnel` komutunu deneyebilirsin.

## Özellikler

- Ana ekranda toplam ve bekleyen bildirim sayıları
- Başlık, açıklama, kategori, galeri/kamera fotoğrafı ve GPS konumuyla bildirim oluşturma
- Konum adresini gösterme; izin veya GPS hatasında açıklayıcı mesaj
- AsyncStorage ile kalıcı bildirim kaydı, fotoğrafları uygulamanın belge klasöründe saklama
- Bildirimleri kategoriye göre filtreleme ve metinle arama
- Fotoğraflı bildirim detayı, haritada konum, paylaşma ve silme onayı
- Durumu Beklemede, İşlemde veya Çözüldü olarak değiştirme
- Kayıtlı bildirimleri kampüs haritasında işaretleme

## Kullanılan teknolojiler

React Native, Expo SDK 58, JavaScript, Expo Router, `expo-image-picker`, `expo-location`, `@react-native-async-storage/async-storage`, `expo-file-system`, `react-native-maps` ve `expo-haptics`.

## Notlar

- Uygulama Expo Go üzerinde çalışacak şekilde hazırlanmıştır; EAS Build veya özel native modül gerektirmez.
- Bildirimler ve fotoğraflar yalnızca cihazda saklanır; sunucuya gönderilmez.
- Harita için internet bağlantısı gerekir. İlk açılışta henüz bildirim yoksa harita Türkiye genelinde açılır.
