// app/storage.ts
// Create a safe storage wrapper that uses react-native-mmkv when available,
// and falls back to an in-memory Map when running in environments without
// the native MMKV module (for example Expo Go). This prevents a hard crash
// at import time when the native module isn't installed.

type StorageLike = {
  set: (key: string, value: string) => void;
  getString: (key: string) => string | null;
  remove: (key: string) => void;
};

let storage: StorageLike;

try {
  // Attempt to create MMKV instance (native). This may throw in Expo Go.
  // Import is dynamic to avoid bundler issues in environments without the
  // native module present during development.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { createMMKV } = require('react-native-mmkv');
  storage = createMMKV();
} catch (e) {
  // Fallback: simple in-memory Map. Not persistent across app restarts,
  // but prevents the app from crashing on devices that don't have MMKV.
  console.warn('react-native-mmkv not available, using in-memory fallback storage.');
  const map = new Map<string, string>();
  storage = {
    set: (key: string, value: string) => map.set(key, value),
    getString: (key: string) => (map.has(key) ? (map.get(key) as string) : null),
    remove: (key: string) => map.delete(key),
  };
}

export { storage };

// Optional: log saved user for debugging. Comment out remove in production.
const savedUser = storage.getString('user');
if (savedUser) {
  try {
    const user = JSON.parse(savedUser);
    console.log('User masih login:', user.email);
  } catch {}
}

// NOTE: during development you may want to clear saved user; uncomment if needed
// storage.remove('user');
