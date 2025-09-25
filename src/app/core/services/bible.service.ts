import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import { BibleVerse, BibleBook, Translation, ChapterResponse, ApiResponse } from '../../data/models';
import { ApiGatewayService } from './api-gateway.service';
import { CacheService } from './cache.service';
import { AppStateService } from './app-state.service';
import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class BibleService {
  // Private properties
  private apiKey?: string;
  private readonly apiBaseUrl = 'http://localhost:8001/api';
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);
  private booksCache = new Map<string, BibleBook[]>();
  private translationsCache: Translation[] = [];
  private currentTranslation?: string;

  // Use centralized services for state and caching
  readonly loading$ = this.appState.isLoading$;
  readonly error$ = this.appState.lastError$;
  readonly currentTranslation$ = this.appState.activeTranslation$;

  constructor(
    private http: HttpClient,
    private apiGateway: ApiGatewayService,
    private cache: CacheService,
    private appState: AppStateService,
    private errorHandler: ErrorHandlerService
  ) {}

  setApiKey(key: string): void {
    this.apiKey = key;
  }

  private getHeaders(): HttpHeaders {
    const headers: any = {
      'Content-Type': 'application/json'
    };
    
    if (this.apiKey) {
      headers['X-API-Key'] = this.apiKey;
    }
    
    return new HttpHeaders(headers);
  }

  private setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  private setError(error: string): void {
    this.errorSubject.next(error);
  }

  clearError(): void {
    this.setError('');
  }

  setCurrentTranslation(translation: string): void {
    if (this.currentTranslation !== translation) {
      this.currentTranslation = translation;
      this.clearTranslationCache(translation);
      this.clearCache(); // Clear all caches when switching translations
    }
  }

  getCurrentTranslation(): string {
    return this.currentTranslation;
  }

  getVerseOfTheDay(): Observable<BibleVerse | null> {
    this.appState.setLoading(true);
    this.appState.clearError();
    
    return this.cache.getOrSet(
      'verse-of-the-day',
      () => this.apiGateway.get<BibleVerse>('bible/verse-of-the-day'),
      3600000 // Cache for 1 hour
    ).pipe(
      tap(() => this.appState.setLoading(false)),
      catchError(error => {
        this.appState.setLoading(false);
        this.errorHandler.handleError(error, 'Verse of the Day');
        
        const fallbackVerse: BibleVerse = {
          verse: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
          text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
          reference: "John 3:16",
          book: "John",
          chapter: 3,
          verse_number: 16,
          testament: "New",
          translation: "KJV"
        };
        return of(fallbackVerse);
      })
    );
  }

  getBooks(translation?: string): Observable<BibleBook[]> {
    const translationCode = translation || this.currentTranslation;
    
    if (this.booksCache.has(translationCode)) {
      return of(this.booksCache.get(translationCode)!);
    }

    this.setLoading(true);
    this.clearError();
    
    const url = translation ? 
      `${this.apiBaseUrl}/bible/${translation}/books` : 
      `${this.apiBaseUrl}/bible/books`;
    
    return this.http.get<ApiResponse<BibleBook[]>>(
      url,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => {
        if (response.success) {
          this.booksCache.set(translationCode, response.data);
          return response.data;
        }
        return [];
      }),
      tap(() => this.setLoading(false)),
      catchError(error => {
        this.setLoading(false);
        console.error('Error loading books:', error);
        const fallbackBooks: BibleBook[] = [
          { name: 'Genesis', code: 'GEN', testament: 'Old', chapters: 50, order: 1 },
          { name: 'Exodus', code: 'EXO', testament: 'Old', chapters: 40, order: 2 },
          { name: 'Matthew', code: 'MAT', testament: 'New', chapters: 28, order: 40 },
          { name: 'Mark', code: 'MAR', testament: 'New', chapters: 16, order: 41 },
          { name: 'Luke', code: 'LUK', testament: 'New', chapters: 24, order: 42 },
          { name: 'John', code: 'JOH', testament: 'New', chapters: 21, order: 43 }
        ];
        this.booksCache.set(translationCode, fallbackBooks);
        this.clearError();
        return of(fallbackBooks);
      })
    );
  }

  getChapter(book: string, chapter: number, translation?: string): Observable<ChapterResponse | null> {
    this.setLoading(true);
    this.clearError();
    
    const translationCode = translation || this.currentTranslation;
    const url = translationCode ? 
      `${this.apiBaseUrl}/bible/${encodeURIComponent(translationCode)}/chapter/${encodeURIComponent(book)}/${chapter}` :
      `${this.apiBaseUrl}/bible/chapter/${encodeURIComponent(book)}/${chapter}`;
    
    return this.http.get<ApiResponse<ChapterResponse>>(
      url,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => {
        if (response.success) {
          return response.data;
        }
        return null;
      }),
      tap(() => this.setLoading(false)),
      catchError(error => {
        this.setLoading(false);
        console.error('Error loading chapter:', error);
        const fallbackChapter: ChapterResponse = {
          book,
          book_name: book,
          chapter,
          translation: translationCode,
          verses: [
            { 
              verse: `In the beginning God created the heaven and the earth.`, 
              text: `In the beginning God created the heaven and the earth.`, 
              book, 
              chapter, 
              verse_number: 1,
              reference: `${book} ${chapter}:1`,
              testament: 'Old',
              translation: translationCode || 'KJV'
            },
            { 
              verse: `And the earth was without form, and void; and darkness was upon the face of the deep.`, 
              text: `And the earth was without form, and void; and darkness was upon the face of the deep.`, 
              book, 
              chapter, 
              verse_number: 2,
              reference: `${book} ${chapter}:2`,
              testament: 'Old',
              translation: translationCode || 'KJV'
            },
            { 
              verse: `And God said, Let there be light: and there was light.`, 
              text: `And God said, Let there be light: and there was light.`, 
              book, 
              chapter, 
              verse_number: 3,
              reference: `${book} ${chapter}:3`,
              testament: 'Old',
              translation: translationCode || 'KJV'
            },
            { 
              verse: `And God saw the light, that it was good: and God divided the light from the darkness.`, 
              text: `And God saw the light, that it was good: and God divided the light from the darkness.`, 
              book, 
              chapter, 
              verse_number: 4,
              reference: `${book} ${chapter}:4`,
              testament: 'Old',
              translation: translationCode || 'KJV'
            },
            { 
              verse: `And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.`, 
              text: `And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.`, 
              book, 
              chapter, 
              verse_number: 5,
              reference: `${book} ${chapter}:5`,
              testament: 'Old',
              translation: translationCode || 'KJV'
            }
          ]
        };
        this.clearError();
        return of(fallbackChapter);
      })
    );
  }

  getBooksByTestament(testament: 'Old' | 'New'): Observable<BibleBook[]> {
    return this.getBooks().pipe(
      map(books => books.filter(book => book.testament === testament))
    );
  }

  searchVerses(query: string, translation?: string): Observable<BibleVerse[]> {
    this.setLoading(true);
    this.clearError();
    
    const url = translation ? 
      `${this.apiBaseUrl}/bible/${translation}/search?q=${encodeURIComponent(query)}` :
      `${this.apiBaseUrl}/bible/search?q=${encodeURIComponent(query)}`;
    
    return this.http.get<ApiResponse<BibleVerse[]>>(
      url,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => response.success ? response.data : []),
      tap(() => this.setLoading(false)),
      catchError(error => {
        this.setLoading(false);
        this.setError('Failed to search verses');
        console.error('Error searching verses:', error);
        return of([]);
      })
    );
  }

  getTranslations(): Observable<Translation[]> {
    const cached = this.cache.getCachedTranslations();
    if (cached) {
      return of(cached);
    }
    
    this.appState.setLoading(true);
    this.appState.clearError();
    
    return this.apiGateway.get<Translation[]>('bible/translations').pipe(
      tap(translations => {
        this.cache.setCachedTranslations(translations);
        // Set default translation if not already set
        const currentTranslation = this.appState.getCurrentTranslation();
        if (!currentTranslation) {
          const defaultTranslation = translations.find(t => t.is_default) || translations[0];
          if (defaultTranslation) {
            this.appState.setActiveTranslation(defaultTranslation);
          }
        }
        this.appState.setLoading(false);
      }),
      catchError(error => {
        this.appState.setLoading(false);
        this.errorHandler.handleError(error, 'Translations');
        
        const fallbackTranslations: Translation[] = [
          { code: 'KJV', name: 'King James Version', language: 'English', is_default: true },
          { code: 'ASV', name: 'American Standard Version', language: 'English', is_default: false },
          { code: 'WEB', name: 'World English Bible', language: 'English', is_default: false }
        ];
        this.cache.setCachedTranslations(fallbackTranslations);
        return of(fallbackTranslations);
      })
    );
  }

  getBookId(bookName: string): number {
    const books = [
      'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy',
      'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
      '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra',
      'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs',
      'Ecclesiastes', 'Song of Songs', 'Isaiah', 'Jeremiah', 'Lamentations',
      'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos',
      'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk',
      'Zephaniah', 'Haggai', 'Zechariah', 'Malachi',
      'Matthew', 'Mark', 'Luke', 'John', 'Acts',
      'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
      'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy',
      '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James',
      '1 Peter', '2 Peter', '1 John', '2 John', '3 John',
      'Jude', 'Revelation'
    ];
    return books.indexOf(bookName) + 1;
  }

  getBookChapterCount(bookName: string): number {
    const chapterCounts: {[key: string]: number} = {
      'Genesis': 50, 'Exodus': 40, 'Leviticus': 27, 'Numbers': 36, 'Deuteronomy': 34,
      'Joshua': 24, 'Judges': 21, 'Ruth': 4, '1 Samuel': 31, '2 Samuel': 24,
      '1 Kings': 22, '2 Kings': 25, '1 Chronicles': 29, '2 Chronicles': 36, 'Ezra': 10,
      'Nehemiah': 13, 'Esther': 10, 'Job': 42, 'Psalms': 150, 'Proverbs': 31,
      'Ecclesiastes': 12, 'Song of Songs': 8, 'Isaiah': 66, 'Jeremiah': 52, 'Lamentations': 5,
      'Ezekiel': 48, 'Daniel': 12, 'Hosea': 14, 'Joel': 3, 'Amos': 9,
      'Obadiah': 1, 'Jonah': 4, 'Micah': 7, 'Nahum': 3, 'Habakkuk': 3,
      'Zephaniah': 3, 'Haggai': 2, 'Zechariah': 14, 'Malachi': 4,
      'Matthew': 28, 'Mark': 16, 'Luke': 24, 'John': 21, 'Acts': 28,
      'Romans': 16, '1 Corinthians': 16, '2 Corinthians': 13, 'Galatians': 6, 'Ephesians': 6,
      'Philippians': 4, 'Colossians': 4, '1 Thessalonians': 5, '2 Thessalonians': 3, '1 Timothy': 6,
      '2 Timothy': 4, 'Titus': 3, 'Philemon': 1, 'Hebrews': 13, 'James': 5,
      '1 Peter': 5, '2 Peter': 3, '1 John': 5, '2 John': 1, '3 John': 1,
      'Jude': 1, 'Revelation': 22
    };
    return chapterCounts[bookName] || 1;
  }

  clearCache(): void {
    this.booksCache.clear();
    this.translationsCache = [];
  }

  clearTranslationCache(translation?: string): void {
    if (translation) {
      this.booksCache.delete(translation);
    } else {
      this.booksCache.clear();
    }
  }
}