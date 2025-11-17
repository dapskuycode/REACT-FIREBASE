import React, { useState } from 'react';
import { StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
// Use require to import the JS firebase module and cast its `auth` export to the proper type
// so TypeScript doesn't complain about implicit `any`.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const firebaseModule = require('../firebase');
import type { Auth } from 'firebase/auth';
const authObj = (firebaseModule && firebaseModule.auth) as unknown as Auth;
import { signInWithEmailAndPassword } from 'firebase/auth';
import { storage } from '@/lib/storage';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSuccess = (userData: { uid: string; email: string | null; displayName: string | null }) => {
    storage.set('user', JSON.stringify(userData));
    // Replace so user cannot go back to login with back button
    router.replace('/mahasiswa');
  };

  const handleLogin = async () => {
    setError('');
    if (!email || !pass) {
      setError('Silakan isi email dan password.');
      return;
    }

    setLoading(true);

    try {
      // Development bypass: username 'dappa' and password '123'
      if (email === 'dappa' && pass === '123') {
        handleSuccess({ uid: 'dev-dappa', email: 'dappa', displayName: 'Dappa Dev' });
        return;
      }

  const res = await signInWithEmailAndPassword(authObj, email, pass);
      handleSuccess({ uid: res.user.uid, email: res.user.email, displayName: res.user.displayName });
    } catch (e: any) {
      setError(e?.message ?? 'Gagal melakukan login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Masuk</ThemedText>

      <ThemedText type="subtitle">Email</ThemedText>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="contoh@domain.com atau 'dappa'"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        placeholderTextColor="#999"
      />

      <ThemedText type="subtitle">Password</ThemedText>
      <TextInput
        value={pass}
        onChangeText={setPass}
        placeholder="********"
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#999"
      />

      <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <ThemedText type="defaultSemiBold" style={styles.buttonText}>Login</ThemedText>}
      </Pressable>

      {!!error && <ThemedText type="default" style={styles.error}>{error}</ThemedText>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    color: '#fff',
  },
  button: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginTop: 12,
  },
});