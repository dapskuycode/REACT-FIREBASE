// Import Firebase core
import { initializeApp } from "firebase/app";

// Import Auth & Firestore
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAfV4j_LYxiWuaTvTjzpDpM00VByJfagfQ",
  authDomain: "pbp-firebaselocalstorage.firebaseapp.com",
  projectId: "pbp-firebaselocalstorage",
  storageBucket: "pbp-firebaselocalstorage.firebasestorage.app",
  messagingSenderId: "498872775248",
  appId: "1:498872775248:web:644b68c924fd6b55979755"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Try to initialize Auth with React Native persistence (AsyncStorage)
// If @react-native-async-storage/async-storage is not installed (Expo Go),
// fall back to memory persistence via getAuth.
let auth;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { initializeAuth } = require('firebase/auth');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { getReactNativePersistence } = require('firebase/auth/react-native');

  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (e) {
  // If anything fails, fall back to web-style getAuth (memory persistence)
  // and warn so developer knows to install AsyncStorage for persistent auth.
  // eslint-disable-next-line no-console
  console.warn('AsyncStorage for Firebase Auth not available — auth state will not persist across sessions. To persist, install @react-native-async-storage/async-storage and rebuild/native dev client.');
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);
