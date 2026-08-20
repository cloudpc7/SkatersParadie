import { Platform } from "react-native";

const SESSION_KEY = "session";
const PROFILE_SNAPSHOT_KEY = "profileSnapshot";

// DEV-ONLY local encryption key (16 bytes max for MMKV). Replace before production.
const DEV_ENCRYPTION_KEY = "spd-dev-key-16b";

function createMemoryStore() {
  const map = new Map();
  return {
    getString(key) {
      return map.has(key) ? map.get(key) : undefined;
    },
    set(key, value) {
      map.set(key, String(value));
    },
    remove(key) {
      map.delete(key);
    },
  };
}

function createEncryptedMmKv() {
  const { createMMKV } = require("react-native-mmkv");
  return createMMKV({
    id: "skatersparadie-secure",
    encryptionKey: DEV_ENCRYPTION_KEY,
    encryptionType: "AES-256",
  });
}

function createSecureStorage() {
  if (Platform.OS === "web") {
    return createMemoryStore();
  }

  try {
    return createEncryptedMmKv();
  } catch {
    return createMemoryStore();
  }
}

const storage = createSecureStorage();

function writeJson(key, value) {
  storage.set(key, JSON.stringify(value));
}

function readJson(key) {
  const raw = storage.getString(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function removeKey(key) {
  if (typeof storage.remove === "function") {
    storage.remove(key);
    return;
  }
  if (typeof storage.delete === "function") {
    storage.delete(key);
  }
}

export function readSession() {
  return readJson(SESSION_KEY);
}

export function writeSession({ tokens, user }) {
  writeJson(SESSION_KEY, {
    tokens,
    user,
    writtenAt: Date.now(),
  });
}

export function clearSession() {
  removeKey(SESSION_KEY);
}

export function readProfileSnapshot() {
  return readJson(PROFILE_SNAPSHOT_KEY);
}

export function writeProfileSnapshot(profile) {
  writeJson(PROFILE_SNAPSHOT_KEY, {
    ...profile,
    cachedAt: Date.now(),
  });
}

export function clearProfileSnapshot() {
  removeKey(PROFILE_SNAPSHOT_KEY);
}

export function clearAllSecureData() {
  clearSession();
  clearProfileSnapshot();
}
