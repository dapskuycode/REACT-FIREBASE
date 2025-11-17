import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs>
      {/* Minimal tab layout so (tabs) route exists for _layout.tsx anchor */}
      <Tabs.Screen name="mahasiswa" options={{ title: 'Data' }} />
    </Tabs>
  );
}
