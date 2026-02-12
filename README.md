# Shared Backend Utilities

Common helper modules for our backend microservices.

## Installation

```bash
npm install shared-utils
```

---

## API — cacheStore

This package exposes a small in-memory cache utility implemented in `cacheStore.ts`.
It provides a simple TTL + max-size eviction policy and the following exports:

### Types

- `CacheOptions` — configuration for cache operations
  - `maxSize: number` — maximum number of entries before the cache evicts the oldest entry
  - `ttlMs: number` — time-to-live in milliseconds for each cache entry

### Functions

- `cacheSet<T>(key: string, value: T, options: CacheOptions): void`
  - Store `value` under `key`. If cache reached `maxSize` and `key` is new, the oldest entry is evicted.
  - Entry expires automatically after `ttlMs` milliseconds.

- `cacheGet<T>(key: string): T | undefined`
  - Return the value for `key` or `undefined` if the key is missing or expired.

- `cacheDelete(key: string): boolean`
  - Remove `key` from the cache. Returns `true` if an entry was removed.

- `cacheClear(): void`
  - Remove all entries from the cache.

- `cacheHas(key: string): boolean`
  - Return `true` if `key` exists and is not expired; expired entries are removed and `false` is returned.

### Example

```ts
import { cacheSet, cacheGet, CacheOptions } from 'shared-utils';

const opts: CacheOptions = { maxSize: 100, ttlMs: 60_000 };
cacheSet('user:42', { name: 'Alice' }, opts);
const user = cacheGet<{ name: string }>('user:42');
```

### Notes & best practices

- The cache is in-memory and process-scoped — do not rely on it for persistence or across multiple instances.
- `ttlMs` is applied per-entry at the time of `cacheSet`.
- The eviction policy removes the oldest Map key when `maxSize` is exceeded.

## Testing

Unit tests live in `tests/`. Run the test suite with:

```bash
npm test
```
