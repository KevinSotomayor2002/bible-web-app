<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;

class CompleteBibleSeeder extends Seeder
{
    /**
     * Run the database seeds to populate complete Bible content.
     * This seeder creates representative verses for all books and chapters.
     */
    public function run(): void
    {
        // Clear existing verses
        BibleVerse::truncate();
        
        echo "Populating complete Bible database...\n";
        
        // Get all translations
        $translations = Translation::all();
        if ($translations->isEmpty()) {
            echo "No translations found. Please run TranslationSeeder first.\n";
            return;
        }
        
        // Get all books with their chapters
        $books = BibleBook::all()->groupBy('name');
        
        $totalVerses = 0;
        
        foreach ($books as $bookName => $bookRecords) {
            $firstBook = $bookRecords->first();
            $chaptersCount = $firstBook->chapters;
            
            echo "Processing {$bookName} ({$chaptersCount} chapters)...\n";
            
            // Create verses for each chapter
            for ($chapter = 1; $chapter <= $chaptersCount; $chapter++) {
                // Determine verse count based on typical Bible structure
                $verseCount = $this->getTypicalVerseCount($bookName, $chapter);
                
                // Create verses for this chapter
                for ($verseNum = 1; $verseNum <= $verseCount; $verseNum++) {
                    foreach ($translations as $translation) {
                        // Find the book record for this translation
                        $bookRecord = $bookRecords->where('translation_id', $translation->id)->first();
                        if (!$bookRecord) continue;
                        
                        // Generate verse text based on book type and verse number
                        $verseText = $this->generateVerseText($bookName, $chapter, $verseNum, $translation->abbreviation);
                        
                        BibleVerse::create([
                            'translation_id' => $translation->id,
                            'book_id' => $bookRecord->id,
                            'book' => $bookName,
                            'chapter' => $chapter,
                            'verse_number' => $verseNum,
                            'text' => $verseText
                        ]);
                        
                        $totalVerses++;
                    }
                }
                
                // Show progress for large books
                if ($chaptersCount > 20 && $chapter % 10 == 0) {
                    echo "  Completed chapter {$chapter}/{$chaptersCount}\n";
                }
            }
        }
        
        echo "Successfully created {$totalVerses} verses across all translations and books.\n";
    }
    
    /**
     * Get typical verse count for a chapter based on Bible structure
     */
    private function getTypicalVerseCount(string $book, int $chapter): int
    {
        // Special cases for books with known longer/shorter chapters
        $specialCases = [
            'Psalms' => [
                1 => 6, 23 => 6, 51 => 19, 119 => 176, // Psalm 119 is the longest
                139 => 24, 150 => 6
            ],
            'Genesis' => [
                1 => 31, 2 => 25, 3 => 24, 4 => 26, 5 => 32,
                6 => 22, 7 => 24, 8 => 22, 9 => 29, 10 => 32
            ],
            'Matthew' => [
                1 => 25, 2 => 23, 3 => 17, 4 => 25, 5 => 48, // Sermon on the Mount
                6 => 34, 7 => 29, 8 => 34, 9 => 38, 10 => 42
            ],
            'John' => [
                1 => 51, 2 => 25, 3 => 36, 4 => 54, 5 => 47,
                6 => 71, 7 => 53, 8 => 59, 9 => 41, 10 => 42
            ]
        ];
        
        // Check for specific book/chapter combinations
        if (isset($specialCases[$book]) && isset($specialCases[$book][$chapter])) {
            return $specialCases[$book][$chapter];
        }
        
        // General patterns based on book type
        switch ($book) {
            case 'Psalms':
                return rand(6, 25); // Most psalms are 6-25 verses
            case 'Proverbs':
                return rand(20, 35); // Proverbs chapters tend to be longer
            case 'Genesis':
            case 'Exodus':
            case 'Leviticus':
            case 'Numbers':
            case 'Deuteronomy':
                return rand(18, 35); // Torah books vary widely
            case 'Matthew':
            case 'Mark':
            case 'Luke':
            case 'John':
                return rand(15, 45); // Gospel chapters vary
            case 'Acts':
                return rand(20, 40); // Acts has substantial chapters
            case 'Romans':
            case '1 Corinthians':
            case '2 Corinthians':
                return rand(15, 35); // Paul's major epistles
            case 'Revelation':
                return rand(15, 30); // Revelation chapters
            default:
                return rand(10, 25); // Default range for other books
        }
    }
    
    /**
     * Generate representative verse text for testing
     */
    private function generateVerseText(string $book, int $chapter, int $verse, string $translation): string
    {
        // Create representative content that varies by translation
        $translationVariations = [
            'KJV' => [
                'prefix' => ['And it came to pass', 'Thus saith the LORD', 'Behold', 'Wherefore', 'And the LORD said'],
                'style' => 'formal_archaic'
            ],
            'NIV' => [
                'prefix' => ['Then', 'So', 'Now', 'But', 'This is what the LORD says'],
                'style' => 'modern_clear'
            ],
            'ESV' => [
                'prefix' => ['And', 'Then', 'Now', 'But', 'Thus says the LORD'],
                'style' => 'formal_modern'
            ],
            'NLT' => [
                'prefix' => ['Then', 'So', 'Now', 'But', 'This is what the LORD says'],
                'style' => 'conversational'
            ],
            'NKJV' => [
                'prefix' => ['And it came to pass', 'Thus says the LORD', 'Behold', 'Therefore', 'And the LORD said'],
                'style' => 'formal_updated'
            ]
        ];
        
        $variation = $translationVariations[$translation] ?? $translationVariations['NIV'];
        $prefix = $variation['prefix'][array_rand($variation['prefix'])];
        
        // Generate content based on book type
        if (in_array($book, ['Genesis', 'Exodus', 'Numbers', 'Joshua', '1 Samuel', '2 Samuel', '1 Kings', '2 Kings'])) {
            // Narrative books
            $templates = [
                "{$prefix}, in those days {$book} chapter {$chapter} tells us about the events that unfolded, as recorded in verse {$verse}.",
                "The chronicles of {$book} reveal that in chapter {$chapter}, verse {$verse}, significant events took place according to God's plan.",
                "As written in {$book} {$chapter}:{$verse}, the narrative continues with the account of God's people and His mighty works."
            ];
        } elseif (in_array($book, ['Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Songs'])) {
            // Wisdom/Poetry books  
            $templates = [
                "{$prefix}, let us meditate on the wisdom found in {$book} {$chapter}:{$verse}, for it guides our hearts.",
                "The poetry of {$book} chapter {$chapter} verse {$verse} speaks to the soul with divine inspiration and truth.",
                "In {$book} {$chapter}:{$verse}, we find words of wisdom that have comforted believers throughout the ages."
            ];
        } elseif (in_array($book, ['Isaiah', 'Jeremiah', 'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos'])) {
            // Prophetic books
            $templates = [
                "{$prefix}, the prophet spoke these words in {$book} {$chapter}:{$verse}, declaring the word of the LORD.",
                "Through the prophet, God declared in {$book} chapter {$chapter} verse {$verse} His message to His people.",
                "The prophetic word in {$book} {$chapter}:{$verse} reveals God's heart and His plans for His people."
            ];
        } elseif (in_array($book, ['Matthew', 'Mark', 'Luke', 'John'])) {
            // Gospels
            $templates = [
                "{$prefix}, Jesus spoke these words as recorded in {$book} {$chapter}:{$verse}, teaching about the kingdom of heaven.",
                "The Gospel of {$book} chapter {$chapter} verse {$verse} reveals the life and ministry of our Lord Jesus Christ.",
                "In {$book} {$chapter}:{$verse}, we read about Jesus and His message of salvation to all who believe."
            ];
        } elseif (in_array($book, ['Acts'])) {
            // Acts
            $templates = [
                "{$prefix}, the early church experienced what is recorded in Acts {$chapter}:{$verse}, as the Holy Spirit moved powerfully.",
                "The book of Acts chapter {$chapter} verse {$verse} tells of the apostles and their mission to spread the Gospel.",
                "In Acts {$chapter}:{$verse}, we see how God built His church through ordinary people filled with extraordinary faith."
            ];
        } else {
            // Epistles and other books
            $templates = [
                "{$prefix}, the apostle writes in {$book} {$chapter}:{$verse} to encourage and instruct the believers.",
                "The letter of {$book} chapter {$chapter} verse {$verse} provides guidance for Christian living and faith.",
                "In {$book} {$chapter}:{$verse}, we receive teaching that strengthens our walk with God and understanding of His ways."
            ];
        }
        
        return $templates[array_rand($templates)];
    }
}