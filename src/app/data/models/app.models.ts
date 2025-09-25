import { Translation } from './bible.models';

export interface AppState {
  activeTranslation: Translation | null;
  activeBook: string | null;
  activeChapter: number | null;
  theme: 'light' | 'dark';
  isOnline: boolean;
  isLoading: boolean;
  lastError: string | null;
}

export interface UserPreferences {
  preferredTranslation: string;
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  showVerseNumbers: boolean;
  highlightWordsOfJesus: boolean;
  enableRedLetter: boolean;
}

export interface NavigationState {
  sidebarCollapsed: boolean;
  showFloatingLogo: boolean;
  currentRoute: string;
  isOrthodoxRoute: boolean;
}

export type ThemeMode = 'light' | 'dark' | 'system';