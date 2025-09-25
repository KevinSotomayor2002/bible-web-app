// Bible Reader specific interfaces
export interface BibleVerseText {
  number?: number;
  verse_number?: number; // Added for compatibility
  text: string;
  words_of_jesus?: boolean;
  // Additional properties for compatibility with BibleVerse
  verse: string;
  reference?: string;
  book: string;
  chapter: number;
  testament?: string;
  translation?: string;
}

export type Testament = 'Old' | 'New';

export interface CachedChapter {
  key: string;
  data: any;
  timestamp: number;
}

export interface Bookmark {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  createdAt: Date;
}

export interface HistoryEntry {
  book: string;
  chapter: number;
  timestamp: Date;
  translation: string;
}

export type FontSize = 'small' | 'medium' | 'large';

export interface UserPreferences {
  fontSize: FontSize;
  theme: 'light' | 'dark';
  showVerseNumbers: boolean;
  autoScrollEnabled: boolean;
}

export interface ReadingStats {
  chaptersRead: number;
  booksStarted: Set<string>;
  totalTime: number;
}