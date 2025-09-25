<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BibleVerse extends Model
{
    protected $fillable = [
        'translation_id',
        'book_id',
        'book',
        'chapter', 
        'verse_number',
        'text'
    ];

    // Relationships
    public function translation()
    {
        return $this->belongsTo(Translation::class);
    }

    public function bibleBook()
    {
        return $this->belongsTo(BibleBook::class, 'book_id');
    }

    // Get verses by book and chapter for a specific translation
    public static function getChapter($translationId, $book, $chapter)
    {
        return self::where('translation_id', $translationId)
                  ->where('book', $book)
                  ->where('chapter', $chapter)
                  ->orderBy('verse_number')
                  ->get();
    }

    // Get random verse for daily verse
    public static function getRandomVerse($translationId = null)
    {
        $query = self::query();
        if ($translationId) {
            $query->where('translation_id', $translationId);
        }
        return $query->inRandomOrder()->first();
    }
}
