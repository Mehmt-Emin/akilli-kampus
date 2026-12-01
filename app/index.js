import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, colors, PageHeading, Panel, Screen, StatusBadge } from '../src/ui';
import { useReports } from '../src/ReportsContext';

export default function HomeScreen() {
  const router = useRouter();
  const { reports, loaded } = useReports();
  const pending = reports.filter((report) => report.status === 'Beklemede').length;
  const recent = reports.slice(0, 2);

  return <Screen>
    <View style={styles.brand}><View style={styles.logo}><Text style={styles.logoText}>AK</Text></View><Text style={styles.brandName}>AKILLI KAMPÜS</Text></View>
    <PageHeading eyebrow="Kampüsünü birlikte iyileştirelim" title="Sorunları bildir, değişimi başlat." subtitle="Kampüsteki ihtiyaçları fotoğraf ve konumla kolayca paylaş." />
    <View style={styles.stats}>
      <Panel style={styles.stat}><Text style={styles.statNumber}>{loaded ? reports.length : '—'}</Text><Text style={styles.statLabel}>Toplam bildirim</Text></Panel>
      <Panel style={styles.stat}><Text style={[styles.statNumber, { color: colors.amber }]}>{loaded ? pending : '—'}</Text><Text style={styles.statLabel}>Bekleyen</Text></Panel>
    </View>
    <Button title="＋  Yeni bildirim oluştur" onPress={() => router.push('/new')} />
    <View style={styles.quickLinks}>
      <Button title="Bildirimleri gör" secondary onPress={() => router.push('/reports')} style={styles.halfButton} />
      <Button title="Haritayı aç" secondary onPress={() => router.push('/map')} style={styles.halfButton} />
    </View>
    <View style={styles.sectionTitle}><Text style={styles.sectionHeading}>Son bildirimler</Text><Pressable onPress={() => router.push('/reports')}><Text style={styles.link}>Tümünü gör</Text></Pressable></View>
    {!loaded ? <Panel><Text style={styles.emptyText}>Kayıtlar yükleniyor…</Text></Panel>
      : recent.length === 0 ? <Panel><Text style={styles.emptyTitle}>Henüz bildirim yok</Text><Text style={styles.emptyText}>İlk bildirimi ekleyerek kampüsüne katkıda bulun.</Text></Panel>
        : recent.map((report) => <Pressable key={report.id} onPress={() => router.push(`/report/${report.id}`)} style={styles.recentCard}>
          <View style={styles.recentCopy}><Text numberOfLines={1} style={styles.recentTitle}>{report.title}</Text><Text style={styles.recentMeta}>{report.category} · {new Date(report.createdAt).toLocaleDateString('tr-TR')}</Text></View><StatusBadge status={report.status} />
        </Pressable>)}
  </Screen>;
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 7 }, logo: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' }, logoText: { color: 'white', fontWeight: '900', fontSize: 11 }, brandName: { fontSize: 11, letterSpacing: 1.1, color: colors.teal, fontWeight: '900' },
  stats: { flexDirection: 'row', gap: 12 }, stat: { flex: 1, minHeight: 98, justifyContent: 'center', gap: 4 }, statNumber: { fontSize: 30, fontWeight: '800', color: colors.ink }, statLabel: { color: colors.muted, fontSize: 12 },
  quickLinks: { flexDirection: 'row', gap: 10 }, halfButton: { flex: 1 }, sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }, sectionHeading: { color: colors.ink, fontWeight: '800', fontSize: 17 }, link: { color: colors.teal, fontWeight: '700', fontSize: 13 },
  recentCard: { backgroundColor: 'white', borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }, recentCopy: { flex: 1, gap: 5 }, recentTitle: { color: colors.ink, fontWeight: '700', fontSize: 14 }, recentMeta: { color: colors.muted, fontSize: 12 }, emptyTitle: { fontSize: 15, color: colors.ink, fontWeight: '700' }, emptyText: { color: colors.muted, fontSize: 13, lineHeight: 19 },
});
