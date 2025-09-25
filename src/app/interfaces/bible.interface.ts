export interface BibleVerse {
  verse: string;
  reference: string;
  book: string;
  chapter: number;
  verse_number: number;
  testament: string;
  translation: string;
}

export interface BibleBook {
  name: string;
  testament: string;
  chapters: number;
}

export interface Translation {
  code: string;
  name: string;
  language: string;
  is_default: boolean;
}

export interface ChapterResponse {
  book: string;
  chapter: number;
  translation: string;
  verses: Array<{
    number: number;
    text: string;
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}