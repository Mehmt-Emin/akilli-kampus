import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { Button, colors, PageHeading, Panel, Screen, uiStyles } from '../src/ui';
import { useReports } from '../src/ReportsContext';

const categories = ['Temizlik', 'Bakım', 'Güvenlik', 'Aydınlatma', 'Diğer'];

export default function NewReportScreen() {
  const router = useRouter();
  const { addReport } = useReports();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [photoUri, setPhotoUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [gettingLocation, setGettingLocation] = useState(false);
  const [saving, setSaving] = useState(false);

  async function choosePhoto(useCamera) {
    try {
      const permission = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('İzin gerekli', useCamera ? 'Fotoğraf çekmek için kamera izni vermen gerekiyor.' : 'Fotoğraf seçmek için galeri izni vermen gerekiyor.');
        return;
      }
      const result = useCamera
        ? await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.75 })
        : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.75 });
      if (!result.canceled && result.assets?.[0]?.uri) setPhotoUri(result.assets[0].uri);
    } catch {
      Alert.alert('Fotoğraf açılamadı', 'Kamera veya galeri şu anda kullanılamıyor.');
    }
  }

  async function getLocation() {
    setGettingLocation(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Konum izni gerekli', 'Bildirim oluşturmak için uygulama kullanılırken konum izni vermen gerekiyor.');
        return;
      }
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const point = { latitude: current.coords.latitude, longitude: current.coords.longitude };
      setLocation(point);
      try {
        const places = await Location.reverseGeocodeAsync(point);
        const place = places?.[0];
        const line = [place?.name, place?.street, place?.district, place?.city].filter(Boolean).filter((value, index, list) => list.indexOf(value) === index).join(', ');
        setAddress(line || 'Adres bulunamadı');
      } catch {
        setAddress('Adres bulunamadı');
      }
    } catch {
      Alert.alert('Konum alınamadı', 'GPS sinyali alınamadı. Konum servislerini açıp tekrar deneyebilirsin.');
    } finally {
      setGettingLocation(false);
    }
  }

  async function submit() {
    if (!title.trim() || !description.trim() || !photoUri || !location) {
      Alert.alert('Eksik bilgi', 'Başlık, açıklama, fotoğraf ve konum alanlarının tamamı zorunludur.');
      return;
    }
    setSaving(true);
    try {
      const report = await addReport({ title: title.trim(), description: description.trim(), category, photoUri, location, address });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.replace(`/report/${report.id}`);
    } catch {
      Alert.alert('Kaydedilemedi', 'Bildirim kaydedilirken hata oluştu. Fotoğraf için cihazında yeterli alan olduğundan emin ol.');
    } finally {
      setSaving(false);
    }
  }

  return <Screen>
    <PageHeading eyebrow="Yeni kayıt" title="Sorunu bildir" subtitle="Konuyu ve konumu ekle, kampüs ekibiyle paylaş." />
    <View><Text style={uiStyles.fieldLabel}>Başlık *</Text><TextInput value={title} onChangeText={setTitle} placeholder="Örn. Kırık bank" placeholderTextColor="#91A0A7" maxLength={80} style={uiStyles.input} /></View>
    <View><Text style={uiStyles.fieldLabel}>Açıklama *</Text><TextInput value={description} onChangeText={setDescription} placeholder="Sorunu kısaca açıkla…" placeholderTextColor="#91A0A7" multiline textAlignVertical="top" maxLength={800} style={[uiStyles.input, styles.description]} /></View>
    <View><Text style={uiStyles.fieldLabel}>Kategori</Text><View style={styles.chips}>{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.selectedChip]}><Text style={[styles.chipText, category === item && styles.selectedChipText]}>{item}</Text></Pressable>)}</View></View>
    <View><Text style={uiStyles.fieldLabel}>Fotoğraf *</Text><View style={styles.actions}><Button title="Galeriden seç" secondary onPress={() => choosePhoto(false)} style={styles.actionButton} /><Button title="Kamera aç" secondary onPress={() => choosePhoto(true)} style={styles.actionButton} /></View>
      {photoUri ? <Image source={{ uri: photoUri }} style={styles.preview} resizeMode="cover" /> : <Panel style={styles.placeholder}><Text style={styles.placeholderText}>Fotoğraf eklenmedi</Text></Panel>}</View>
    <View><Text style={uiStyles.fieldLabel}>Konum *</Text><Button title={gettingLocation ? 'Konum alınıyor…' : '◎  GPS konumumu al'} onPress={getLocation} disabled={gettingLocation} />
      {location ? <Panel style={styles.locationPanel}><Text style={styles.locationText}>{address || 'Adres aranıyor…'}</Text><Text style={uiStyles.muted}>{location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}</Text></Panel> : <Text style={styles.hint}>Konum izni yalnızca bildirim oluştururken istenir.</Text>}</View>
    <Button title={saving ? 'Kaydediliyor…' : 'Bildirimi kaydet'} onPress={submit} disabled={saving} />
    <Button title="Vazgeç" secondary onPress={() => router.back()} />
  </Screen>;
}

const styles = StyleSheet.create({
  description: { minHeight: 110, paddingTop: 13 }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, chip: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20, backgroundColor: 'white', borderWidth: 1, borderColor: colors.line }, selectedChip: { backgroundColor: colors.tealLight, borderColor: colors.teal }, chipText: { color: colors.muted, fontWeight: '600', fontSize: 13 }, selectedChipText: { color: colors.teal }, actions: { flexDirection: 'row', gap: 10 }, actionButton: { flex: 1 }, preview: { marginTop: 12, height: 210, borderRadius: 16, backgroundColor: colors.line }, placeholder: { marginTop: 12, height: 100, alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed' }, placeholderText: { color: colors.muted, fontSize: 13 }, locationPanel: { marginTop: 10, gap: 4 }, locationText: { color: colors.ink, fontSize: 14, fontWeight: '700' }, hint: { color: colors.muted, fontSize: 12, marginTop: 7 },
});
