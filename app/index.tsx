import { router } from 'expo-router';
import { useEffect } from 'react';
import { storage } from '@/lib/storage';

export default function Index() {
  useEffect(() => {
    try {
      const saved = storage.getString('user');
      if (saved) {
        // If user data exists in storage, go straight to mahasiswa
        router.replace('/mahasiswa');
      } else {
        router.replace('/login');
      }
    } catch (e) {
      // Fallback
      router.replace('/login');
    }
  }, []);

  return null;
}
