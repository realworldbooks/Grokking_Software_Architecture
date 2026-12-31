package com.grokkingsoftwarearchitecture.chapter02.section_2_4_4_performance.after;

import java.util.HashMap;
import java.util.Map;

/**
 * Simulates a simple in-memory cache service.
 * * In a real-world, distributed application, you would not use a simple Dictionary like this
 * because each instance of your application would have its own separate cache.
 * * Instead, you would use a dedicated, centralized caching server like Redis or Memcached.
 * A centralized cache is shared by all instances of your application, ensuring that
 * if one instance caches data, all other instances can benefit from it.
 */
public class CacheService {
    private record Entry(Object value, long storedAt, long ttlNanos) {}
    private final Map<String, Entry> store = new HashMap<>();

    /**
     * Attempts to retrieve an item from the cache.
     * * @param key The key of the item to retrieve.
     * @return The cached object if found; otherwise, null.
     */
    public Object get(String key) {
        System.out.println("\n  [CACHE] Checking for key: '" + key + "'...");
        Entry entry = store.get(key);
        if (entry != null && System.nanoTime() - entry.storedAt() < entry.ttlNanos()) {
            System.out.println("  [CACHE] HIT! Returning data immediately. (Simulated time: 5ms)");
            return entry.value();
        }
        // Expired entries are removed on lookup.
        store.remove(key);
        System.out.println("  [CACHE] MISS! Data not found.");
        return null;
    }

    /**
     * Stores an item in the cache.
     * * @param key        The key to store the item under.
     * @param value      The object to store.
     * @param ttlSeconds The Time-To-Live (how long the item should stay in the cache).
     */
    public void set(String key, Object value, int ttlSeconds) {
        System.out.println("  [CACHE] Storing data for key: '" + key + "' (Expires in " + ttlSeconds + "s)");
        // Use elapsed time so wall-clock adjustments do not change the TTL.
        store.put(key, new Entry(value, System.nanoTime(), ttlSeconds * 1_000_000_000L));
    }
}