import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface CacheItem<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
  key: string;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private readonly cache = new Map<string, CacheItem<any>>();
  private readonly defaultTtl = environment.cacheTimeout || 300000; // 5 minutes
  
  // Cache for specific Bible data
  private readonly chapterCache = new Map<string, CacheItem<any>>();
  private readonly booksCache = new Map<string, CacheItem<any>>();
  private readonly translationsCache = new Map<string, CacheItem<any>>();
  
  // Memory management
  private readonly maxCacheSize = 100;
  private cleanupInterval: any;

  constructor() {
    this.startCleanupTimer();
  }

  // Generic cache methods
  set<T>(key: string, data: T, ttl?: number): void {
    const now = Date.now();
    const timeToLive = ttl || this.defaultTtl;
    
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + timeToLive,
      key
    });

    this.enforceMemoryLimits();
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    if (this.isExpired(item)) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    return item ? !this.isExpired(item) : false;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.chapterCache.clear();
    this.booksCache.clear();
    this.translationsCache.clear();
  }

  // Bible-specific cache methods
  getOrSet<T>(
    key: string, 
    factory: () => Observable<T>, 
    ttl?: number
  ): Observable<T> {
    const cached = this.get<T>(key);
    
    if (cached !== null) {
      return of(cached);
    }

    return factory().pipe(
      tap(data => this.set(key, data, ttl))
    );
  }

  // Chapter caching with special handling
  setCachedChapter(book: string, chapter: number, translation: string, data: any): void {
    const key = this.getChapterKey(book, chapter, translation);
    this.chapterCache.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + this.defaultTtl,
      key
    });

    // Keep only last 5 chapters in memory
    if (this.chapterCache.size > 5) {
      const oldestKey = Array.from(this.chapterCache.keys())[0];
      this.chapterCache.delete(oldestKey);
    }
  }

  getCachedChapter(book: string, chapter: number, translation: string): any | null {
    const key = this.getChapterKey(book, chapter, translation);
    const item = this.chapterCache.get(key);
    
    if (!item || this.isExpired(item)) {
      this.chapterCache.delete(key);
      return null;
    }

    return item.data;
  }

  // Books caching
  setCachedBooks(translation: string, books: any[]): void {
    const key = `books:${translation}`;
    this.booksCache.set(key, {
      data: books,
      timestamp: Date.now(),
      expiresAt: Date.now() + (this.defaultTtl * 4), // Books cache longer (20 minutes)
      key
    });
  }

  getCachedBooks(translation: string): any[] | null {
    const key = `books:${translation}`;
    const item = this.booksCache.get(key);
    
    if (!item || this.isExpired(item)) {
      this.booksCache.delete(key);
      return null;
    }

    return item.data;
  }

  // Translations caching
  setCachedTranslations(translations: any[]): void {
    const key = 'translations';
    this.translationsCache.set(key, {
      data: translations,
      timestamp: Date.now(),
      expiresAt: Date.now() + (this.defaultTtl * 12), // Cache for 1 hour
      key
    });
  }

  getCachedTranslations(): any[] | null {
    const key = 'translations';
    const item = this.translationsCache.get(key);
    
    if (!item || this.isExpired(item)) {
      this.translationsCache.delete(key);
      return null;
    }

    return item.data;
  }

  // Utility methods
  private getChapterKey(book: string, chapter: number, translation: string): string {
    return `chapter:${translation}:${book}:${chapter}`;
  }

  private isExpired(item: CacheItem<any>): boolean {
    return Date.now() > item.expiresAt;
  }

  private startCleanupTimer(): void {
    // Clean up expired entries every 5 minutes
    this.cleanupInterval = setInterval(() => {
      this.cleanupExpired();
    }, 300000);
  }

  private cleanupExpired(): void {
    const now = Date.now();
    
    // Clean main cache
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expiresAt) {
        this.cache.delete(key);
      }
    }

    // Clean specialized caches
    for (const [key, item] of this.chapterCache.entries()) {
      if (now > item.expiresAt) {
        this.chapterCache.delete(key);
      }
    }

    for (const [key, item] of this.booksCache.entries()) {
      if (now > item.expiresAt) {
        this.booksCache.delete(key);
      }
    }

    for (const [key, item] of this.translationsCache.entries()) {
      if (now > item.expiresAt) {
        this.translationsCache.delete(key);
      }
    }
  }

  private enforceMemoryLimits(): void {
    if (this.cache.size > this.maxCacheSize) {
      // Remove oldest entries
      const entries = Array.from(this.cache.entries())
        .sort(([, a], [, b]) => a.timestamp - b.timestamp);
      
      const toRemove = entries.slice(0, this.cache.size - this.maxCacheSize);
      toRemove.forEach(([key]) => this.cache.delete(key));
    }
  }

  // Debugging methods
  getCacheStats(): {
    totalEntries: number;
    chapterEntries: number;
    booksEntries: number;
    translationsEntries: number;
  } {
    return {
      totalEntries: this.cache.size,
      chapterEntries: this.chapterCache.size,
      booksEntries: this.booksCache.size,
      translationsEntries: this.translationsCache.size
    };
  }

  ngOnDestroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}