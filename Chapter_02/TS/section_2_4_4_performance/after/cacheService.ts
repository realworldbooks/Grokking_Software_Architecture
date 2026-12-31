/**
 * Simulates a simple in-memory cache service.
 * ARCHITECTURAL NOTE: In a real-world, distributed application, you would
 * use a dedicated, centralized caching server like Redis or Memcached
 * rather than a local Map. This ensures that if one instance of your
 * app caches data, all other instances can benefit from it.
 */
class CacheService<T> {
  // Each entry records its expiration deadline using the monotonic clock.
  #store = new Map<string, { value: T; expiresAt: number }>();

  /**
   * Attempts to retrieve an item from the cache.
   * @param key - The key used to locate the cached entry.
   * @returns The cached object if found; otherwise, null.
   */
  get(key: string) {
    console.log(`\n  [CACHE] Checking for key: '${key}'...`);

    const entry = this.#store.get(key);
    if (entry && performance.now() < entry.expiresAt) {
      console.log("  [CACHE] HIT! Returning data immediately. (Simulated time: <1ms)");
      return entry.value;
    }

    // Expired entries are removed on lookup.
    this.#store.delete(key);
    console.log("  [CACHE] MISS! Data not found.");
    return null;
  }

  /**
   * Stores an item in the cache.
   * @param key - The key used to locate the cached entry.
   * @param value - The value to cache.
   * @param ttlSeconds - How long the entry should remain valid, in seconds.
   */
  set(key: string, value: T, ttlSeconds: number) {
    console.log(`  [CACHE] Storing data for key: '${key}' (Expires in ${ttlSeconds}s)`);
    // TTL measures elapsed time. The monotonic clock keeps wall-clock adjustments
    // from changing when an entry expires.
    // In a real cache like Redis, the TTL would be handled automatically.
    this.#store.set(key, { value, expiresAt: performance.now() + ttlSeconds * 1000 });
  }
}

export default CacheService;
