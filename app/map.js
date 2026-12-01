import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { Button, colors, PageHeading, Screen, uiStyles } from '../src/ui';
import { useReports } from '../src/ReportsContext';

export default function MapScreen() {
  const router = useRouter();
  const { reports, loaded } = useReports();
  const located = reports.filter((report) => report.location?.latitude && report.location?.longitude);
  const region = useMemo(() => {
    if (!located.length) return { latitude: 39.9334, longitude: 32.8597, latitudeDelta: 0.08, longitudeDelta: 0.08 };
    const latitude = located.reduce((sum, item) => sum + item.location.latitude, 0) / located.length;
    const longitude = located.reduce((sum, item) => sum + item.location.longitude, 0) / located.length;
    return { latitude, longitude, latitudeDelta: 0.045, longitudeDelta: 0.045 };
  }, [reports]);

  return <Screen scroll={false} style={styles.screen}>
    <PageHeading eyebrow="Kampüs görünümü" title="Bildirim haritası" subtitle={loaded ? `${located.length} konum işaretlendi` : 'Kayıtlar yükleniyor…'} />
    <View style={styles.mapWrap}><MapView style={StyleSheet.absoluteFill} initialRegion={region}>
      {located.map((report) => <Marker key={report.id} coordinate={report.location} title={report.title} description={`${report.category} · ${report.status}`} onCalloutPress={() => router.push(`/report/${report.id}`)} pinColor={report.status === 'Çözüldü' ? '#27724E' : report.status === 'İşlemde' ? '#3264A8' : '#D8912B'} />)}
    </MapView>
      {!located.length && <View pointerEvents="none" style={styles.emptyOverlay}><Text style={styles.emptyTitle}>{loaded ? 'Henüz harita işareti yok' : 'Harita hazırlanıyor…'}</Text><Text style={styles.emptyText}>Konum eklenmiş bildirimler burada görünür.</Text></View>}
    </View>
    <Button title="＋  Yeni bildirim" onPress={() => router.push('/new')} />
    <Button title="Bildirim listesi" secondary onPress={() => router.push('/reports')} />
  </Screen>;
}

const styles = StyleSheet.create({ screen: { flex: 1 }, mapWrap: { flex: 1, minHeight: 260, borderRadius: 18, overflow: 'hidden', backgroundColor: '#E8F0EF', borderWidth: 1, borderColor: colors.line }, emptyOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.82)', padding: 24 }, emptyTitle: { color: colors.ink, fontWeight: '800', fontSize: 16, textAlign: 'center' }, emptyText: { ...uiStyles.muted, textAlign: 'center', marginTop: 5 } });
