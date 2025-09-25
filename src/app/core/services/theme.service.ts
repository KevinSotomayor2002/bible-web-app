import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'bible-web-theme';
  private readonly LEGACY_THEME_KEY = 'bible-app-theme';
  private hasStoredPreference = false;
  private prefersDarkScheme: MediaQueryList | null = null;
  private readonly themeSubject = new BehaviorSubject<Theme>(this.getInitialTheme());

  readonly theme$ = this.themeSubject.asObservable();

  constructor() {
    this.applyTheme(this.themeSubject.value);
    this.initializeSystemPreferenceListener();
  }

  toggleTheme(): void {
    const currentTheme = this.themeSubject.value;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.updateTheme(newTheme, true);
  }

  setTheme(theme: Theme): void {
    this.updateTheme(theme, true);
  }

  getCurrentTheme(): Theme {
    return this.themeSubject.value;
  }

  private getInitialTheme(): Theme {
    if (!this.isBrowser()) {
      return 'light';
    }

    const storedTheme = localStorage.getItem(this.THEME_KEY) as Theme | null;
    if (storedTheme === 'light' || storedTheme === 'dark') {
      this.hasStoredPreference = true;
      return storedTheme;
    }

    const legacyTheme = localStorage.getItem(this.LEGACY_THEME_KEY) as Theme | null;
    if (legacyTheme === 'light' || legacyTheme === 'dark') {
      this.hasStoredPreference = true;
      localStorage.setItem(this.THEME_KEY, legacyTheme);
      localStorage.removeItem(this.LEGACY_THEME_KEY);
      return legacyTheme;
    }

    this.hasStoredPreference = false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private updateTheme(theme: Theme, persist: boolean): void {
    if (this.themeSubject.value !== theme) {
      this.themeSubject.next(theme);
    }

    this.applyTheme(theme);

    if (!this.isBrowser()) {
      return;
    }

    if (persist) {
      localStorage.setItem(this.THEME_KEY, theme);
      this.hasStoredPreference = true;
    } else {
      localStorage.removeItem(this.THEME_KEY);
      this.hasStoredPreference = false;
    }
  }

  private applyTheme(theme: Theme): void {
    if (!this.isBrowser()) {
      return;
    }

    const htmlElement = document.documentElement;
    htmlElement.classList.remove('light', 'dark');
    htmlElement.classList.add(theme);

    const bodyElement = document.body;
    if (bodyElement) {
      bodyElement.classList.remove('light', 'dark');
      bodyElement.classList.add(theme);
    }
  }

  private initializeSystemPreferenceListener(): void {
    if (!this.isBrowser()) {
      return;
    }

    this.prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    if (!this.prefersDarkScheme) {
      return;
    }

    const listener = (event: MediaQueryListEvent) => {
      if (this.hasStoredPreference) {
        return;
      }
      const theme = event.matches ? 'dark' : 'light';
      this.updateTheme(theme, false);
    };

    if ('addEventListener' in this.prefersDarkScheme) {
      this.prefersDarkScheme.addEventListener('change', listener);
    } else if ('addListener' in this.prefersDarkScheme) {
      // Fallback for Safari
      (this.prefersDarkScheme as any).addListener(listener);
    }
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }
}
