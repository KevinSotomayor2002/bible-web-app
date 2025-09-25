import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  HostListener,
  ViewChild,
  ElementRef,
  ViewEncapsulation
} from '@angular/core';
import { BibleService } from '../core/services/bible.service';
import { BibleVerse, BibleBook, ChapterResponse, Translation } from '../data/models';
import { SidebarService } from '../services/sidebar.service';
import { ThemeService } from '../core/services/theme.service';
import { AppStateService } from '../core/services/app-state.service';
import { 
  BibleVerseText, 
  Testament, 
  CachedChapter, 
  Bookmark, 
  HistoryEntry, 
  FontSize, 
  UserPreferences, 
  ReadingStats 
} from './interfaces/bible-reader.interfaces';
import { Subscription, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, take } from 'rxjs/operators';

@Component({
  selector: 'app-bible-reader',
  templateUrl: './bible-reader.component.html',
  styleUrls: ['./bible-reader.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class BibleReaderComponent implements OnInit, OnDestroy {
  
  // Component state with proper typing
  currentVerse: BibleVerse | null = null;
  books: BibleBook[] = [];
  selectedBook: string = '';
  selectedChapter: number = 1;
  verses: BibleVerseText[] = [];
  loading: boolean = false;
  error: string = '';
  
  // Modal states
  showBookSelector: boolean = false;
  showTranslationSelector: boolean = false;
  showChapterSelector: boolean = false;
  showSearchModal: boolean = false;
  showBookmarksModal: boolean = false;

  // Computed property for modal state
  get isAnyModalOpen(): boolean {
    return this.showBookSelector || this.showTranslationSelector || 
           this.showChapterSelector || this.showSearchModal || this.showBookmarksModal;
  }
  activeTestament: Testament = 'Old';
  
  // Bible versions available
  bibleVersions: Translation[] = [];
  selectedVersion: string = 'KJV';
  
  // Enhanced features
  searchQuery: string = '';
  searchResults: BibleVerseText[] = [];
  bookmarks: Bookmark[] = [];
  readingHistory: HistoryEntry[] = [];
  highlightedVerses = new Set<number>();
  
  // Cache management
  private chapterCache = new Map<string, CachedChapter>();
  private cacheExpiryMs = 30 * 60 * 1000; // 30 minutes
  
  // Search functionality
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;
  private searchSubject = new Subject<string>();
  
  // User preferences
  fontSize: FontSize = 'medium';
  theme: 'light' | 'dark' = 'light';
  showVerseNumbers: boolean = true;
  autoScrollEnabled: boolean = false;
  
  // Verse selection state
  selectedVerse: number | null = null;
  showBottomBar: boolean = false;
  showNavArrows = true;
  isSidebarOpen: boolean = false;
  isFontResizing = false;

  private subscriptions = new Subscription();
  private readingStartTime: number = Date.now();
  private lastScrollTop = 0;
  private lastScrollTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
  private readonly bottomRevealThreshold = 180;
  private readonly fastScrollDelta = 140;
  private readonly fastScrollVelocity = 0.6;
  private fontResizeTimer: number | null = null;
  private preferenceSaveTimeoutId: number | null = null;
  private preferenceIdleHandle: number | null = null;
  private pendingPreferences: { fontSize: FontSize; showVerseNumbers: boolean; autoScrollEnabled: boolean } | null = null;

  constructor(
    private bibleService: BibleService,
    private cdr: ChangeDetectorRef,
    private sidebarService: SidebarService,
    private themeService: ThemeService,
    private appState: AppStateService
  ) { }

  ngOnInit(): void {
    // Initialize theme immediately from service
    this.theme = this.themeService.getCurrentTheme();
    
    // Subscribe to loading and error states from service
    this.subscriptions.add(
      this.bibleService.loading$.subscribe(loading => {
        this.loading = loading;
        this.cdr.markForCheck();
      })
    );

    this.subscriptions.add(
      this.bibleService.error$.subscribe(error => {
        this.error = error;
        this.cdr.markForCheck();
      })
    );

    // Subscribe to theme changes with simplified sync
    this.subscriptions.add(
      this.themeService.theme$.subscribe(theme => {
        this.theme = theme;
        this.cdr.markForCheck();
      })
    );

    // Subscribe to sidebar state changes - close bottom bar when sidebar opens
    this.subscriptions.add(
      this.sidebarService.isCollapsed$.subscribe(isCollapsed => {
        this.isSidebarOpen = !isCollapsed;
        // Auto-close bottom bar when sidebar opens
        if (!isCollapsed && this.showBottomBar) {
          this.clearVerseSelection();
        }
        this.cdr.markForCheck();
      })
    );

    // Load Bible translations
    this.subscriptions.add(
      this.bibleService.getTranslations().subscribe(translations => {
        this.bibleVersions = translations;
        this.cdr.markForCheck();
      })
    );

    this.loadVerseOfTheDay();
    this.loadBooks();
    this.setupSearchSubscription();
    this.loadUserPreferences();
    this.loadBookmarks();
    this.loadReadingHistory();

    if (typeof window !== 'undefined') {
      this.lastScrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      this.lastScrollTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    this.saveReadingHistory();
    this.flushPreferenceSave(true);
    if (this.fontResizeTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.fontResizeTimer);
      this.fontResizeTimer = null;
    }
    if (this.preferenceSaveTimeoutId !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.preferenceSaveTimeoutId);
      this.preferenceSaveTimeoutId = null;
    }
    if (this.preferenceIdleHandle !== null && typeof window !== 'undefined') {
      const win = window as any;
      if (typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(this.preferenceIdleHandle);
      }
      this.preferenceIdleHandle = null;
    }
  }
  
  // ============= Keyboard Navigation =============
  
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    // Prevent shortcuts when typing in input fields
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }
    
    // Navigation shortcuts
    if (event.key === 'ArrowRight' || event.key === 'n') {
      event.preventDefault();
      this.nextChapter();
    } else if (event.key === 'ArrowLeft' || event.key === 'p') {
      event.preventDefault();
      this.previousChapter();
    } else if (event.key === '/' || (event.ctrlKey && event.key === 'f')) {
      event.preventDefault();
      this.openSearch();
    } else if (event.key === 'b' && !event.ctrlKey) {
      event.preventDefault();
      this.openBookSelector();
    } else if (event.key === 't' && !event.ctrlKey) {
      event.preventDefault();
      this.openTranslationSelector();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.closeAllModals();
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      this.increaseFontSize();
    } else if (event.key === '-' || event.key === '_') {
      event.preventDefault();
      this.decreaseFontSize();
    }
  }

  @HostListener('window:scroll')
  handleScroll(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
    const scrollDelta = this.lastScrollTop - currentScroll;
    const timeDelta = Math.max(now - this.lastScrollTime, 1);

    const docHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const distanceFromBottom = docHeight - (currentScroll + viewportHeight);

    if (currentScroll <= 0) {
      this.setNavArrowsVisible(true);
    } else if (distanceFromBottom <= this.bottomRevealThreshold) {
      this.setNavArrowsVisible(true);
    } else if (currentScroll > this.lastScrollTop + 4) {
      this.setNavArrowsVisible(false);
    } else if (scrollDelta > this.fastScrollDelta) {
      const velocity = scrollDelta / timeDelta; // px per ms
      if (velocity >= this.fastScrollVelocity) {
        this.setNavArrowsVisible(true);
      }
    }

    this.lastScrollTop = currentScroll;
    this.lastScrollTime = now;
  }

  private setNavArrowsVisible(visible: boolean): void {
    if (this.showNavArrows === visible) {
      return;
    }
    this.showNavArrows = visible;
    this.cdr.markForCheck();
  }
  
  // ============= Search Functionality =============
  
  private setupSearchSubscription(): void {
    this.subscriptions.add(
      this.searchSubject.pipe(
        debounceTime(300),
        distinctUntilChanged()
      ).subscribe(query => {
        this.performSearch(query);
      })
    );
  }
  
  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.searchSubject.next(query);
  }
  
  performSearch(query: string): void {
    if (!query.trim()) {
      this.searchResults = [];
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    this.searchResults = this.verses.filter(verse =>
      verse.text.toLowerCase().includes(lowerQuery)
    );
    
    this.cdr.markForCheck();
  }
  
  openSearch(): void {
    this.showSearchModal = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      this.searchInput?.nativeElement.focus();
    }, 100);
  }
  
  closeSearch(): void {
    this.showSearchModal = false;
    this.searchQuery = '';
    this.searchResults = [];
    this.cdr.markForCheck();
  }
  
  highlightSearchResult(verseNumber: number): void {
    const verseElement = document.querySelector(`[data-verse="${verseNumber}"]`);
    if (verseElement) {
      verseElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      verseElement.classList.add('highlighted');
      setTimeout(() => {
        verseElement.classList.remove('highlighted');
      }, 2000);
    }
  }

  loadVerseOfTheDay(): void {
    this.subscriptions.add(
      this.bibleService.getVerseOfTheDay().subscribe(verse => {
        this.currentVerse = verse;
        this.cdr.markForCheck();
      })
    );
  }

  loadBooks(): void {
    this.subscriptions.add(
      this.bibleService.getBooks(this.selectedVersion).subscribe(books => {
        this.books = books;
        this.cdr.markForCheck();
      })
    );
  }

  loadChapter(): void {
    if (!this.selectedBook || !this.selectedChapter) return;
    
    // Always pass current translation to ensure we get the right verses
    this.subscriptions.add(
      this.bibleService.getChapter(this.selectedBook, this.selectedChapter, this.selectedVersion).subscribe(chapterData => {
        if (chapterData) {
          this.verses = chapterData.verses || [];
          // Cache the data with translation-specific key
          const cacheKey = this.getCacheKey(this.selectedBook, this.selectedChapter, this.selectedVersion);
          this.saveToCache(cacheKey, chapterData);
        } else {
          this.verses = [];
        }
        this.loadHighlights(); // Load highlights for this chapter/translation
        this.cdr.markForCheck();
        this.trackReading();
      })
    );
  }
  
  // ============= Caching Methods =============
  
  private getCacheKey(book: string, chapter: number, translation: string): string {
    return `${book}-${chapter}-${translation}`;
  }
  
  private getFromCache(key: string): CachedChapter | null {
    const cached = this.chapterCache.get(key);
    if (!cached) return null;
    
    // Check if cache is expired
    if (Date.now() - cached.timestamp > this.cacheExpiryMs) {
      this.chapterCache.delete(key);
      return null;
    }
    
    return cached;
  }
  
  private saveToCache(key: string, data: ChapterResponse): void {
    this.chapterCache.set(key, {
      key,
      data,
      timestamp: Date.now()
    });
    
    // Limit cache size to 50 chapters
    if (this.chapterCache.size > 50) {
      const firstKey = this.chapterCache.keys().next().value;
      this.chapterCache.delete(firstKey);
    }
  }
  
  clearCache(): void {
    this.chapterCache.clear();
  }

  onBookChange(): void {
    this.selectedChapter = 1;
    this.verses = [];
    if (this.selectedBook) {
      this.loadChapter();
    }
  }

  onChapterChange(): void {
    if (this.selectedBook && this.selectedChapter) {
      this.loadChapter();
    }
  }

  getChapterNumbers(): number[] {
    const selectedBookData = this.books.find(book => book.name === this.selectedBook);
    if (selectedBookData) {
      return Array.from({length: selectedBookData.chapters}, (_, i) => i + 1);
    }
    return [];
  }

  getTestamentBooks(testament: Testament): BibleBook[] {
    return this.books.filter(book => book.testament === testament);
  }
  
  // ============= Bookmark Methods =============
  
  toggleBookmark(verseNumber: number): void {
    const verse = this.verses.find(v => v.number === verseNumber);
    if (!verse) return;
    
    const bookmarkId = `${this.selectedBook}-${this.selectedChapter}-${verseNumber}`;
    const existingIndex = this.bookmarks.findIndex(b => b.id === bookmarkId);
    
    if (existingIndex !== -1) {
      this.bookmarks.splice(existingIndex, 1);
    } else {
      this.bookmarks.push({
        id: bookmarkId,
        book: this.selectedBook,
        chapter: this.selectedChapter,
        verse: verseNumber,
        text: verse.text,
        createdAt: new Date()
      });
    }
    
    this.saveBookmarks();
    this.cdr.markForCheck();
  }
  
  isBookmarked(verseNumber: number): boolean {
    const bookmarkId = `${this.selectedBook}-${this.selectedChapter}-${verseNumber}`;
    return this.bookmarks.some(b => b.id === bookmarkId);
  }
  
  private loadBookmarks(): void {
    const saved = localStorage.getItem('bibleReaderBookmarks');
    if (saved) {
      this.bookmarks = JSON.parse(saved);
    }
  }
  
  private saveBookmarks(): void {
    localStorage.setItem('bibleReaderBookmarks', JSON.stringify(this.bookmarks));
  }
  
  openBookmarksModal(): void {
    this.showBookmarksModal = true;
    this.cdr.markForCheck();
  }
  
  closeBookmarksModal(): void {
    this.showBookmarksModal = false;
    this.cdr.markForCheck();
  }
  
  goToBookmark(bookmark: Bookmark): void {
    this.selectedBook = bookmark.book;
    this.selectedChapter = bookmark.chapter;
    this.closeBookmarksModal();
    this.loadChapter();
    
    // Scroll to specific verse after loading
    setTimeout(() => {
      this.highlightSearchResult(bookmark.verse);
    }, 300);
  }
  
  // ============= Reading History =============
  
  private trackReading(): void {
    if (!this.selectedBook || !this.selectedChapter) return;
    
    const entry: HistoryEntry = {
      book: this.selectedBook,
      chapter: this.selectedChapter,
      timestamp: new Date(),
      translation: this.selectedVersion
    };
    
    // Add to history (limit to last 100 entries)
    this.readingHistory.unshift(entry);
    if (this.readingHistory.length > 100) {
      this.readingHistory.pop();
    }
    
    this.readingStartTime = Date.now();
  }
  
  private loadReadingHistory(): void {
    const saved = localStorage.getItem('bibleReaderHistory');
    if (saved) {
      this.readingHistory = JSON.parse(saved);
    }
  }
  
  private saveReadingHistory(): void {
    localStorage.setItem('bibleReaderHistory', JSON.stringify(this.readingHistory));
  }
  
  getRecentHistory(): HistoryEntry[] {
    return this.readingHistory.slice(0, 10);
  }
  
  // ============= Highlight Methods =============
  
  toggleHighlight(verseNumber: number): void {
    if (this.highlightedVerses.has(verseNumber)) {
      this.highlightedVerses.delete(verseNumber);
    } else {
      this.highlightedVerses.add(verseNumber);
    }
    this.saveHighlights();
    this.cdr.markForCheck();
  }
  
  isHighlighted(verseNumber: number): boolean {
    return this.highlightedVerses.has(verseNumber);
  }
  
  private saveHighlights(): void {
    const key = `highlights-${this.selectedBook}-${this.selectedChapter}`;
    localStorage.setItem(key, JSON.stringify(Array.from(this.highlightedVerses)));
  }
  
  private loadHighlights(): void {
    const key = `highlights-${this.selectedBook}-${this.selectedChapter}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      this.highlightedVerses = new Set(JSON.parse(saved));
    } else {
      this.highlightedVerses = new Set();
    }
  }

  // Modal control methods
  openBookSelector(): void {
    this.showBookSelector = true;
    this.cdr.markForCheck();
  }

  closeBookSelector(): void {
    this.showBookSelector = false;
    this.cdr.markForCheck();
  }

  openTranslationSelector(): void {
    this.showTranslationSelector = true;
    this.cdr.markForCheck();
  }

  closeTranslationSelector(): void {
    this.showTranslationSelector = false;
    this.cdr.markForCheck();
  }

  openChapterSelector(): void {
    this.showChapterSelector = true;
    this.cdr.markForCheck();
  }

  closeChapterSelector(): void {
    this.showChapterSelector = false;
    this.cdr.markForCheck();
  }

  // Selection methods
  selectBook(bookName: string): void {
    this.selectedBook = bookName;
    this.selectedChapter = 1;
    this.verses = [];
    this.closeBookSelector();
    
    // Auto-close sidebar when a book is selected
    this.sidebarService.isCollapsed$.pipe(take(1)).subscribe(isCollapsed => {
      if (!isCollapsed) {
        this.sidebarService.toggleSidebar();
      }
    });
    
    this.cdr.markForCheck();
    this.loadChapter();
    this.loadHighlights();
  }

  selectTranslation(translationCode: string): void {
    this.selectedVersion = translationCode;
    this.bibleService.setCurrentTranslation(translationCode);
    this.clearCache(); // Clear component cache
    this.closeTranslationSelector();
    
    // Force reload current chapter with new translation
    if (this.selectedBook && this.selectedChapter) {
      this.loadChapter();
    }
    
    // Reload books for the new translation
    this.loadBooks();
    this.cdr.markForCheck();
  }

  selectChapter(chapterNumber: number): void {
    this.selectedChapter = chapterNumber;
    this.closeChapterSelector();
    this.cdr.markForCheck();
    this.loadChapter();
  }

  // Navigation methods
  previousChapter(): void {
    if (this.selectedChapter > 1) {
      this.selectedChapter--;
      this.cdr.markForCheck();
      this.loadChapter();
    }
  }

  nextChapter(): void {
    if (this.selectedChapter < this.getMaxChapters()) {
      this.selectedChapter++;
      this.cdr.markForCheck();
      this.loadChapter();
    }
  }

  getMaxChapters(): number {
    const selectedBookData = this.books.find(book => book.name === this.selectedBook);
    return selectedBookData ? selectedBookData.chapters : 1;
  }

  // Utility methods
  retry(): void {
    this.bibleService.clearError();
    if (this.selectedBook) {
      this.loadChapter();
    } else {
      this.loadVerseOfTheDay();
    }
  }

  // Method for API key setting (when provided)
  setApiKey(apiKey: string): void {
    this.bibleService.setApiKey(apiKey);
  }
  
  // ============= User Preferences =============
  
  increaseFontSize(): void {
    const sizes: FontSize[] = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(this.fontSize);
    if (currentIndex < sizes.length - 1) {
      this.fontSize = sizes[currentIndex + 1];
      this.triggerFontResizeAnimation();
      this.saveUserPreferences();
      this.cdr.markForCheck();
    }
  }
  
  decreaseFontSize(): void {
    const sizes: FontSize[] = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(this.fontSize);
    if (currentIndex > 0) {
      this.fontSize = sizes[currentIndex - 1];
      this.triggerFontResizeAnimation();
      this.saveUserPreferences();
      this.cdr.markForCheck();
    }
  }
  
  toggleTheme(): void {
    this.themeService.toggleTheme();
    // Theme will be updated via subscription, no need for manual updates
  }
  
  toggleFontSize(): void {
    const sizes: FontSize[] = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(this.fontSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    this.fontSize = sizes[nextIndex];
    this.triggerFontResizeAnimation();
    this.saveUserPreferences();
    this.cdr.markForCheck();
  }
  
  
  private loadUserPreferences(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const saved = localStorage.getItem('bibleReaderPreferences');
    if (saved) {
      const prefs = JSON.parse(saved);
      this.fontSize = prefs.fontSize || 'medium';
      // Don't load theme from localStorage - let ThemeService handle it
      this.showVerseNumbers = prefs.showVerseNumbers ?? true;
      this.autoScrollEnabled = prefs.autoScrollEnabled ?? false;
    }
  }
  
  private saveUserPreferences(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const prefs = {
      fontSize: this.fontSize,
      // Don't save theme - let ThemeService handle persistence
      showVerseNumbers: this.showVerseNumbers,
      autoScrollEnabled: this.autoScrollEnabled
    };
    if (!this.isBrowser()) {
      localStorage.setItem('bibleReaderPreferences', JSON.stringify(prefs));
      return;
    }

    this.pendingPreferences = prefs;
    const win = window as any;

    if (typeof win.requestIdleCallback === 'function') {
      if (this.preferenceIdleHandle !== null) {
        win.cancelIdleCallback(this.preferenceIdleHandle);
      }
      this.preferenceIdleHandle = win.requestIdleCallback(() => {
        this.flushPreferenceSave();
      }, { timeout: 500 });
    } else {
      if (this.preferenceSaveTimeoutId !== null) {
        window.clearTimeout(this.preferenceSaveTimeoutId);
      }
      this.preferenceSaveTimeoutId = window.setTimeout(() => {
        this.flushPreferenceSave();
      }, 150);
    }
  }

  private triggerFontResizeAnimation(): void {
    if (!this.isBrowser()) {
      return;
    }

    if (this.fontResizeTimer !== null) {
      window.clearTimeout(this.fontResizeTimer);
    }

    if (!this.isFontResizing) {
      this.isFontResizing = true;
      this.cdr.markForCheck();
    }

    this.fontResizeTimer = window.setTimeout(() => {
      this.isFontResizing = false;
      this.fontResizeTimer = null;
      this.cdr.markForCheck();
    }, 260);
  }

  private flushPreferenceSave(force: boolean = false): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const payload = this.pendingPreferences || (force ? {
      fontSize: this.fontSize,
      showVerseNumbers: this.showVerseNumbers,
      autoScrollEnabled: this.autoScrollEnabled
    } : null);

    if (!payload) {
      return;
    }

    localStorage.setItem('bibleReaderPreferences', JSON.stringify(payload));
    this.pendingPreferences = null;

    if (this.preferenceIdleHandle !== null && this.isBrowser()) {
      const win = window as any;
      if (typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(this.preferenceIdleHandle);
      }
      this.preferenceIdleHandle = null;
    }

    if (this.preferenceSaveTimeoutId !== null && this.isBrowser()) {
      window.clearTimeout(this.preferenceSaveTimeoutId);
      this.preferenceSaveTimeoutId = null;
    }
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }
  
  // ============= Utility Methods =============
  
  closeAllModals(): void {
    this.showBookSelector = false;
    this.showTranslationSelector = false;
    this.showChapterSelector = false;
    this.showSearchModal = false;
    this.showBookmarksModal = false;
    this.cdr.markForCheck();
  }
  
  copyVerse(verseNumber: number): void {
    const verse = this.verses.find(v => v.number === verseNumber);
    if (verse) {
      const text = `${verse.text} - ${this.selectedBook} ${this.selectedChapter}:${verseNumber} (${this.selectedVersion})`;
      navigator.clipboard.writeText(text).then(() => {
        // Show toast notification
        console.log('Verse copied to clipboard');
      });
    }
  }
  
  shareVerse(verseNumber: number): void {
    const verse = this.verses.find(v => v.number === verseNumber);
    if (verse && navigator.share) {
      navigator.share({
        title: `${this.selectedBook} ${this.selectedChapter}:${verseNumber}`,
        text: verse.text,
        url: window.location.href
      });
    }
  }
  
  // Get reading statistics
  getReadingStats(): ReadingStats {
    const booksStarted = new Set(this.readingHistory.map(h => h.book));
    const chaptersRead = this.readingHistory.length;
    const totalTime = Date.now() - this.readingStartTime;
    
    return { chaptersRead, booksStarted, totalTime };
  }
  
  // ============= Verse Selection Methods =============
  
  selectVerse(verseNumber: number): void {
    if (this.selectedVerse === verseNumber) {
      this.selectedVerse = null;
      this.showBottomBar = false;
    } else {
      this.selectedVerse = verseNumber;
      this.showBottomBar = true;
    }
    this.cdr.markForCheck();
  }
  
  clearVerseSelection(): void {
    this.selectedVerse = null;
    this.showBottomBar = false;
    this.cdr.markForCheck();
  }
  
  // ============= AI Methods =============
  
  askAI(verseNumber: number): void {
    const verse = this.verses.find(v => v.number === verseNumber);
    if (verse) {
      // TODO: Implement AI integration
      console.log(`AI request for verse ${verseNumber}: ${verse.text}`);
      // For now, just show an alert
      alert(`AI feature coming soon! You selected: ${this.selectedBook} ${this.selectedChapter}:${verseNumber}`);
    }
  }
  
  // ============= Audio Methods =============
  
  playAudio(): void {
    // TODO: Implement audio playback
    console.log(`Playing audio for ${this.selectedBook} chapter ${this.selectedChapter}`);
    alert('Audio feature coming soon!');
  }
  
  // ============= Enhanced Verse Actions =============
  
  saveVerse(verseNumber: number): void {
    this.toggleBookmark(verseNumber);
  }

}
