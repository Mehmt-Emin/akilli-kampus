import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ReportsProvider } from '../src/ReportsContext';

export default function RootLayout() {
  return (
    <ReportsProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
    </ReportsProvider>
  );
}
