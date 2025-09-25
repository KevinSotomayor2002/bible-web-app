<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TranslationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing translations to avoid duplicates
        \App\Models\Translation::truncate();
        
        $translations = [
            // English Translations (from API)
            [
                'name' => 'King James Version',
                'abbreviation' => 'KJV',
                'language' => 'English',
                'is_default' => true,
            ],
            [
                'name' => 'Berean Standard Bible',
                'abbreviation' => 'BSB',
                'language' => 'English',
                'is_default' => false,
            ],
            [
                'name' => 'American Standard Version',
                'abbreviation' => 'ASV',
                'language' => 'English',
                'is_default' => false,
            ],
            [
                'name' => 'World English Bible',
                'abbreviation' => 'WEB',
                'language' => 'English',
                'is_default' => false,
            ],
            [
                'name' => 'NET Bible',
                'abbreviation' => 'NET',
                'language' => 'English',
                'is_default' => false,
            ],
            
            // Spanish Translations (from API)
            [
                'name' => 'Reina Valera 1909',
                'abbreviation' => 'RV1909',
                'language' => 'Spanish',
                'is_default' => false,
            ],
            [
                'name' => 'La Biblia en Español Sencillo',
                'abbreviation' => 'BES',
                'language' => 'Spanish',
                'is_default' => false,
            ],
            [
                'name' => 'Santa Biblia libre para el mundo',
                'abbreviation' => 'BLM',
                'language' => 'Spanish',
                'is_default' => false,
            ],
            
            // French Translations (from API)
            [
                'name' => 'Louis Segond 1910',
                'abbreviation' => 'LSG',
                'language' => 'French',
                'is_default' => false,
            ],
            [
                'name' => 'Bible J.N. Darby',
                'abbreviation' => 'JND',
                'language' => 'French',
                'is_default' => false,
            ],
            
            // German Translations (from API)
            [
                'name' => 'Lutherbibel 1912',
                'abbreviation' => 'L12',
                'language' => 'German',
                'is_default' => false,
            ],
            [
                'name' => 'Elberfelder Übersetzung',
                'abbreviation' => 'ELB',
                'language' => 'German',
                'is_default' => false,
            ],
            
            // Chinese Translations (from API)
            [
                'name' => '新标点和合本',
                'abbreviation' => 'CUV',
                'language' => 'Chinese',
                'is_default' => false,
            ],
            [
                'name' => 'Biblica® 圣经当代译本',
                'abbreviation' => 'CCB',
                'language' => 'Chinese',
                'is_default' => false,
            ],
        ];

        foreach ($translations as $translation) {
            \App\Models\Translation::create($translation);
        }
        
        echo "Created " . count($translations) . " translations.\n";
    }
}
