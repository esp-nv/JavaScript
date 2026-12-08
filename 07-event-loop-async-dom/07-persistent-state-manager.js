class StorageManager {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }

  set(key, value, ttlMs = null) {
    try {
      const record = {
        value,
        expiresAt: ttlMs !== null ? Date.now() + ttlMs : null,
      };
      this.storage.setItem(key, JSON.stringify(record));
      return true;
    } catch (error) {
      console.error(`Storage write error for "${key}":`, error.message);
      return false;
    }
  }

  get(key) {
    try {
      const raw = this.storage.getItem(key);
      if (raw === null) return null;

      const record = JSON.parse(raw);

      if (record.expiresAt !== null && Date.now() > record.expiresAt) {
        this.remove(key);
        return null;
      }

      return record.value;
    } catch (error) {
      console.error(`Storage read error for "${key}":`, error.message);
      this.remove(key);
      return null;
    }
  }

  remove(key) {
    this.storage?.removeItem(key);
  }
}

// Примерно използване:
const mockStorage = new Map();
const inMemoryAdapter = {
  getItem: (k) => mockStorage.get(k) ?? null,
  setItem: (k, v) => mockStorage.set(k, v),
  removeItem: (k) => mockStorage.delete(k),
};

const state = new StorageManager(inMemoryAdapter);
state.set("theme", "dark", 60_000);
console.log(state.get("theme")); // "dark"
