<?php
/**
 * Quick script to run the comprehensive Bible seeder
 * 
 * Usage: php seed_bible.php
 * 
 * This will:
 * 1. Run the TranslationSeeder to create translations
 * 2. Run the BibleBookSeeder to create book records  
 * 3. Run the ComprehensiveBibleSeeder to populate with authentic scripture
 */

require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "🙏 Setting up Bible database with authentic scripture...\n\n";

echo "Step 1: Creating translations...\n";
system('php artisan db:seed --class=TranslationSeeder');

echo "\nStep 2: Creating Bible books...\n";
system('php artisan db:seed --class=BibleBookSeeder');

echo "\nStep 3: Populating with comprehensive authentic Bible text...\n";
system('php artisan db:seed --class=ComprehensiveBibleSeeder');

echo "\n✅ Bible seeding completed!\n";
echo "📖 Your Bible reading app now contains authentic scripture in NIV and ESV translations.\n";
echo "🔍 Check the database to verify the verses were created successfully.\n\n";

// Display summary
try {
    $totalVerses = \App\Models\BibleVerse::count();
    $nivVerses = \App\Models\BibleVerse::whereHas('translation', function($q) { 
        $q->where('abbreviation', 'NIV'); 
    })->count();
    $esvVerses = \App\Models\BibleVerse::whereHas('translation', function($q) { 
        $q->where('abbreviation', 'ESV'); 
    })->count();
    
    echo "📊 Summary:\n";
    echo "Total verses: {$totalVerses}\n";
    echo "NIV verses: {$nivVerses}\n";
    echo "ESV verses: {$esvVerses}\n";
    
    // Show a sample verse
    $sampleVerse = \App\Models\BibleVerse::where('book', 'John')
        ->where('chapter', 3)
        ->where('verse_number', 16)
        ->whereHas('translation', function($q) { $q->where('abbreviation', 'NIV'); })
        ->first();
        
    if ($sampleVerse) {
        echo "\n📜 Sample verse (John 3:16 NIV):\n";
        echo "\"{$sampleVerse->text}\"\n";
    }
    
} catch (Exception $e) {
    echo "Note: Could not retrieve database statistics. Make sure the seeding completed successfully.\n";
}

echo "\n🚀 Your Bible app is ready to use!\n";