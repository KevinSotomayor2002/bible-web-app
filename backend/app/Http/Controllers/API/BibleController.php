<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\BibleVerse;
use App\Models\BibleBook;
use App\Models\Translation;

class BibleController extends Controller
{
    public function getTranslations()
    {
        try {
            $translations = Translation::orderBy('is_default', 'desc')
                                     ->orderBy('id')
                                     ->get(['id', 'name', 'abbreviation', 'language', 'is_default']);
            
            return response()->json([
                'success' => true,
                'data' => $translations->map(function($translation) {
                    return [
                        'code' => $translation->abbreviation,
                        'name' => $translation->name,
                        'language' => $translation->language,
                        'is_default' => (bool)$translation->is_default
                    ];
                })
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving translations: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getBooks($translation = null)
    {
        try {
            // If no translation specified, use default
            if (!$translation) {
                $translationRecord = Translation::where('is_default', true)->first();
                if (!$translationRecord) {
                    $translationRecord = Translation::first();
                }
            } else {
                $translationRecord = Translation::where('abbreviation', $translation)->first();
                if (!$translationRecord) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Translation not found'
                    ], 404);
                }
            }

            $books = BibleBook::where('translation_id', $translationRecord->id)
                              ->orderBy('order')
                              ->get(['name', 'testament', 'chapters']);
            
            return response()->json([
                'success' => true,
                'data' => $books
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving books: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getChapter($translationOrBook, $bookOrChapter = null, $chapter = null)
    {
        try {
            // Handle both routes: /bible/chapter/{book}/{chapter} and /bible/{translation}/chapter/{book}/{chapter}
            if ($chapter === null) {
                // Default translation route: /bible/chapter/{book}/{chapter}
                $book = $translationOrBook;
                $chapter = $bookOrChapter;
                $translationRecord = Translation::where('is_default', true)->first();
                if (!$translationRecord) {
                    $translationRecord = Translation::first();
                }
            } else {
                // Translation-specific route: /bible/{translation}/chapter/{book}/{chapter}
                $translation = $translationOrBook;
                $book = $bookOrChapter;
                $translationRecord = Translation::where('abbreviation', $translation)->first();
                if (!$translationRecord) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Translation not found'
                    ], 404);
                }
            }

            $verses = BibleVerse::where('translation_id', $translationRecord->id)
                               ->where('book', $book)
                               ->where('chapter', $chapter)
                               ->orderBy('verse_number')
                               ->get(['verse_number', 'text', 'words_of_jesus']);
            
            if ($verses->isEmpty()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Chapter not found'
                ], 404);
            }
            
            return response()->json([
                'success' => true,
                'data' => [
                    'book' => $book,
                    'chapter' => (int)$chapter,
                    'translation' => $translationRecord->abbreviation,
                    'verses' => $verses->map(function($verse) {
                        return [
                            'number' => $verse->verse_number,
                            'text' => $verse->text,
                            'words_of_jesus' => (bool)$verse->words_of_jesus
                        ];
                    })
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving chapter: ' . $e->getMessage()
            ], 500);
        }
    }

    public function getVerseOfTheDay()
    {
        try {
            // Get default translation
            $translation = Translation::where('is_default', true)->first();
            if (!$translation) {
                $translation = Translation::first();
            }

            // Try to get a verse from the database first
            $verse = BibleVerse::where('translation_id', $translation->id)
                              ->inRandomOrder()
                              ->first();
            
            if ($verse) {
                return response()->json([
                    'success' => true,
                    'data' => [
                        'verse' => $verse->text,
                        'reference' => $verse->book . ' ' . $verse->chapter . ':' . $verse->verse_number,
                        'book' => $verse->book,
                        'chapter' => $verse->chapter,
                        'verse_number' => $verse->verse_number,
                        'testament' => $verse->book_id ? BibleBook::find($verse->book_id)->testament : 'New',
                        'translation' => $translation->abbreviation
                    ]
                ]);
            }

            // Fallback if no verses in database yet
            $fallbackVerse = [
                'verse' => "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
                'reference' => "John 3:16",
                'book' => "John",
                'chapter' => 3,
                'verse_number' => 16,
                'testament' => "New",
                'translation' => $translation->abbreviation
            ];

            return response()->json([
                'success' => true,
                'data' => $fallbackVerse
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving verse of the day: ' . $e->getMessage()
            ], 500);
        }
    }

    public function searchVerses(Request $request, $translation = null)
    {
        try {
            $query = $request->input('q');
            if (!$query) {
                return response()->json([
                    'success' => false,
                    'message' => 'Search query required'
                ], 400);
            }

            // Get translation
            if (!$translation) {
                $translationRecord = Translation::where('is_default', true)->first();
            } else {
                $translationRecord = Translation::where('abbreviation', $translation)->first();
            }

            if (!$translationRecord) {
                return response()->json([
                    'success' => false,
                    'message' => 'Translation not found'
                ], 404);
            }

            // Search verses (this will be empty until we have actual verse data)
            $verses = BibleVerse::where('translation_id', $translationRecord->id)
                               ->where('text', 'LIKE', '%' . $query . '%')
                               ->limit(50)
                               ->get();
            
            return response()->json([
                'success' => true,
                'data' => $verses->map(function($verse) use ($translationRecord) {
                    return [
                        'verse' => $verse->text,
                        'reference' => $verse->book . ' ' . $verse->chapter . ':' . $verse->verse_number,
                        'book' => $verse->book,
                        'chapter' => $verse->chapter,
                        'verse_number' => $verse->verse_number,
                        'translation' => $translationRecord->abbreviation
                    ];
                })
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error searching verses: ' . $e->getMessage()
            ], 500);
        }
    }
}