<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Translation;
use App\Models\BibleBook;

class BibleBookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing books to avoid duplicates
        BibleBook::truncate();
        
        $books = [
            // Old Testament
            ['name' => 'Genesis', 'order' => 1, 'testament' => 'Old', 'chapters' => 50],
            ['name' => 'Exodus', 'order' => 2, 'testament' => 'Old', 'chapters' => 40],
            ['name' => 'Leviticus', 'order' => 3, 'testament' => 'Old', 'chapters' => 27],
            ['name' => 'Numbers', 'order' => 4, 'testament' => 'Old', 'chapters' => 36],
            ['name' => 'Deuteronomy', 'order' => 5, 'testament' => 'Old', 'chapters' => 34],
            ['name' => 'Joshua', 'order' => 6, 'testament' => 'Old', 'chapters' => 24],
            ['name' => 'Judges', 'order' => 7, 'testament' => 'Old', 'chapters' => 21],
            ['name' => 'Ruth', 'order' => 8, 'testament' => 'Old', 'chapters' => 4],
            ['name' => '1 Samuel', 'order' => 9, 'testament' => 'Old', 'chapters' => 31],
            ['name' => '2 Samuel', 'order' => 10, 'testament' => 'Old', 'chapters' => 24],
            ['name' => '1 Kings', 'order' => 11, 'testament' => 'Old', 'chapters' => 22],
            ['name' => '2 Kings', 'order' => 12, 'testament' => 'Old', 'chapters' => 25],
            ['name' => '1 Chronicles', 'order' => 13, 'testament' => 'Old', 'chapters' => 29],
            ['name' => '2 Chronicles', 'order' => 14, 'testament' => 'Old', 'chapters' => 36],
            ['name' => 'Ezra', 'order' => 15, 'testament' => 'Old', 'chapters' => 10],
            ['name' => 'Nehemiah', 'order' => 16, 'testament' => 'Old', 'chapters' => 13],
            ['name' => 'Esther', 'order' => 17, 'testament' => 'Old', 'chapters' => 10],
            ['name' => 'Job', 'order' => 18, 'testament' => 'Old', 'chapters' => 42],
            ['name' => 'Psalms', 'order' => 19, 'testament' => 'Old', 'chapters' => 150],
            ['name' => 'Proverbs', 'order' => 20, 'testament' => 'Old', 'chapters' => 31],
            ['name' => 'Ecclesiastes', 'order' => 21, 'testament' => 'Old', 'chapters' => 12],
            ['name' => 'Song of Songs', 'order' => 22, 'testament' => 'Old', 'chapters' => 8],
            ['name' => 'Isaiah', 'order' => 23, 'testament' => 'Old', 'chapters' => 66],
            ['name' => 'Jeremiah', 'order' => 24, 'testament' => 'Old', 'chapters' => 52],
            ['name' => 'Lamentations', 'order' => 25, 'testament' => 'Old', 'chapters' => 5],
            ['name' => 'Ezekiel', 'order' => 26, 'testament' => 'Old', 'chapters' => 48],
            ['name' => 'Daniel', 'order' => 27, 'testament' => 'Old', 'chapters' => 12],
            ['name' => 'Hosea', 'order' => 28, 'testament' => 'Old', 'chapters' => 14],
            ['name' => 'Joel', 'order' => 29, 'testament' => 'Old', 'chapters' => 3],
            ['name' => 'Amos', 'order' => 30, 'testament' => 'Old', 'chapters' => 9],
            ['name' => 'Obadiah', 'order' => 31, 'testament' => 'Old', 'chapters' => 1],
            ['name' => 'Jonah', 'order' => 32, 'testament' => 'Old', 'chapters' => 4],
            ['name' => 'Micah', 'order' => 33, 'testament' => 'Old', 'chapters' => 7],
            ['name' => 'Nahum', 'order' => 34, 'testament' => 'Old', 'chapters' => 3],
            ['name' => 'Habakkuk', 'order' => 35, 'testament' => 'Old', 'chapters' => 3],
            ['name' => 'Zephaniah', 'order' => 36, 'testament' => 'Old', 'chapters' => 3],
            ['name' => 'Haggai', 'order' => 37, 'testament' => 'Old', 'chapters' => 2],
            ['name' => 'Zechariah', 'order' => 38, 'testament' => 'Old', 'chapters' => 14],
            ['name' => 'Malachi', 'order' => 39, 'testament' => 'Old', 'chapters' => 4],
            
            // New Testament
            ['name' => 'Matthew', 'order' => 40, 'testament' => 'New', 'chapters' => 28],
            ['name' => 'Mark', 'order' => 41, 'testament' => 'New', 'chapters' => 16],
            ['name' => 'Luke', 'order' => 42, 'testament' => 'New', 'chapters' => 24],
            ['name' => 'John', 'order' => 43, 'testament' => 'New', 'chapters' => 21],
            ['name' => 'Acts', 'order' => 44, 'testament' => 'New', 'chapters' => 28],
            ['name' => 'Romans', 'order' => 45, 'testament' => 'New', 'chapters' => 16],
            ['name' => '1 Corinthians', 'order' => 46, 'testament' => 'New', 'chapters' => 16],
            ['name' => '2 Corinthians', 'order' => 47, 'testament' => 'New', 'chapters' => 13],
            ['name' => 'Galatians', 'order' => 48, 'testament' => 'New', 'chapters' => 6],
            ['name' => 'Ephesians', 'order' => 49, 'testament' => 'New', 'chapters' => 6],
            ['name' => 'Philippians', 'order' => 50, 'testament' => 'New', 'chapters' => 4],
            ['name' => 'Colossians', 'order' => 51, 'testament' => 'New', 'chapters' => 4],
            ['name' => '1 Thessalonians', 'order' => 52, 'testament' => 'New', 'chapters' => 5],
            ['name' => '2 Thessalonians', 'order' => 53, 'testament' => 'New', 'chapters' => 3],
            ['name' => '1 Timothy', 'order' => 54, 'testament' => 'New', 'chapters' => 6],
            ['name' => '2 Timothy', 'order' => 55, 'testament' => 'New', 'chapters' => 4],
            ['name' => 'Titus', 'order' => 56, 'testament' => 'New', 'chapters' => 3],
            ['name' => 'Philemon', 'order' => 57, 'testament' => 'New', 'chapters' => 1],
            ['name' => 'Hebrews', 'order' => 58, 'testament' => 'New', 'chapters' => 13],
            ['name' => 'James', 'order' => 59, 'testament' => 'New', 'chapters' => 5],
            ['name' => '1 Peter', 'order' => 60, 'testament' => 'New', 'chapters' => 5],
            ['name' => '2 Peter', 'order' => 61, 'testament' => 'New', 'chapters' => 3],
            ['name' => '1 John', 'order' => 62, 'testament' => 'New', 'chapters' => 5],
            ['name' => '2 John', 'order' => 63, 'testament' => 'New', 'chapters' => 1],
            ['name' => '3 John', 'order' => 64, 'testament' => 'New', 'chapters' => 1],
            ['name' => 'Jude', 'order' => 65, 'testament' => 'New', 'chapters' => 1],
            ['name' => 'Revelation', 'order' => 66, 'testament' => 'New', 'chapters' => 22],
        ];

        // Create books for each translation
        $translations = Translation::all();
        $bookCount = 0;
        
        foreach ($translations as $translation) {
            foreach ($books as $bookData) {
                BibleBook::create(array_merge($bookData, [
                    'translation_id' => $translation->id,
                ]));
                $bookCount++;
            }
        }
        
        echo "Created {$bookCount} books for " . $translations->count() . " translations (66 books each).\n";
    }
}