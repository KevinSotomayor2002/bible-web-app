<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;
use Illuminate\Support\Facades\Http;

class BSBNewTestamentSeeder extends Seeder
{
    /**
     * Seed the complete New Testament with authentic BSB text from the source API.
     */
    public function run(): void
    {
        // Add BSB translation if it doesn't exist
        $bsb = Translation::firstOrCreate(
            ['abbreviation' => 'BSB'],
            [
                'name' => 'Berean Standard Bible',
                'language' => 'English',
                'is_default' => false
            ]
        );

        echo "Starting BSB New Testament seeding with authentic Bible text...\n";
        echo "Fetching verses from https://bible.helloao.org API...\n";
        
        // Clear existing BSB NT verses
        $ntBooks = BibleBook::where('translation_id', $bsb->id)
                           ->where('testament', 'New')
                           ->get();

        foreach ($ntBooks as $book) {
            BibleVerse::where('translation_id', $bsb->id)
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
                            ->where('translation_id', $bsb->id)
                            ->where('testament', 'New')
                            ->first();
            
            if (!$book) {
                echo "Warning: {$bookName} not found in database\n";
                continue;
            }
            
            $this->seedBookFromAPI($book, $bsb, $totalVerses);
        }
        
        echo "Successfully created {$totalVerses} authentic BSB New Testament verses.\n";
    }
    
    private function seedBookFromAPI($book, $bsb, &$totalVerses)
    {
        echo "Seeding {$book->name} ({$book->chapters} chapters) from API...\n";
        
        // Map book names to API format
        $apiBookName = $this->getAPIBookName($book->name);
        
        for ($chapter = 1; $chapter <= $book->chapters; $chapter++) {
            try {
                // Fetch chapter from API
                $url = "https://bible.helloao.org/api/BSB/{$apiBookName}/{$chapter}.json";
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
                        'translation_id' => $bsb->id,
                        'book_id' => $book->id,
                        'book' => $book->name,
                        'chapter' => $chapter,
                        'verse_number' => $verseData['number'],
                        'text' => $verseData['text']
                    ]);
                    
                    $totalVerses++;
                }
                
                if ($chapter % 5 == 0 || $chapter == $book->chapters) {
                    echo "  Completed chapter {$chapter}/{$book->chapters} ({count($verses)} verses)\n";
                }
                
                // Small delay to be respectful to the API
                usleep(100000); // 100ms
                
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
                // Extract text from content array, handling mixed content types
                $text = $this->extractTextFromContent($item['content']);
                
                if (!empty($text)) {
                    $verses[] = [
                        'number' => $item['number'],
                        'text' => trim($text)
                    ];
                }
            }
        }
        
        return $verses;
    }
    
    private function extractTextFromContent($content)
    {
        $text = '';
        
        foreach ($content as $part) {
            if (is_string($part)) {
                $text .= $part;
            } elseif (is_array($part) && isset($part['text'])) {
                $text .= $part['text'];
            }
            // Skip footnotes and other non-text elements
        }
        
        return $text;
    }
}