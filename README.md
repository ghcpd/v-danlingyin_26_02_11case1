# Shared Backend Utilities

Common helper modules for our backend microservices.

## Installation

```bash
npm install shared-utils
```

## cacheStore Module

A lightweight, in-memory cache implementation with TTL (Time-To-Live) expiration and LRU (Least Recently Used) eviction policy.

### Types

#### CacheOptions

Configuration object for cache behavior.

```typescript
interface CacheOptions {
  maxSize: number;  // Maximum number of items to store in cache
  ttlMs: number;    // Time-to-live in milliseconds for each cached entry
}
```

- **maxSize**: Maximum number of entries allowed in the cache. When the cache reaches this limit and a new unique key is added, the oldest entry is automatically evicted.
- **ttlMs**: Expiration time in milliseconds. Entries are automatically cleaned up when accessed after their TTL expires.

### Functions

#### cacheSet(key, value, options)

Store a value in the cache with the given key and options.

```typescript
export function cacheSet<T>(
  key: string,
  value: T,
  options: CacheOptions
): void
```

**Parameters:**
- `key` (string): Unique identifier for the cache entry
- `value` (T): The value to store (can be any type)
- `options` (CacheOptions): Cache configuration with maxSize and ttlMs

**Behavior:**
- If cache is at maxSize and the key is new, the oldest entry is evicted
- Existing keys are updated with new values and reset TTL
- Returns void

**Example:**
```typescript
const options: CacheOptions = { maxSize: 100, ttlMs: 60000 };
cacheSet('user:123', { name: 'John', age: 30 }, options);
```

#### cacheGet(key)

Retrieve a cached value by key. Returns undefined if the entry is expired or missing.

```typescript
export function cacheGet<T>(key: string): T | undefined
```

**Parameters:**
- `key` (string): The cache key to retrieve

**Returns:**
- The cached value if found and not expired
- `undefined` if the key doesn't exist or the entry has expired

**Behavior:**
- Expired entries are automatically deleted during retrieval
- Type-safe generic return type matching the stored value

**Example:**
```typescript
const user = cacheGet<{ name: string; age: number }>('user:123');
if (user) {
  console.log(user.name);
}
```

#### cacheDelete(key)

Remove a specific key from the cache.

```typescript
export function cacheDelete(key: string): boolean
```

**Parameters:**
- `key` (string): The cache key to delete

**Returns:**
- `true` if the key was found and deleted
- `false` if the key didn't exist

**Example:**
```typescript
const deleted = cacheDelete('user:123');
if (deleted) {
  console.log('Cache entry removed');
}
```

#### cacheClear()

Remove all entries from the cache.

```typescript
export function cacheClear(): void
```

**Behavior:**
- Clears the entire cache store
- Useful for cache invalidation or cleanup

**Example:**
```typescript
cacheClear();
console.log('Cache is now empty');
```

#### cacheHas(key)

Check whether a key exists in the cache and has not expired.

```typescript
export function cacheHas(key: string): boolean
```

**Parameters:**
- `key` (string): The cache key to check

**Returns:**
- `true` if the key exists and is not expired
- `false` if the key doesn't exist or has expired

**Behavior:**
- Automatically deletes and returns false for expired entries
- Different from Map.has() — accounts for TTL expiration

**Example:**
```typescript
if (cacheHas('user:123')) {
  const user = cacheGet('user:123');
  // use user data
}
```

### Usage Example

```typescript
import { cacheSet, cacheGet, cacheHas, cacheClear, CacheOptions } from './cacheStore';

// Configure cache
const cacheConfig: CacheOptions = {
  maxSize: 1000,      // Store up to 1000 items
  ttlMs: 5 * 60 * 1000 // 5-minute expiration
};

// Store user data
cacheSet('user:123', { id: 123, name: 'Alice', email: 'alice@example.com' }, cacheConfig);

// Retrieve user data
if (cacheHas('user:123')) {
  const user = cacheGet<{ id: number; name: string; email: string }>('user:123');
  console.log(user);
}

// Delete specific entry
cacheDelete('user:123');

// Clear entire cache
cacheClear();
```

### Best Practices

- **Choose maxSize carefully**: Consider memory constraints and your data access patterns. Larger caches improve hit rates but consume more memory.
- **Set appropriate TTL**: Use shorter TTLs for frequently-changing data, longer TTLs for stable data. Values are in milliseconds.
- **Check existence before access**: Use `cacheHas()` to verify a key exists before calling `cacheGet()` for better code clarity.
- **Handle undefined returns**: Always check for undefined returns from `cacheGet()` in production code.
- **Cache invalidation**: Use `cacheDelete()` when underlying data is updated, or `cacheClear()` for full cache resets.

### Implementation Notes

- **Eviction Policy**: When cache reaches maxSize, the oldest (first inserted) entry is evicted using FIFO order.
- **Expiration Handling**: TTL expiration is lazily evaluated — expired entries are only cleaned up when accessed.
- **Singleton Store**: The cache uses a module-level Map as a global store. All calls share the same cache instance.
- **Type Safety**: All functions are generic and preserve TypeScript type information for stored values.
