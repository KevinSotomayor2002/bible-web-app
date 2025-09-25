import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import { Translation, BibleBook } from '../../interfaces/bible.interface';
import { ThemeService } from './theme.service';

export interface AppState {
  activeTranslation: Translation | null;
  activeBook: string | null;
  activeChapter: number | null;
  theme: 'light' | 'dark';
  isOnline: boolean;
  isLoading: boolean;
  lastError: string | null;
}

const initialState: AppState = {
  activeTranslation: null,
  activeBook: null,
  activeChapter: null,
  theme: 'light',
  isOnline: true,
  isLoading: false,
  lastError: null
};

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private readonly state$ = new BehaviorSubject<AppState>(initialState);
  
  // Selectors - memoized for performance
  readonly activeTranslation$ = this.select(state => state.activeTranslation);
  readonly activeBook$ = this.select(state => state.activeBook);
  readonly activeChapter$ = this.select(state => state.activeChapter);
  readonly theme$ = this.select(state => state.theme);
  readonly isOnline$ = this.select(state => state.isOnline);
  readonly isLoading$ = this.select(state => state.isLoading);
  readonly lastError$ = this.select(state => state.lastError);
  
  // Derived selectors
  readonly currentLocation$ = combineLatest([
    this.activeBook$,
    this.activeChapter$
  ]).pipe(
    map(([book, chapter]) => ({ book, chapter })),
    distinctUntilChanged((prev, curr) => 
      prev.book === curr.book && prev.chapter === curr.chapter
    )
  );

  readonly hasActiveLocation$ = this.currentLocation$.pipe(
    map(({ book, chapter }) => book !== null && chapter !== null)
  );

  constructor(private themeService: ThemeService) {
    this.syncThemeWithService();

    // Listen to network status changes
    this.initializeNetworkListener();
  }

  private select<T>(selector: (state: AppState) => T): Observable<T> {
    return this.state$.pipe(
      map(selector),
      distinctUntilChanged()
    );
  }

  private updateState(partialState: Partial<AppState>): void {
    const currentState = this.state$.value;
    const newState = { ...currentState, ...partialState };
    this.state$.next(newState);
  }

  private syncThemeWithService(): void {
    this.updateThemeState(this.themeService.getCurrentTheme());

    this.themeService.theme$.subscribe(theme => {
      this.updateThemeState(theme);
    });
  }

  private updateThemeState(theme: 'light' | 'dark'): void {
    if (this.state$.value.theme !== theme) {
      this.updateState({ theme });
    }
  }

  private initializeNetworkListener(): void {
    const updateOnlineStatus = () => this.setOnlineStatus(navigator.onLine);
    
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    // Initial status
    updateOnlineStatus();
  }

  // State updaters
  setActiveTranslation(translation: Translation): void {
    this.updateState({ 
      activeTranslation: translation,
      // Clear location when changing translation to avoid mismatches
      activeBook: null,
      activeChapter: null
    });
  }

  setActiveLocation(book: string, chapter: number): void {
    this.updateState({ 
      activeBook: book, 
      activeChapter: chapter 
    });
  }

  setActiveBook(book: string): void {
    this.updateState({ 
      activeBook: book,
      activeChapter: null // Reset chapter when changing book
    });
  }

  setActiveChapter(chapter: number): void {
    this.updateState({ activeChapter: chapter });
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.themeService.setTheme(theme);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  setOnlineStatus(isOnline: boolean): void {
    this.updateState({ isOnline });
  }

  setLoading(isLoading: boolean): void {
    this.updateState({ isLoading });
  }

  setError(error: string | null): void {
    this.updateState({ lastError: error });
  }

  clearError(): void {
    this.setError(null);
  }

  // Getters for synchronous access (use sparingly)
  getCurrentState(): AppState {
    return this.state$.value;
  }

  getCurrentTranslation(): Translation | null {
    return this.state$.value.activeTranslation;
  }

  getCurrentLocation(): { book: string | null; chapter: number | null } {
    return {
      book: this.state$.value.activeBook,
      chapter: this.state$.value.activeChapter
    };
  }

  getCurrentTheme(): 'light' | 'dark' {
    return this.state$.value.theme;
  }
}
