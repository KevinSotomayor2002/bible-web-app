<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;
use Illuminate\Support\Facades\Http;

class KJVNewTestamentSeeder extends Seeder
{
    /**
     * Seed the complete New Testament with authentic KJV text from the API.
     */
    public function run(): void
    {
        // Get KJV translation
        $kjv = Translation::where('abbreviation', 'KJV')->first();
        if (!$kjv) {
            echo "KJV translation not found. Please run TranslationSeeder first.\n";
            return;
        }

        echo "Starting KJV New Testament seeding with authentic Bible text from API...\n";
        echo "Fetching verses from https://bible.helloao.org/api/eng_kjv/...\n";
        
        // Clear existing KJV NT verses
        $ntBooks = BibleBook::where('translation_id', $kjv->id)
                           ->where('testament', 'New')
                           ->get();

        foreach ($ntBooks as $book) {
            BibleVerse::where('translation_id', $kjv->id)
                     ->where('book_id', $book->id)
                     ->delete();
        }
        
        $totalVerses = 0;
        $ntBooksOrder = [
            'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans',
            '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
            'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians',
            '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews',
            'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 
            'Jude', 'Revelation'
        ];
        
        // Process each NT book
        foreach ($ntBooksOrder as $bookName) {
            $book = BibleBook::where('name', $bookName)
                            ->where('translation_id', $kjv->id)
                            ->where('testament', 'New')
                            ->first();
            
            if (!$book) {
                echo "Warning: {$bookName} not found in database\n";
                continue;
            }
            
            $this->seedBookFromAPI($book, $kjv, $totalVerses);
        }
        
        echo "Successfully created {$totalVerses} authentic KJV New Testament verses.\n";
    }
    
    private function seedBookFromAPI($book, $kjv, &$totalVerses)
    {
        echo "Seeding {$book->name} ({$book->chapters} chapters) from KJV API...\n";
        
        // Map book names to API format
        $apiBookName = $this->getAPIBookName($book->name);
        
        for ($chapter = 1; $chapter <= $book->chapters; $chapter++) {
            try {
                // Fetch chapter from API
                $url = "https://bible.helloao.org/api/eng_kjv/{$apiBookName}/{$chapter}.json";
                $response = Http::timeout(30)->get($url);
                
                if (!$response->successful()) {
                    echo "  Warning: Failed to fetch {$book->name} {$chapter} from API\n";
                    continue;
                }
                
                $data = $response->json();
                $verses = $this->extractVersesFromChapter($data['chapter']['content'] ?? []);
                
                // Insert verses into database
                foreach ($verses as $verseData) {
                    BibleVerse::create([
                        'translation_id' => $kjv->id,
                        'book_id' => $book->id,
                        'book' => $book->name,
                        'chapter' => $chapter,
                        'verse_number' => $verseData['number'],
                        'text' => $verseData['text'],
                        'words_of_jesus' => $verseData['words_of_jesus'] ?? false
                    ]);
                    
                    $totalVerses++;
                }
                
                if ($chapter % 5 == 0 || $chapter == $book->chapters) {
                    echo "  Completed chapter {$chapter}/{$book->chapters} (" . count($verses) . " verses)\n";
                }
                
                // Small delay to be respectful to the API
                usleep(200000); // 200ms
                
            } catch (\Exception $e) {
                echo "  Error fetching {$book->name} {$chapter}: {$e->getMessage()}\n";
                continue;
            }
        }
    }
    
    private function getAPIBookName($bookName)
    {
        // Map our book names to API format
        $mapping = [
            '1 Corinthians' => '1Corinthians',
            '2 Corinthians' => '2Corinthians', 
            '1 Thessalonians' => '1Thessalonians',
            '2 Thessalonians' => '2Thessalonians',
            '1 Timothy' => '1Timothy',
            '2 Timothy' => '2Timothy',
            '1 Peter' => '1Peter',
            '2 Peter' => '2Peter',
            '1 John' => '1John',
            '2 John' => '2John',
            '3 John' => '3John'
        ];
        
        return $mapping[$bookName] ?? $bookName;
    }
    
    private function extractVersesFromChapter($content)
    {
        $verses = [];
        
        foreach ($content as $item) {
            if ($item['type'] === 'verse' && isset($item['number']) && isset($item['content'])) {
                // Extract text and wordsOfJesus flag from content array
                $textData = $this->extractTextAndMetaFromContent($item['content']);
                
                if (!empty($textData['text'])) {
                    $verses[] = [
                        'number' => $item['number'],
                        'text' => trim($textData['text']),
                        'words_of_jesus' => $textData['words_of_jesus'] ?? false
                    ];
                }
            }
        }
        
        return $verses;
    }
    
    private function extractTextAndMetaFromContent($content)
    {
        $text = '';
        $wordsOfJesus = false;
        
        foreach ($content as $part) {
            if (is_string($part)) {
                $text .= $part;
            } elseif (is_array($part) && isset($part['text'])) {
                $text .= $part['text'];
                // Check if this part is marked as words of Jesus
                if (isset($part['wordsOfJesus']) && $part['wordsOfJesus']) {
                    $wordsOfJesus = true;
                }
            }
            // Skip footnotes and other non-text elements
        }
        
        // Clean up paragraph markers and extra whitespace
        $text = preg_replace('/^¶\s*/', '', $text);
        $text = preg_replace('/\s+/', ' ', $text);
        
        return [
            'text' => $text,
            'words_of_jesus' => $wordsOfJesus
        ];
    }
    
    private function extractTextFromContent($content)
    {
        $result = $this->extractTextAndMetaFromContent($content);
        return $result['text'];
    }
}