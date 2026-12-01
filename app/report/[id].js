import { useEffect, useMemo } from 'react';
import { Alert, Image, Share, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, colors, PageHeading, Panel, Screen, StatusBadge, uiStyles } from '../../src/ui';
import { useReports } from '../../src/ReportsContext';

const statuses = ['Beklemede', 'İşlemde', 'Çözüldü'];

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { reports, loaded, updateReport, deleteReport } = useReports();
  const report = useMemo(() => reports.find((item) => item.id === id), [reports, id]);

  useEffect(() => {
    if (loaded && !report) router.replace('/reports');
  }, [loaded, report, router]);

  if (!report) return <Screen><Text style={uiStyles.muted}>Bildirim açılıyor…</Text></Screen>;

  async function changeStatus(status) {
    await updateReport(report.id, { status });
    Haptics.selectionAsync().catch(() => {});
  }

  async function shareReport() {
    const text = `${report.title}\n${report.description}\nKategori: ${report.category}\nDurum: ${report.status}\nKonum: ${report.address || `${report.location.latitude}, ${report.location.longitude}`}\n${new Date(report.createdAt).toLocaleString('tr-TR')}`;
    await Share.share({ title: report.title, message: text });
  }

  function confirmDelete() {
    Alert.alert('Bildirimi sil?', 'Bu kayıt ve uygulama içindeki fotoğrafı silinecek.', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => { await deleteReport(report.id); router.replace('/reports'); } },
    ]);
  }

  return <Screen>
    <PageHeading eyebrow={report.category} title={report.title} subtitle={`${new Date(report.createdAt).toLocaleString('tr-TR')} · ${report.address || 'Adres bulunamadı'}`} />
    <Image source={{ uri: report.photoUri }} style={styles.photo} resizeMode="cover" />
    <Panel style={styles.descriptionPanel}><View style={styles.statusRow}><Text style={styles.label}>Durum</Text><StatusBadge status={report.status} /></View><Text style={styles.description}>{report.description}</Text><Text style={uiStyles.muted}>{report.location.latitude.toFixed(5)}, {report.location.longitude.toFixed(5)}</Text></Panel>
    <View><Text style={styles.sectionTitle}>Durumu güncelle</Text><View style={styles.statusOptions}>{statuses.map((status) => <Button key={status} title={status} secondary={status !== report.status} onPress={() => changeStatus(status)} style={styles.statusButton} />)}</View></View>
    <View><Text style={styles.sectionTitle}>Konum</Text><View style={styles.map}><MapView style={StyleSheet.absoluteFill} initialRegion={{ ...report.location, latitudeDelta: 0.008, longitudeDelta: 0.008 }}>
      <Marker coordinate={report.location} title={report.title} description={report.address} />
    </MapView></View></View>
    <Button title="Paylaş" secondary onPress={shareReport} />
    <Button title="Bildirimi sil" danger onPress={confirmDelete} />
    <Button title="Bildirimlere dön" secondary onPress={() => router.replace('/reports')} />
  </Screen>;
}

const styles = StyleSheet.create({ photo: { height: 230, width: '100%', borderRadius: 18, backgroundColor: colors.line }, descriptionPanel: { gap: 12 }, statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, label: { fontWeight: '800', color: colors.ink }, description: { color: colors.ink, fontSize: 15, lineHeight: 22 }, sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: '800', marginBottom: 10 }, statusOptions: { flexDirection: 'row', gap: 8 }, statusButton: { flex: 1, paddingHorizontal: 7 }, map: { height: 210, borderRadius: 18, overflow: 'hidden', backgroundColor: '#E8F0EF' } });
