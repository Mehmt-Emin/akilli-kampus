import { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, colors, PageHeading, Panel, Screen, StatusBadge, uiStyles } from '../src/ui';
import { useReports } from '../src/ReportsContext';

const categories = ['Tümü', 'Temizlik', 'Bakım', 'Güvenlik', 'Aydınlatma', 'Diğer'];

export default function ReportsScreen() {
  const router = useRouter();
  const { reports, loaded } = useReports();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tümü');
  const visible = useMemo(() => reports.filter((report) => {
    const matchesCategory = category === 'Tümü' || report.category === category;
    const text = `${report.title} ${report.description} ${report.address}`.toLocaleLowerCase('tr-TR');
    return matchesCategory && text.includes(query.trim().toLocaleLowerCase('tr-TR'));
  }), [reports, category, query]);

  return <Screen>
    <PageHeading eyebrow="Kampüs kayıtları" title="Bildirimler" subtitle={`${loaded ? reports.length : '…'} kayıt · ara ve kategoriye göre filtrele`} />
    <TextInput value={query} onChangeText={setQuery} placeholder="Başlık veya açıklama ara" placeholderTextColor="#91A0A7" style={uiStyles.input} />
    <View style={styles.filters}>{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.filter, category === item && styles.activeFilter]}><Text style={[styles.filterText, category === item && styles.activeFilterText]}>{item}</Text></Pressable>)}</View>
    {!loaded ? <Panel><Text style={uiStyles.muted}>Kayıtlar yükleniyor…</Text></Panel>
      : visible.length === 0 ? <Panel style={styles.empty}><Text style={styles.emptyTitle}>{reports.length ? 'Sonuç bulunamadı' : 'Henüz bildirim yok'}</Text><Text style={uiStyles.muted}>Arama veya kategori seçimini değiştirebilirsin.</Text>{!reports.length && <Button title="İlk bildirimi oluştur" onPress={() => router.push('/new')} />}</Panel>
        : visible.map((report) => <Pressable key={report.id} style={styles.card} onPress={() => router.push(`/report/${report.id}`)}>
          <Image source={{ uri: report.photoUri }} style={styles.photo} />
          <View style={styles.copy}><View style={styles.topLine}><Text style={styles.title} numberOfLines={1}>{report.title}</Text><StatusBadge status={report.status} /></View><Text numberOfLines={2} style={styles.description}>{report.description}</Text><Text numberOfLines={1} style={styles.meta}>{report.category} · {new Date(report.createdAt).toLocaleDateString('tr-TR')} · {report.address || 'Adres yok'}</Text></View>
        </Pressable>)}
  </Screen>;
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, filter: { backgroundColor: 'white', borderWidth: 1, borderColor: colors.line, borderRadius: 18, paddingHorizontal: 11, paddingVertical: 8 }, activeFilter: { backgroundColor: colors.teal, borderColor: colors.teal }, filterText: { color: colors.muted, fontWeight: '700', fontSize: 12 }, activeFilterText: { color: 'white' },
  card: { flexDirection: 'row', gap: 12, padding: 11, backgroundColor: 'white', borderRadius: 17, borderWidth: 1, borderColor: colors.line }, photo: { width: 76, height: 76, borderRadius: 12, backgroundColor: colors.canvas }, copy: { flex: 1, justifyContent: 'center', gap: 5 }, topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 }, title: { flex: 1, color: colors.ink, fontSize: 14, fontWeight: '800' }, description: { color: colors.muted, fontSize: 12, lineHeight: 17 }, meta: { color: colors.muted, fontSize: 10 }, empty: { gap: 11 }, emptyTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
});
