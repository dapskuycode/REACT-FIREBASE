// lib/storage.ts
// Safe storage wrapper moved out of `app/` so Expo Router doesn't treat it as a route.
type StorageLike = {
  set: (key: string, value: string) => void;
  getString: (key: string) => string | null;
  remove: (key: string) => void;
};

let storage: StorageLike;

try {
  // Use native MMKV when available (native build).
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { createMMKV } = require('react-native-mmkv');
  storage = createMMKV();
} catch (e) {
  // Fallback to in-memory map for Expo Go / environments without MMKV.
  // This prevents crashes at import time.
  // eslint-disable-next-line no-console
  console.warn('react-native-mmkv not available, using in-memory fallback storage.');
  const map = new Map<string, string>();
  storage = {
    set: (key: string, value: string) => map.set(key, value),
    getString: (key: string) => (map.has(key) ? (map.get(key) as string) : null),
    remove: (key: string) => map.delete(key),
  };
}

export { storage };
