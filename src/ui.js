import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  ink: '#18313D', muted: '#71818A', teal: '#087E78', tealLight: '#E6F5F2',
  canvas: '#F4F7F7', white: '#FFFFFF', line: '#E3EAEB', amber: '#A66312',
  amberLight: '#FFF3DD', blue: '#3264A8', blueLight: '#EAF1FC', green: '#27724E', greenLight: '#E7F5EC', red: '#A63F3F',
};

export function Screen({ children, scroll = true, style }) {
  const content = scroll ? (
    <ScrollView contentContainerStyle={[styles.content, style]} keyboardShouldPersistTaps="handled">{children}</ScrollView>
  ) : <View style={[styles.content, styles.fill, style]}>{children}</View>;
  return <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>{content}</SafeAreaView>;
}

export function PageHeading({ eyebrow, title, subtitle }) {
  return <View style={styles.heading}>
    {eyebrow ? <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text> : null}
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>;
}

export function Button({ title, onPress, secondary = false, danger = false, disabled = false, style }) {
  return <Pressable disabled={disabled} onPress={onPress} style={({ pressed }) => [
    styles.button, secondary && styles.buttonSecondary, danger && styles.buttonDanger,
    disabled && styles.disabled, pressed && !disabled && styles.pressed, style,
  ]}>
    <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary, danger && styles.buttonTextDanger]}>{title}</Text>
  </Pressable>;
}

export function Panel({ children, style }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

export function StatusBadge({ status }) {
  const tone = status === 'Çözüldü' ? [styles.greenBadge, styles.greenText]
    : status === 'İşlemde' ? [styles.blueBadge, styles.blueText]
      : [styles.amberBadge, styles.amberText];
  return <View style={[styles.badge, tone[0]]}><Text style={[styles.badgeText, tone[1]]}>{status}</Text></View>;
}

export const uiStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  spaceBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  fieldLabel: { color: colors.ink, fontSize: 14, fontWeight: '700', marginBottom: 8 },
  input: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, color: colors.ink, fontSize: 15 },
  section: { marginTop: 22 },
  muted: { color: colors.muted, fontSize: 13, lineHeight: 19 },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 20, paddingBottom: 34, gap: 16 },
  fill: { flex: 1 },
  heading: { gap: 5, marginBottom: 4 },
  eyebrow: { color: colors.teal, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: colors.ink, fontSize: 28, lineHeight: 34, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  button: { minHeight: 50, borderRadius: 15, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  buttonSecondary: { backgroundColor: colors.tealLight }, buttonDanger: { backgroundColor: '#FBECEC' },
  buttonText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  buttonTextSecondary: { color: colors.teal }, buttonTextDanger: { color: colors.red },
  disabled: { opacity: 0.5 }, pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  panel: { backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.line, padding: 16 },
  badge: { alignSelf: 'flex-start', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  badgeText: { fontSize: 11, fontWeight: '800' },
  amberBadge: { backgroundColor: colors.amberLight }, amberText: { color: colors.amber },
  blueBadge: { backgroundColor: colors.blueLight }, blueText: { color: colors.blue },
  greenBadge: { backgroundColor: colors.greenLight }, greenText: { color: colors.green },
});
