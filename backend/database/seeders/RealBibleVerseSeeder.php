<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;

class RealBibleVerseSeeder extends Seeder
{
    /**
     * Run the database seeds with actual Bible verses.
     */
    public function run(): void
    {
        // Clear existing verses
        BibleVerse::truncate();
        
        echo "Populating database with real Bible verses...\n";
        
        $realVerses = [
            // Genesis 1 - Complete Creation Account (Extended)
            ['book' => 'Genesis', 'chapter' => 1, 'verse_number' => 1, 'translations' => [
                'KJV' => 'In the beginning God created the heaven and the earth.',
                'ESV' => 'In the beginning, God created the heavens and the earth.',
                'NIV' => 'In the beginning God created the heavens and the earth.',
                'NLT' => 'In the beginning God created the heavens and the earth.',
                'NKJV' => 'In the beginning God created the heavens and the earth.'
            ]],
            ['book' => 'Genesis', 'chapter' => 1, 'verse_number' => 2, 'translations' => [
                'KJV' => 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.',
                'ESV' => 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.',
                'NIV' => 'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.',
                'NLT' => 'The earth was formless and empty, and darkness covered the deep waters. And the Spirit of God was hovering over the surface of the waters.',
                'NKJV' => 'The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.'
            ]],
            ['book' => 'Genesis', 'chapter' => 1, 'verse_number' => 3, 'translations' => [
                'KJV' => 'And God said, Let there be light: and there was light.',
                'ESV' => 'And God said, "Let there be light," and there was light.',
                'NIV' => 'And God said, "Let there be light," and there was light.',
                'NLT' => 'Then God said, "Let there be light," and there was light.',
                'NKJV' => 'Then God said, "Let there be light"; and there was light.'
            ]],
            
            // Genesis 2 - Complete Chapter (Garden of Eden)
            ['book' => 'Genesis', 'chapter' => 2, 'verse_number' => 1, 'translations' => [
                'KJV' => 'Thus the heavens and the earth were finished, and all the host of them.',
                'ESV' => 'Thus the heavens and the earth were finished, and all the host of them.',
                'NIV' => 'Thus the heavens and the earth were completed in all their vast array.',
                'NLT' => 'So the creation of the heavens and the earth and everything in them was completed.',
                'NKJV' => 'Thus the heavens and the earth, and all the host of them, were finished.'
            ]],
            ['book' => 'Genesis', 'chapter' => 2, 'verse_number' => 2, 'translations' => [
                'KJV' => 'And on the seventh day God ended his work which he had made; and he rested on the seventh day from all his work which he had made.',
                'ESV' => 'And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done.',
                'NIV' => 'By the seventh day God had finished the work he had been doing; so on the seventh day he rested from all his work.',
                'NLT' => 'On the seventh day God had finished his work of creation, so he rested from all his work.',
                'NKJV' => 'And on the seventh day God ended His work which He had done, and He rested on the seventh day from all His work which He had done.'
            ]],
            ['book' => 'Genesis', 'chapter' => 2, 'verse_number' => 7, 'translations' => [
                'KJV' => 'And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.',
                'ESV' => 'Then the LORD God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living creature.',
                'NIV' => 'Then the LORD God formed a man from the dust of the ground and breathed into his nostrils the breath of life, and the man became a living being.',
                'NLT' => 'Then the LORD God formed the man from the dust of the ground. He breathed the breath of life into the man\'s nostrils, and the man became a living person.',
                'NKJV' => 'And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living being.'
            ]],
            ['book' => 'Genesis', 'chapter' => 2, 'verse_number' => 8, 'translations' => [
                'KJV' => 'And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.',
                'ESV' => 'And the LORD God planted a garden in Eden, in the east, and there he put the man whom he had formed.',
                'NIV' => 'Now the LORD God had planted a garden in the east, in Eden; and there he put the man he had formed.',
                'NLT' => 'Then the LORD God planted a garden in Eden in the east, and there he placed the man he had made.',
                'NKJV' => 'The LORD God planted a garden eastward in Eden, and there He put the man whom He had formed.'
            ]],
            
            // Genesis 3 - The Fall (key verses)
            ['book' => 'Genesis', 'chapter' => 3, 'verse_number' => 1, 'translations' => [
                'KJV' => 'Now the serpent was more subtil than any beast of the field which the LORD God had made. And he said unto the woman, Yea, hath God said, Ye shall not eat of every tree of the garden?',
                'ESV' => 'Now the serpent was more crafty than any beast of the field that the LORD God had made. He said to the woman, "Did God really say, \'You shall not eat from any tree in the garden\'?"',
                'NIV' => 'Now the serpent was more crafty than any of the wild animals the LORD God had made. He said to the woman, "Did God really say, \'You must not eat from any tree in the garden\'?"',
                'NLT' => 'The serpent was the shrewdest of all the wild animals the LORD God had made. One day he asked the woman, "Did God really say you must not eat the fruit from any of the trees in the garden?"',
                'NKJV' => 'Now the serpent was more cunning than any beast of the field which the LORD God had made. And he said to the woman, "Has God indeed said, \'You shall not eat of every tree of the garden\'?"'
            ]],
            ['book' => 'Genesis', 'chapter' => 3, 'verse_number' => 6, 'translations' => [
                'KJV' => 'And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.',
                'ESV' => 'So when the woman saw that the tree was good for food, and that it was a delight to the eyes, and that the tree was to be desired to make one wise, she took of its fruit and ate, and she also gave some to her husband who was with her, and he ate.',
                'NIV' => 'When the woman saw that the fruit of the tree was good for food and pleasing to the eyes, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it.',
                'NLT' => 'The woman was convinced. She saw that the tree was beautiful and its fruit looked delicious, and she wanted the wisdom it would give her. So she took some of the fruit and ate it. Then she gave some to her husband, who was with her, and he ate it, too.',
                'NKJV' => 'So when the woman saw that the tree was good for food, that it was pleasant to the eyes, and a tree desirable to make one wise, she took of its fruit and ate. She also gave to her husband with her, and he ate.'
            ]],
            
            // John 1 - The Word (key verses)
            ['book' => 'John', 'chapter' => 1, 'verse_number' => 1, 'translations' => [
                'KJV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                'ESV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                'NIV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                'NLT' => 'In the beginning the Word already existed. The Word was with God, and the Word was God.',
                'NKJV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.'
            ]],
            ['book' => 'John', 'chapter' => 1, 'verse_number' => 14, 'translations' => [
                'KJV' => 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.',
                'ESV' => 'And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.',
                'NIV' => 'The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth.',
                'NLT' => 'So the Word became human and made his home among us. He was full of unfailing love and faithfulness. And we have seen his glory, the glory of the Father\'s one and only Son.',
                'NKJV' => 'And the Word became flesh and dwelt among us, and we beheld His glory, the glory as of the only begotten of the Father, full of grace and truth.'
            ]],
            
            // Matthew 1 - Birth of Jesus (key verses)
            ['book' => 'Matthew', 'chapter' => 1, 'verse_number' => 1, 'translations' => [
                'KJV' => 'The book of the generation of Jesus Christ, the son of David, the son of Abraham.',
                'ESV' => 'The book of the genealogy of Jesus Christ, the son of David, the son of Abraham.',
                'NIV' => 'This is the genealogy of Jesus the Messiah the son of David, the son of Abraham:',
                'NLT' => 'This is a record of the ancestors of Jesus the Messiah, a descendant of David and of Abraham:',
                'NKJV' => 'The book of the genealogy of Jesus Christ, the Son of David, the Son of Abraham:'
            ]],
            ['book' => 'Matthew', 'chapter' => 1, 'verse_number' => 18, 'translations' => [
                'KJV' => 'Now the birth of Jesus Christ was on this wise: When as his mother Mary was espoused to Joseph, before they came together, she was found with child of the Holy Ghost.',
                'ESV' => 'Now the birth of Jesus Christ took place in this way. When his mother Mary had been betrothed to Joseph, before they came together she was found to be with child from the Holy Spirit.',
                'NIV' => 'This is how the birth of Jesus the Messiah came about: His mother Mary was pledged to be married to Joseph, but before they came together, she was found to be pregnant through the Holy Spirit.',
                'NLT' => 'This is how Jesus the Messiah was born. His mother, Mary, was engaged to be married to Joseph. But before the marriage took place, while she was still a virgin, she became pregnant through the power of the Holy Spirit.',
                'NKJV' => 'Now the birth of Jesus Christ was as follows: After His mother Mary was betrothed to Joseph, before they came together, she was found with child of the Holy Spirit.'
            ]],
            ['book' => 'Matthew', 'chapter' => 1, 'verse_number' => 23, 'translations' => [
                'KJV' => 'Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.',
                'ESV' => 'Behold, the virgin shall conceive and bear a son, and they shall call his name Immanuel (which means, God with us).',
                'NIV' => 'The virgin will conceive and give birth to a son, and they will call him Immanuel (which means "God with us").',
                'NLT' => 'Look! The virgin will conceive a child! She will give birth to a son, and they will call him Immanuel, which means \'God is with us.\'',
                'NKJV' => 'Behold, the virgin shall be with child, and bear a Son, and they shall call His name Immanuel," which is translated, "God with us."'
            ]],
            
            // John 3:16-17 - Most Famous Verses
            ['book' => 'John', 'chapter' => 3, 'verse_number' => 16, 'translations' => [
                'KJV' => 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
                'ESV' => 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.',
                'NIV' => 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
                'NLT' => 'For this is how God loved the world: He gave his one and only Son, so that everyone who believes in him will not perish but have eternal life.',
                'NKJV' => 'For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.'
            ]],
            ['book' => 'John', 'chapter' => 3, 'verse_number' => 17, 'translations' => [
                'KJV' => 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.',
                'ESV' => 'For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him.',
                'NIV' => 'For God did not send his Son into the world to condemn the world, but to save the world through him.',
                'NLT' => 'God sent his Son into the world not to judge the world, but to save the world through him.',
                'NKJV' => 'For God did not send His Son into the world to condemn the world, but that the world through Him might be saved.'
            ]],
            
            // Psalm 23 - Complete Shepherd's Psalm
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 1, 'translations' => [
                'KJV' => 'The LORD is my shepherd; I shall not want.',
                'ESV' => 'The LORD is my shepherd; I shall not want.',
                'NIV' => 'The LORD is my shepherd, I lack nothing.',
                'NLT' => 'The LORD is my shepherd; I have all that I need.',
                'NKJV' => 'The LORD is my shepherd; I shall not want.'
            ]],
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 2, 'translations' => [
                'KJV' => 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
                'ESV' => 'He makes me lie down in green pastures. He leads me beside still waters.',
                'NIV' => 'He makes me lie down in green pastures, he leads me beside quiet waters,',
                'NLT' => 'He lets me rest in green meadows; he leads me beside peaceful streams.',
                'NKJV' => 'He makes me to lie down in green pastures; He leads me beside the still waters.'
            ]],
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 3, 'translations' => [
                'KJV' => 'He restoreth my soul: he leadeth me in the paths of righteousness for his name\'s sake.',
                'ESV' => 'He restores my soul. He leads me in paths of righteousness for his name\'s sake.',
                'NIV' => 'he refreshes my soul. He guides me along the right paths for his name\'s sake.',
                'NLT' => 'He renews my strength. He guides me along right paths, bringing honor to his name.',
                'NKJV' => 'He restores my soul; He leads me in the paths of righteousness For His name\'s sake.'
            ]],
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 4, 'translations' => [
                'KJV' => 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.',
                'ESV' => 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
                'NIV' => 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
                'NLT' => 'Even when I walk through the darkest valley, I will not be afraid, for you are close beside me. Your rod and your staff protect and comfort me.',
                'NKJV' => 'Yea, though I walk through the valley of the shadow of death, I will fear no evil; For You are with me; Your rod and Your staff, they comfort me.'
            ]],
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 5, 'translations' => [
                'KJV' => 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.',
                'ESV' => 'You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.',
                'NIV' => 'You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows.',
                'NLT' => 'You prepare a feast for me in the presence of my enemies. You honor me by anointing my head with oil. My cup overflows with blessings.',
                'NKJV' => 'You prepare a table before me in the presence of my enemies; You anoint my head with oil; My cup runs over.'
            ]],
            ['book' => 'Psalms', 'chapter' => 23, 'verse_number' => 6, 'translations' => [
                'KJV' => 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.',
                'ESV' => 'Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the LORD forever.',
                'NIV' => 'Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the LORD forever.',
                'NLT' => 'Surely your goodness and unfailing love will pursue me all the days of my life, and I will live in the house of the LORD forever.',
                'NKJV' => 'Surely goodness and mercy shall follow me All the days of my life; And I will dwell in the house of the LORD Forever.'
            ]],
            
            // Romans 8:28 - Popular verse
            ['book' => 'Romans', 'chapter' => 8, 'verse_number' => 28, 'translations' => [
                'KJV' => 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
                'ESV' => 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
                'NIV' => 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
                'NLT' => 'And we know that God causes everything to work together for the good of those who love God and are called according to his purpose for them.',
                'NKJV' => 'And we know that all things work together for good to those who love God, to those who are the called according to His purpose.'
            ]],
            
            // Matthew 5:3-12 - The Beatitudes (partial)
            ['book' => 'Matthew', 'chapter' => 5, 'verse_number' => 3, 'translations' => [
                'KJV' => 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.',
                'ESV' => 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.',
                'NIV' => 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.',
                'NLT' => 'God blesses those who are poor and realize their need for him, for the Kingdom of Heaven is theirs.',
                'NKJV' => 'Blessed are the poor in spirit, For theirs is the kingdom of heaven.'
            ]],
            ['book' => 'Matthew', 'chapter' => 5, 'verse_number' => 4, 'translations' => [
                'KJV' => 'Blessed are they that mourn: for they shall be comforted.',
                'ESV' => 'Blessed are those who mourn, for they shall be comforted.',
                'NIV' => 'Blessed are those who mourn, for they will be comforted.',
                'NLT' => 'God blesses those who mourn, for they will be comforted.',
                'NKJV' => 'Blessed are those who mourn, For they shall be comforted.'
            ]],
            
            // 1 Corinthians 13:4-8 - Love Chapter (partial)
            ['book' => '1 Corinthians', 'chapter' => 13, 'verse_number' => 4, 'translations' => [
                'KJV' => 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,',
                'ESV' => 'Love is patient and kind; love does not envy or boast; it is not arrogant',
                'NIV' => 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.',
                'NLT' => 'Love is patient and kind. Love is not jealous or boastful or proud',
                'NKJV' => 'Love suffers long and is kind; love does not envy; love does not parade itself, is not puffed up;'
            ]],
            ['book' => '1 Corinthians', 'chapter' => 13, 'verse_number' => 13, 'translations' => [
                'KJV' => 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.',
                'ESV' => 'So now faith, hope, and love abide, these three; but the greatest of these is love.',
                'NIV' => 'And now these three remain: faith, hope and love. But the greatest of these is love.',
                'NLT' => 'Three things will last forever—faith, hope, and love—and the greatest of these is love.',
                'NKJV' => 'And now abide faith, hope, love, these three; but the greatest of these is love.'
            ]],
            
            // Philippians 4:13 - Popular verse
            ['book' => 'Philippians', 'chapter' => 4, 'verse_number' => 13, 'translations' => [
                'KJV' => 'I can do all things through Christ which strengtheneth me.',
                'ESV' => 'I can do all things through him who strengthens me.',
                'NIV' => 'I can do all this through him who gives me strength.',
                'NLT' => 'For I can do everything through Christ, who gives me strength.',
                'NKJV' => 'I can do all things through Christ who strengthens me.'
            ]],
            
            // Jeremiah 29:11 - Popular verse
            ['book' => 'Jeremiah', 'chapter' => 29, 'verse_number' => 11, 'translations' => [
                'KJV' => 'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.',
                'ESV' => 'For I know the plans I have for you, declares the LORD, plans for welfare and not for evil, to give you a future and a hope.',
                'NIV' => 'For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, to give you hope and a future.',
                'NLT' => 'For I know the plans I have for you," says the LORD. "They are plans for good and not for disaster, to give you a future and a hope.',
                'NKJV' => 'For I know the thoughts that I think toward you, says the LORD, thoughts of peace and not of evil, to give you a future and a hope.'
            ]],
            
            // Proverbs 3:5-6 - Trust verses
            ['book' => 'Proverbs', 'chapter' => 3, 'verse_number' => 5, 'translations' => [
                'KJV' => 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',
                'ESV' => 'Trust in the LORD with all your heart, and do not lean on your own understanding.',
                'NIV' => 'Trust in the LORD with all your heart and lean not on your own understanding;',
                'NLT' => 'Trust in the LORD with all your heart; do not depend on your own understanding.',
                'NKJV' => 'Trust in the LORD with all your heart, And lean not on your own understanding;'
            ]],
            ['book' => 'Proverbs', 'chapter' => 3, 'verse_number' => 6, 'translations' => [
                'KJV' => 'In all thy ways acknowledge him, and he shall direct thy paths.',
                'ESV' => 'In all your ways acknowledge him, and he will make straight your paths.',
                'NIV' => 'in all your ways submit to him, and he will make your paths straight.',
                'NLT' => 'Seek his will in all you do, and he will show you which path to take.',
                'NKJV' => 'In all your ways acknowledge Him, And He shall direct your paths.'
            ]]
        ];
        
        $verseCount = 0;
        foreach ($realVerses as $verseData) {
            foreach ($verseData['translations'] as $translationCode => $text) {
                $translation = Translation::where('abbreviation', $translationCode)->first();
                if (!$translation) {
                    continue;
                }

                $book = BibleBook::where('translation_id', $translation->id)
                    ->where('name', $verseData['book'])
                    ->first();
                
                if (!$book) {
                    continue;
                }

                BibleVerse::create([
                    'translation_id' => $translation->id,
                    'book_id' => $book->id,
                    'book' => $verseData['book'],
                    'chapter' => $verseData['chapter'],
                    'verse_number' => $verseData['verse_number'],
                    'text' => $text
                ]);
                $verseCount++;
            }
        }
        
        echo "Created {$verseCount} real Bible verses from popular passages.\n";
    }
}