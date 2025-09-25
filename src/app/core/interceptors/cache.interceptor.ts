import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CacheService } from '../services/cache.service';

@Injectable()
export class CacheInterceptor implements HttpInterceptor {

  constructor(private cache: CacheService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Only cache GET requests
    if (request.method !== 'GET') {
      return next.handle(request);
    }

    // Skip caching for non-cacheable endpoints
    if (!this.isCacheable(request.url)) {
      return next.handle(request);
    }

    const cacheKey = this.getCacheKey(request);
    const cachedResponse = this.cache.get<HttpResponse<any>>(cacheKey);

    if (cachedResponse) {
      // Return cached response
      return of(cachedResponse);
    }

    // Proceed with request and cache the response
    return next.handle(request).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          // Cache successful responses
          if (event.status === 200) {
            const ttl = this.getCacheTtl(request.url);
            this.cache.set(cacheKey, event, ttl);
          }
        }
      })
    );
  }

  private isCacheable(url: string): boolean {
    const cacheableEndpoints = [
      '/bible/translations',
      '/bible/books',
      '/bible/chapter',
      '/bible/verse-of-the-day'
    ];

    return cacheableEndpoints.some(endpoint => url.includes(endpoint));
  }

  private getCacheKey(request: HttpRequest<any>): string {
    let key = `${request.method}:${request.urlWithParams}`;
    
    // Include relevant headers in cache key
    const authHeader = request.headers.get('Authorization');
    if (authHeader) {
      key += `:auth:${authHeader.substring(0, 20)}`; // Use just part of auth header
    }

    return key;
  }

  private getCacheTtl(url: string): number {
    // Different cache durations for different endpoints
    if (url.includes('/translations')) {
      return 3600000; // 1 hour - translations rarely change
    }
    
    if (url.includes('/books')) {
      return 1800000; // 30 minutes - books metadata is stable
    }
    
    if (url.includes('/chapter')) {
      return 900000; // 15 minutes - chapter content is stable
    }
    
    if (url.includes('/verse-of-the-day')) {
      return 3600000; // 1 hour - verse of the day changes daily
    }

    return 300000; // 5 minutes default
  }
}