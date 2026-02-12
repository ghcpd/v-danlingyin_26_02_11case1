# Cache Store Utility

A simple, in-memory cache store utility for TypeScript/JavaScript applications. This module provides a lightweight caching solution with TTL (time-to-live) support and automatic size management. The implementation is in `cacheStore.ts`.

## Features

- **TTL Support**: Set expiration times for cached entries
- **Size Management**: Automatic eviction of oldest entries when cache reaches maximum size
- **TypeScript Support**: Full type safety with generics
- **Simple API**: Easy-to-use functions for cache operations

## Installation

```bash
npm install cache-store-doc-audit
```

## Usage

```typescript
import { cacheSet, cacheGet, cacheHas, cacheDelete, cacheClear, CacheOptions } from './cacheStore';

// Configure cache options
const options: CacheOptions = {
  maxSize: 100,    // Maximum number of entries
  ttlMs: 300000    // 5 minutes TTL
};

// Store a value
cacheSet('user:123', { name: 'John', age: 30 }, options);

// Retrieve a value
const user = cacheGet<{ name: string; age: number }>('user:123');
console.log(user); // { name: 'John', age: 30 }

// Check if key exists
if (cacheHas('user:123')) {
  console.log('User exists in cache');
}

// Delete a specific entry
cacheDelete('user:123');

// Clear all entries
cacheClear();
```

## API Reference

### Interfaces

#### `CacheOptions`

Configuration options for cache operations.

```typescript
interface CacheOptions {
  maxSize: number;  // Maximum number of cache entries
  ttlMs: number;    // Time-to-live in milliseconds
}
```

### Functions

#### `cacheSet<T>(key: string, value: T, options: CacheOptions): void`

Stores a value in the cache with the specified key and options.

- **Parameters:**
  - `key`: Unique string identifier for the cache entry
  - `value`: The value to cache (generic type T)
  - `options`: Cache configuration options
- **Behavior:** If cache is at max size, evicts the oldest entry before adding new one

#### `cacheGet<T>(key: string): T | undefined`

Retrieves a cached value by key.

- **Parameters:**
  - `key`: The cache key to look up
- **Returns:** The cached value if it exists and hasn't expired, otherwise `undefined`
- **Behavior:** Automatically removes expired entries

#### `cacheDelete(key: string): boolean`

Removes a specific entry from the cache.

- **Parameters:**
  - `key`: The cache key to delete
- **Returns:** `true` if the key existed and was deleted, `false` otherwise

#### `cacheClear(): void`

Removes all entries from the cache.

#### `cacheHas(key: string): boolean`

Checks if a key exists in the cache and is not expired.

- **Parameters:**
  - `key`: The cache key to check
- **Returns:** `true` if the key exists and is valid, `false` otherwise
- **Behavior:** Automatically removes expired entries

## Testing

Run the test suite:

```bash
npm test
```

Tests are written using Vitest and cover all cache operations including TTL expiration and size limits.
