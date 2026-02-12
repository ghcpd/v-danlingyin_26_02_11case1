// cacheStore.ts

export interface CacheOptions {
  maxSize: number;
  ttlMs: number;
}

type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

const store = new Map<string, CacheEntry<unknown>>();

/**
 * Store a value in the cache with a given key.
 */
export function cacheSet<T>(
  key: string,
  value: T,
  options: CacheOptions
): void {
  if (store.size >= options.maxSize && !store.has(key)) {
    const oldest = store.keys().next().value;
    if (oldest !== undefined) {
      store.delete(oldest);
    }
  }
  store.set(key, {
    value,
    expiresAt: Date.now() + options.ttlMs,
  });
}

/**
 * Retrieve a cached value by key, returns undefined if expired or missing.
 */
export function cacheGet<T>(key: string): T | undefined {
  const entry = store.get(key);
  if (!entry) return undefined;

  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return undefined;
  }

  return entry.value as T;
}

/**
 * Remove a specific key from the cache.
 */
export function cacheDelete(key: string): boolean {
  return store.delete(key);
}

/**
 * Clear all entries from the cache.
 */
export function cacheClear(): void {
  store.clear();
}

/**
 * Check whether a key exists and is not expired.
 */
export function cacheHas(key: string): boolean {
  const entry = store.get(key);
  if (!entry) return false;

  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return false;
  }

  return true;
}
