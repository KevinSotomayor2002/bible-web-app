export interface BibleVerse {
  verse: string;
  reference?: string;
  book: string;
  chapter: number;
  verse_number: number;
  testament?: string;
  text: string;
  translation?: string;
  book_name?: string;
  words_of_jesus?: boolean;
  id?: number;
}

export interface BibleBook {
  name: string;
  code: string;
  testament: 'Old' | 'New';
  order: number;
  chapters: number;
  chapters_count?: number;
  id?: number;
}

export interface Translation {
  id?: number;
  code: string;
  name: string;
  language: string;
  description?: string;
  is_default: boolean; // Made required for compatibility
}

export interface ChapterResponse {
  chapter: number;
  book: string;
  book_name: string;
  verses: BibleVerse[];
  translation?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface SearchQuery {
  query: string;
  translation?: string;
  book?: string;
  testament?: 'Old' | 'New';
}

export interface SearchResult extends BibleVerse {
  relevance_score?: number;
  highlighted_text?: string;
}