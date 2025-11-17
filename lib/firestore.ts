// lib/firestore.ts
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '@/firebase';

interface Mahasiswa {
  id: string;
  nim: string;
  nama: string;
}

// tambah data mahasiswa
export const addMahasiswa = async (nim: string, nama: string) => {
  await addDoc(collection(db, 'mahasiswa'), {
    nim,
    nama,
  });
};

// ambil semua data mahasiswa
export const getMahasiswa = async (): Promise<Mahasiswa[]> => {
  try {
    const snapshot = await getDocs(collection(db, 'mahasiswa'));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Mahasiswa[];
  } catch (err) {
    console.error('getMahasiswa error:', err);
    throw err;
  }
};
