<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Database\Eloquent\Collection;

class CacheService
{
    /**
     * Cache TTL constants
     */
    const CACHE_TTL_ACTIVE = 3600; // 1 hour for active content
    const CACHE_TTL_STATIC = 86400; // 24 hours for static content
    const CACHE_TTL_SHORT = 300; // 5 minutes for frequently changing content

    /**
     * Cache query results with appropriate TTL
     */
    public static function remember(string $key, int $ttl, callable $callback)
    {
        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Cache active content (1 hour TTL)
     */
    public static function rememberActive(string $key, callable $callback)
    {
        return self::remember($key, self::CACHE_TTL_ACTIVE, $callback);
    }

    /**
     * Cache static content (24 hours TTL)
     */
    public static function rememberStatic(string $key, callable $callback)
    {
        return self::remember($key, self::CACHE_TTL_STATIC, $callback);
    }

    /**
     * Cache short-lived content (5 minutes TTL)
     */
    public static function rememberShort(string $key, callable $callback)
    {
        return self::remember($key, self::CACHE_TTL_SHORT, $callback);
    }

    /**
     * Clear cache by pattern
     */
    public static function clearByPattern(string $pattern)
    {
        $store = Cache::getStore();
        
        if (method_exists($store, 'getRedis')) {
            // Redis store
            $keys = $store->getRedis()->keys($pattern);
            if (!empty($keys)) {
                $store->getRedis()->del($keys);
            }
        } else {
            // For non-Redis stores, clear all cache
            Cache::flush();
        }
    }

    /**
     * Clear all model-related caches
     */
    public static function clearModelCache(string $modelName)
    {
        $patterns = [
            "{$modelName}_*",
            "api_{$modelName}_*",
            "home_{$modelName}_*"
        ];

        foreach ($patterns as $pattern) {
            self::clearByPattern($pattern);
        }
    }

    /**
     * Get cache statistics
     */
    public static function getStats(): array
    {
        $store = Cache::getStore();
        
        if (method_exists($store, 'getRedis')) {
            // Redis store
            $redis = $store->getRedis();
            $info = $redis->info();
            
            return [
                'used_memory' => $info['used_memory_human'] ?? 'N/A',
                'connected_clients' => $info['connected_clients'] ?? 'N/A',
                'total_commands_processed' => $info['total_commands_processed'] ?? 'N/A',
                'keyspace_hits' => $info['keyspace_hits'] ?? 'N/A',
                'keyspace_misses' => $info['keyspace_misses'] ?? 'N/A',
            ];
        } else {
            // For non-Redis stores, return basic info
            return [
                'store_type' => get_class($store),
                'message' => 'Statistics not available for this cache store type'
            ];
        }
    }
}
