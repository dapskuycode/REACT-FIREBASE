import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, FlatList, ActivityIndicator, RefreshControl, Pressable } from 'react-native';
import { getMahasiswa } from '@/lib/firestore';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const firebaseModule = require('../firebase');
const auth = firebaseModule?.auth;

interface Mahasiswa {
  id: string;
  nim: string;
  nama: string;
}

export default function MahasiswaScreen() {
  const [data, setData] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await getMahasiswa();
      setData(result);
    } catch (e: any) {
      console.error(e);
      setError(e?.message ?? 'Gagal mengambil data mahasiswa. Periksa rules Firestore.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Data Mahasiswa</ThemedText>

      <View style={{ marginTop: 8, marginBottom: 8 }}>
        <ThemedText type="default">Akun: {auth?.currentUser ? `${auth.currentUser.email ?? auth.currentUser.uid}` : 'not authenticated'}</ThemedText>
      </View>

      <View style={styles.metaRow}>
        <ThemedText type="subtitle">Jumlah: {data.length}</ThemedText>
        {loading && <ActivityIndicator style={{ marginLeft: 8 }} />}
      </View>

      {!!error && (
        <View style={styles.errorBox}>
          <ThemedText type="default" style={styles.errorText}>{error}</ThemedText>
        </View>
      )}

      <Pressable style={{ marginBottom: 8 }} onPress={() => { fetchData(); console.log('manual refresh'); }}>
        <ThemedText type="link">Refresh & Log</ThemedText>
      </Pressable>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchData} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <ThemedText type="default">Belum ada data mahasiswa.</ThemedText>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>{item.nim}</ThemedText>
            <ThemedText type="default" style={styles.cardSubtitle}>{item.nama}</ThemedText>
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  errorBox: {
    backgroundColor: '#ffeeee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  errorText: {
    color: 'red',
  },
  separator: {
    height: 12,
  },
  empty: {
    padding: 20,
    alignItems: 'center',
  },
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#ffffff10',
  },
  cardTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
});