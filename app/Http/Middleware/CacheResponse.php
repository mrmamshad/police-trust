<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\HttpFoundation\Response;

class CacheResponse
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next, int $ttl = 300): Response
    {
        // Skip caching for authenticated users
        if ($request->user()) {
            return $next($request);
        }

        // Skip caching for POST, PUT, DELETE requests
        if (!in_array($request->method(), ['GET', 'HEAD'])) {
            return $next($request);
        }

        // Skip caching for admin routes
        if ($request->is('admin/*')) {
            return $next($request);
        }

        // Generate cache key based on request
        $cacheKey = 'response_' . md5($request->fullUrl());

        // Try to get cached response
        $cachedResponse = Cache::get($cacheKey);
        if ($cachedResponse) {
            return response($cachedResponse['content'])
                ->withHeaders($cachedResponse['headers']);
        }

        // Process the request
        $response = $next($request);

        // Only cache successful responses
        if ($response->getStatusCode() === 200) {
            $content = $response->getContent();
            $headers = $response->headers->all();

            // Cache the response
            Cache::put($cacheKey, [
                'content' => $content,
                'headers' => $headers,
            ], $ttl);

            // Add cache headers to response
            $response->headers->set('Cache-Control', "public, max-age={$ttl}");
            $response->headers->set('X-Cache-Status', 'MISS');
        }

        return $response;
    }
}
