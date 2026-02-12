# Shared Backend Utilities

Common helper modules for our backend microservices.

This package provides a simple in-memory cache utility implemented in `cacheStore.ts`.

## Installation

```bash
npm install shared-utils
```

## cacheStore API

Located in `cacheStore.ts`. Exports a small set of functions and an options interface to manage an in-memory cache.

### CacheOptions

Interface: `CacheOptions`
- `maxSize: number` — maximum number of entries the store will keep. When the limit is reached and a new key is inserted, the oldest stored key (in insertion order) is evicted.
- `ttlMs: number` — time-to-live for each entry, in milliseconds. Each stored item will expire after `ttlMs` from the time it was set.

### Functions

- `cacheSet<T>(key: string, value: T, options: CacheOptions): void` — Store a value under `key`. If the store has reached `maxSize` and the key is new, the oldest item is removed. The item will expire after `ttlMs` milliseconds.

- `cacheGet<T>(key: string): T | undefined` — Retrieve a value by key. Returns `undefined` if the key does not exist or has expired. Expired entries are removed on access.

- `cacheDelete(key: string): boolean` — Remove a key from the cache. Returns `true` if an entry was removed.

- `cacheClear(): void` — Remove all entries from the cache.

- `cacheHas(key: string): boolean` — Return `true` if a non-expired entry exists for `key`, otherwise `false`. Expired entries are removed during the check.

### Behavioural notes

- Eviction policy: FIFO based on insertion order (the oldest key is evicted when `maxSize` is reached).
- TTL: Per-entry TTL is applied at the time of `cacheSet`. Expired entries are lazily removed on access (`cacheGet`) and existence check (`cacheHas`).
- Concurrency & persistence: This is an in-memory cache and is not persistent across process restarts and not synchronized across multiple processes.

### Usage example

```ts
import { cacheSet, cacheGet, cacheHas, cacheDelete, cacheClear } from './cacheStore';

const opts = { maxSize: 100, ttlMs: 5000 };

cacheSet('user:1', { id: 1, name: 'Alice' }, opts);

if (cacheHas('user:1')) {
  const user = cacheGet<{ id: number; name: string }>('user:1');
  console.log(user?.name);
}

// Remove a key
cacheDelete('user:1');

// Clear all entries
cacheClear();
```

### Recommended defaults

For many use-cases start with: `maxSize: 1000`, `ttlMs: 60_000` (1 minute). Tune these according to memory constraints and access patterns.

## Source

See `cacheStore.ts` for implementation details and exported types.
