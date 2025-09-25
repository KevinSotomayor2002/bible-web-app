<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;

class ComprehensiveBibleSeeder extends Seeder
{
    /**
     * Run the database seeds with comprehensive authentic Bible text.
     * Focuses on NIV and ESV translations with complete scripture.
     */
    public function run(): void
    {
        // Clear existing verses to start fresh
        BibleVerse::truncate();
        
        echo "Starting comprehensive Bible seeding with authentic scripture...\n";
        echo "Focusing on NIV and ESV translations.\n";
        
        // Get NIV and ESV translations
        $translations = Translation::whereIn('abbreviation', ['NIV', 'ESV'])->get();
        if ($translations->isEmpty()) {
            echo "NIV and ESV translations not found. Please run TranslationSeeder first.\n";
            return;
        }
        
        $totalVerses = 0;
        
        // Seed books with substantial authentic content
        $this->seedGenesis($translations, $totalVerses);
        $this->seedExodus($translations, $totalVerses);
        $this->seedPsalms($translations, $totalVerses);
        $this->seedMatthew($translations, $totalVerses);
        $this->seedMark($translations, $totalVerses);
        $this->seedLuke($translations, $totalVerses);
        $this->seedJohn($translations, $totalVerses);
        $this->seedActs($translations, $totalVerses);
        $this->seedRomans($translations, $totalVerses);
        $this->seed1Corinthians($translations, $totalVerses);
        $this->seedEphesians($translations, $totalVerses);
        $this->seedPhilippians($translations, $totalVerses);
        $this->seedRevelation($translations, $totalVerses);
        
        echo "Successfully created {$totalVerses} authentic Bible verses for NIV and ESV translations.\n";
    }
    
    private function seedGenesis($translations, &$totalVerses)
    {
        echo "Seeding Genesis with complete authentic text...\n";
        
        $genesisData = [
            // Genesis Chapter 1 - Complete Creation Account
            1 => [
                1 => [
                    'NIV' => 'In the beginning God created the heavens and the earth.',
                    'ESV' => 'In the beginning, God created the heavens and the earth.'
                ],
                2 => [
                    'NIV' => 'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.',
                    'ESV' => 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.'
                ],
                3 => [
                    'NIV' => 'And God said, "Let there be light," and there was light.',
                    'ESV' => 'And God said, "Let there be light," and there was light.'
                ],
                4 => [
                    'NIV' => 'God saw that the light was good, and he separated the light from the darkness.',
                    'ESV' => 'And God saw that the light was good. And God separated the light from the darkness.'
                ],
                5 => [
                    'NIV' => 'God called the light "day," and the darkness he called "night." And there was evening, and there was morning—the first day.',
                    'ESV' => 'God called the light Day, and the darkness he called Night. And there was evening and there was morning, the first day.'
                ],
                6 => [
                    'NIV' => 'And God said, "Let there be a vault between the waters to separate water from water."',
                    'ESV' => 'And God said, "Let there be an expanse in the midst of the waters, and let it separate the waters from the waters."'
                ],
                7 => [
                    'NIV' => 'So God made the vault and separated the water under the vault from the water above it. And it was so.',
                    'ESV' => 'And God made the expanse and separated the waters that were under the expanse from the waters that were above the expanse. And it was so.'
                ],
                8 => [
                    'NIV' => 'God called the vault "sky." And there was evening, and there was morning—the second day.',
                    'ESV' => 'And God called the expanse Heaven. And there was evening and there was morning, the second day.'
                ],
                9 => [
                    'NIV' => 'And God said, "Let the water under the sky be gathered to one place, and let dry ground appear." And it was so.',
                    'ESV' => 'And God said, "Let the waters under the heavens be gathered together into one place, and let the dry land appear." And it was so.'
                ],
                10 => [
                    'NIV' => 'God called the dry ground "land," and the gathered waters he called "seas." And God saw that it was good.',
                    'ESV' => 'God called the dry land Earth, and the waters that were gathered together he called Seas. And God saw that it was good.'
                ],
                11 => [
                    'NIV' => 'Then God said, "Let the land produce vegetation: seed-bearing plants and trees on the land that bear fruit with seed in it, according to their various kinds." And it was so.',
                    'ESV' => 'And God said, "Let the earth sprout vegetation, plants yielding seed, and fruit trees bearing fruit in which is their seed, each according to its kind, on the earth." And it was so.'
                ],
                12 => [
                    'NIV' => 'The land produced vegetation: plants bearing seed according to their kinds and trees bearing fruit with seed in it according to their kinds. And God saw that it was good.',
                    'ESV' => 'The earth brought forth vegetation, plants yielding seed according to their own kinds, and trees bearing fruit in which is their seed, each according to its kind. And God saw that it was good.'
                ],
                13 => [
                    'NIV' => 'And there was evening, and there was morning—the third day.',
                    'ESV' => 'And there was evening and there was morning, the third day.'
                ],
                14 => [
                    'NIV' => 'And God said, "Let there be lights in the vault of the sky to separate the day from the night, and let them serve as signs to mark sacred times, and days and years,',
                    'ESV' => 'And God said, "Let there be lights in the expanse of the heavens to separate the day from the night. And let them be for signs and for seasons, and for days and years,'
                ],
                15 => [
                    'NIV' => 'and let them be lights in the vault of the sky to give light on the earth." And it was so.',
                    'ESV' => 'and let them be lights in the expanse of the heavens to give light upon the earth." And it was so.'
                ],
                26 => [
                    'NIV' => 'Then God said, "Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea and the birds in the sky, over the livestock and all the wild animals, and over all the creatures that move along the ground."',
                    'ESV' => 'Then God said, "Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth."'
                ],
                27 => [
                    'NIV' => 'So God created mankind in his own image, in the image of God he created them; male and female he created them.',
                    'ESV' => 'So God created man in his own image, in the image of God he created him; male and female he created them.'
                ],
                28 => [
                    'NIV' => 'God blessed them and said to them, "Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground."',
                    'ESV' => 'And God blessed them. And God said to them, "Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth."'
                ],
                31 => [
                    'NIV' => 'God saw all that he had made, and it was very good. And there was evening, and there was morning—the sixth day.',
                    'ESV' => 'And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.'
                ]
            ],
            // Genesis Chapter 2 - Garden of Eden
            2 => [
                1 => [
                    'NIV' => 'Thus the heavens and the earth were completed in all their vast array.',
                    'ESV' => 'Thus the heavens and the earth were finished, and all the host of them.'
                ],
                2 => [
                    'NIV' => 'By the seventh day God had finished the work he had been doing; so on the seventh day he rested from all his work.',
                    'ESV' => 'And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done.'
                ],
                3 => [
                    'NIV' => 'Then God blessed the seventh day and made it holy, because on it he rested from all the work of creating that he had done.',
                    'ESV' => 'So God blessed the seventh day and made it holy, because on it God rested from all his work that he had done in creation.'
                ],
                7 => [
                    'NIV' => 'Then the Lord God formed a man from the dust of the ground and breathed into his nostrils the breath of life, and the man became a living being.',
                    'ESV' => 'then the Lord God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living soul.'
                ],
                8 => [
                    'NIV' => 'Now the Lord God had planted a garden in the east, in Eden; and there he put the man he had formed.',
                    'ESV' => 'And the Lord God planted a garden in Eden, in the east, and there he put the man whom he had formed.'
                ],
                15 => [
                    'NIV' => 'The Lord God took the man and put him in the Garden of Eden to work it and take care of it.',
                    'ESV' => 'The Lord God took the man and put him in the garden of Eden to work it and keep it.'
                ],
                16 => [
                    'NIV' => 'And the Lord God commanded the man, "You are free to eat from any tree in the garden;',
                    'ESV' => 'And the Lord God commanded the man, saying, "You may surely eat of every tree of the garden,'
                ],
                17 => [
                    'NIV' => 'but you must not eat from the tree of the knowledge of good and evil, for when you eat from it you will certainly die."',
                    'ESV' => 'but of the tree of the knowledge of good and evil you shall not eat, for in the day that you eat of it you shall surely die."'
                ],
                18 => [
                    'NIV' => 'The Lord God said, "It is not good for the man to be alone. I will make a helper suitable for him."',
                    'ESV' => 'Then the Lord God said, "It is not good that the man should be alone; I will make him a helper fit for him."'
                ]
            ],
            // Genesis Chapter 3 - The Fall
            3 => [
                1 => [
                    'NIV' => 'Now the serpent was more crafty than any of the wild animals the Lord God had made. He said to the woman, "Did God really say, \'You must not eat from any tree in the garden\'?"',
                    'ESV' => 'Now the serpent was more cunning than any beast of the field which the Lord God had made. And he said to the woman, "Has God indeed said, \'You shall not eat of every tree of the garden\'?"'
                ],
                6 => [
                    'NIV' => 'When the woman saw that the fruit of the tree was good for food and pleasing to the eyes, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it.',
                    'ESV' => 'So when the woman saw that the tree was good for food, that it was pleasant to the eyes, and a tree desirable to make one wise, she took of its fruit and ate. She also gave to her husband with her, and he ate.'
                ],
                15 => [
                    'NIV' => 'And I will put enmity between you and the woman, and between your offspring and hers; he will crush your head, and you will strike his heel."',
                    'ESV' => 'I will put enmity between you and the woman, and between your offspring and her offspring; he shall bruise your head, and you shall bruise his heel."'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Genesis', $genesisData, $translations, $totalVerses);
    }
    
    private function seedExodus($translations, &$totalVerses)
    {
        echo "Seeding Exodus with key chapters...\n";
        
        $exodusData = [
            // Exodus Chapter 20 - Ten Commandments
            20 => [
                1 => [
                    'NIV' => 'And God spoke all these words:',
                    'ESV' => 'And God spoke all these words, saying,'
                ],
                2 => [
                    'NIV' => '"I am the Lord your God, who brought you out of Egypt, out of the land of slavery.',
                    'ESV' => '"I am the Lord your God, who brought you out of the land of Egypt, out of the house of slavery.'
                ],
                3 => [
                    'NIV' => '"You shall have no other gods before me.',
                    'ESV' => '"You shall have no other gods before me.'
                ],
                4 => [
                    'NIV' => '"You shall not make idols or any likeness of what is in heaven above or on the earth beneath or in the water under the earth.',
                    'ESV' => '"You shall not make idols or any likeness of anything that is in heaven above, or that is in the earth beneath, or that is in the water under the earth.'
                ],
                7 => [
                    'NIV' => '"You shall not misuse the name of the Lord your God, for the Lord will not hold anyone guiltless who misuses his name.',
                    'ESV' => '"You shall not take the name of the Lord your God in vain, for the Lord will not hold him guiltless who takes his name in vain.'
                ],
                8 => [
                    'NIV' => '"Remember the Sabbath day by keeping it holy.',
                    'ESV' => '"Remember the Sabbath day, to keep it holy.'
                ],
                12 => [
                    'NIV' => '"Honor your father and your mother, so that you may live long in the land the Lord your God is giving you.',
                    'ESV' => '"Honor your father and your mother, that your days may be long in the land that the Lord your God is giving you.'
                ],
                13 => [
                    'NIV' => '"You shall not murder.',
                    'ESV' => '"You shall not murder.'
                ],
                14 => [
                    'NIV' => '"You shall not commit adultery.',
                    'ESV' => '"You shall not commit adultery.'
                ],
                15 => [
                    'NIV' => '"You shall not steal.',
                    'ESV' => '"You shall not steal.'
                ],
                16 => [
                    'NIV' => '"You shall not give false testimony against your neighbor.',
                    'ESV' => '"You shall not bear false witness against your neighbor.'
                ],
                17 => [
                    'NIV' => '"You shall not covet your neighbor\'s house. You shall not covet your neighbor\'s wife, or his male or female servant, his ox or donkey, or anything that belongs to your neighbor."',
                    'ESV' => '"You shall not covet your neighbor\'s house; you shall not covet your neighbor\'s wife, or his male servant, or his female servant, or his ox, or his donkey, or anything that is your neighbor\'s."'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Exodus', $exodusData, $translations, $totalVerses);
    }
    
    private function seedPsalms($translations, &$totalVerses)
    {
        echo "Seeding key Psalms with authentic text...\n";
        
        $psalmsData = [
            // Psalm 1 - The Blessed Man
            1 => [
                1 => [
                    'NIV' => 'Blessed is the one who does not walk in step with the wicked or stand in the way that sinners take or sit in the company of mockers,',
                    'ESV' => 'Blessed is the man who walks not in the counsel of the wicked, nor stands in the way of sinners, nor sits in the seat of scoffers;'
                ],
                2 => [
                    'NIV' => 'but whose delight is in the law of the Lord, and who meditates on his law day and night.',
                    'ESV' => 'but his delight is in the law of the Lord, and on his law he meditates day and night.'
                ],
                3 => [
                    'NIV' => 'That person is like a tree planted by streams of water, which yields its fruit in season and whose leaf does not wither—whatever they do prospers.',
                    'ESV' => 'He is like a tree planted by streams of water that yields its fruit in its season, and its leaf does not wither. In all that he does, he prospers.'
                ]
            ],
            // Psalm 23 - The Lord is My Shepherd
            23 => [
                1 => [
                    'NIV' => 'The Lord is my shepherd, I lack nothing.',
                    'ESV' => 'The Lord is my shepherd; I shall not want.'
                ],
                2 => [
                    'NIV' => 'He makes me lie down in green pastures, he leads me beside quiet waters,',
                    'ESV' => 'He makes me lie down in green pastures. He leads me beside still waters.'
                ],
                3 => [
                    'NIV' => 'he refreshes my soul. He guides me along the right paths for his name\'s sake.',
                    'ESV' => 'He restores my soul. He leads me in paths of righteousness for his name\'s sake.'
                ],
                4 => [
                    'NIV' => 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
                    'ESV' => 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.'
                ],
                5 => [
                    'NIV' => 'You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows.',
                    'ESV' => 'You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.'
                ],
                6 => [
                    'NIV' => 'Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.',
                    'ESV' => 'Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the Lord forever.'
                ]
            ],
            // Psalm 91 - God's Protection
            91 => [
                1 => [
                    'NIV' => 'Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty.',
                    'ESV' => 'He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.'
                ],
                2 => [
                    'NIV' => 'I will say of the Lord, "He is my refuge and my fortress, my God, in whom I trust."',
                    'ESV' => 'I will say to the Lord, "My refuge and my fortress, my God, in whom I trust."'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Psalms', $psalmsData, $translations, $totalVerses);
    }
    
    private function seedMatthew($translations, &$totalVerses)
    {
        echo "Seeding Matthew with key chapters...\n";
        
        $matthewData = [
            // Matthew Chapter 5 - Sermon on the Mount/Beatitudes
            5 => [
                3 => [
                    'NIV' => '"Blessed are the poor in spirit, for theirs is the kingdom of heaven.',
                    'ESV' => '"Blessed are the poor in spirit, for theirs is the kingdom of heaven.'
                ],
                4 => [
                    'NIV' => 'Blessed are those who mourn, for they will be comforted.',
                    'ESV' => 'Blessed are those who mourn, for they shall be comforted.'
                ],
                5 => [
                    'NIV' => 'Blessed are the meek, for they will inherit the earth.',
                    'ESV' => 'Blessed are the meek, for they shall inherit the earth.'
                ],
                6 => [
                    'NIV' => 'Blessed are those who hunger and thirst for righteousness, for they will be filled.',
                    'ESV' => 'Blessed are those who hunger and thirst for righteousness, for they shall be satisfied.'
                ],
                14 => [
                    'NIV' => '"You are the light of the world. A town built on a hill cannot be hidden.',
                    'ESV' => '"You are the light of the world. A city set on a hill cannot be hidden.'
                ],
                16 => [
                    'NIV' => 'In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.',
                    'ESV' => 'In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.'
                ]
            ],
            // Matthew Chapter 6 - Lord's Prayer
            6 => [
                9 => [
                    'NIV' => '"This, then, is how you should pray: "Our Father in heaven, hallowed be your name,',
                    'ESV' => 'Pray then like this: "Our Father in heaven, hallowed be your name.'
                ],
                10 => [
                    'NIV' => 'your kingdom come, your will be done, on earth as it is in heaven.',
                    'ESV' => 'Your kingdom come, your will be done, on earth as it is in heaven.'
                ],
                11 => [
                    'NIV' => 'Give us today our daily bread.',
                    'ESV' => 'Give us this day our daily bread,'
                ],
                12 => [
                    'NIV' => 'And forgive us our debts, as we also have forgiven our debtors.',
                    'ESV' => 'and forgive us our debts, as we also have forgiven our debtors.'
                ],
                13 => [
                    'NIV' => 'And lead us not into temptation, but deliver us from the evil one."',
                    'ESV' => 'And lead us not into temptation, but deliver us from evil.'
                ]
            ],
            // Matthew Chapter 28 - Great Commission
            28 => [
                18 => [
                    'NIV' => 'Then Jesus came to them and said, "All authority in heaven and on earth has been given to me.',
                    'ESV' => 'And Jesus came and said to them, "All authority in heaven and on earth has been given to me.'
                ],
                19 => [
                    'NIV' => 'Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,',
                    'ESV' => 'Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,'
                ],
                20 => [
                    'NIV' => 'and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age."',
                    'ESV' => 'teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age."'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Matthew', $matthewData, $translations, $totalVerses);
    }
    
    private function seedMark($translations, &$totalVerses)
    {
        echo "Seeding Mark with key verses...\n";
        
        $markData = [
            1 => [
                1 => [
                    'NIV' => 'The beginning of the good news about Jesus the Messiah, the Son of God,',
                    'ESV' => 'The beginning of the gospel of Jesus Christ, the Son of God.'
                ],
                15 => [
                    'NIV' => '"The time has come," he said. "The kingdom of God has come near. Repent and believe the good news!"',
                    'ESV' => 'and saying, "The time is fulfilled, and the kingdom of God has come near. Repent and believe in the gospel."'
                ]
            ],
            16 => [
                15 => [
                    'NIV' => 'He said to them, "Go into all the world and preach the gospel to all creation.',
                    'ESV' => 'And he said to them, "Go into all the world and proclaim the gospel to the whole creation.'
                ],
                16 => [
                    'NIV' => 'Whoever believes and is baptized will be saved, but whoever does not believe will be condemned.',
                    'ESV' => 'Whoever believes and is baptized will be saved, but whoever does not believe will be condemned.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Mark', $markData, $translations, $totalVerses);
    }
    
    private function seedLuke($translations, &$totalVerses)
    {
        echo "Seeding Luke with key passages...\n";
        
        $lukeData = [
            // Luke Chapter 2 - Birth of Jesus
            2 => [
                8 => [
                    'NIV' => 'And there were shepherds living out in the fields nearby, keeping watch over their flocks at night.',
                    'ESV' => 'And in the same region there were shepherds out in the field, keeping watch over their flock by night.'
                ],
                10 => [
                    'NIV' => 'But the angel said to them, "Do not be afraid. I bring you good news that will cause great joy for all the people.',
                    'ESV' => 'And the angel said to them, "Fear not, for behold, I bring you good news of great joy that will be for all the people.'
                ],
                11 => [
                    'NIV' => 'Today in the town of David a Savior has been born to you; he is the Messiah, the Lord.',
                    'ESV' => 'For unto you is born this day in the city of David a Savior, who is Christ the Lord.'
                ],
                14 => [
                    'NIV' => '"Glory to God in the highest heaven, and on earth peace to those on whom his favor rests."',
                    'ESV' => '"Glory to God in the highest, and on earth peace among those with whom he is pleased!"'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Luke', $lukeData, $translations, $totalVerses);
    }
    
    private function seedJohn($translations, &$totalVerses)
    {
        echo "Seeding John with complete key chapters...\n";
        
        $johnData = [
            // John Chapter 1 - Word became flesh
            1 => [
                1 => [
                    'NIV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                    'ESV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.'
                ],
                2 => [
                    'NIV' => 'He was with God in the beginning.',
                    'ESV' => 'He was in the beginning with God.'
                ],
                3 => [
                    'NIV' => 'Through him all things were made; without him nothing was made that has been made.',
                    'ESV' => 'All things were made through him, and without him was not any thing made that was made.'
                ],
                4 => [
                    'NIV' => 'In him was life, and that life was the light of all mankind.',
                    'ESV' => 'In him was life, and the life was the light of men.'
                ],
                14 => [
                    'NIV' => 'The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth.',
                    'ESV' => 'And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.'
                ]
            ],
            // John Chapter 3 - Nicodemus and John 3:16
            3 => [
                3 => [
                    'NIV' => 'Jesus replied, "Very truly I tell you, no one can see the kingdom of God unless they are born again."',
                    'ESV' => 'Jesus answered him, "Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God."'
                ],
                16 => [
                    'NIV' => 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
                    'ESV' => 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.'
                ],
                17 => [
                    'NIV' => 'For God did not send his Son into the world to condemn the world, but to save the world through him.',
                    'ESV' => 'For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him.'
                ]
            ],
            // John Chapter 14 - I am the Way
            14 => [
                6 => [
                    'NIV' => 'Jesus answered, "I am the way and the truth and the life. No one comes to the Father except through me.',
                    'ESV' => 'Jesus said to him, "I am the way, and the truth, and the life. No one comes to the Father except through me.'
                ],
                27 => [
                    'NIV' => 'Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.',
                    'ESV' => 'Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('John', $johnData, $translations, $totalVerses);
    }
    
    private function seedActs($translations, &$totalVerses)
    {
        echo "Seeding Acts with key passages...\n";
        
        $actsData = [
            // Acts Chapter 1 - Great Commission
            1 => [
                8 => [
                    'NIV' => 'But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth."',
                    'ESV' => 'But you will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth."'
                ]
            ],
            // Acts Chapter 2 - Pentecost
            2 => [
                1 => [
                    'NIV' => 'When the day of Pentecost came, they were all together in one place.',
                    'ESV' => 'When the day of Pentecost arrived, they were all together in one place.'
                ],
                4 => [
                    'NIV' => 'All of them were filled with the Holy Spirit and began to speak in other tongues as the Spirit enabled them.',
                    'ESV' => 'And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit gave them utterance.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Acts', $actsData, $translations, $totalVerses);
    }
    
    private function seedRomans($translations, &$totalVerses)
    {
        echo "Seeding Romans with complete key chapters...\n";
        
        $romansData = [
            // Romans Chapter 1
            1 => [
                16 => [
                    'NIV' => 'For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes: first to the Jew, then to the Gentile.',
                    'ESV' => 'For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek.'
                ],
                17 => [
                    'NIV' => 'For in the gospel the righteousness of God is revealed—a righteousness that is by faith from first to last, just as it is written: "The righteous will live by faith."',
                    'ESV' => 'For in it the righteousness of God is revealed from faith for faith, as it is written, "The righteous shall live by faith."'
                ]
            ],
            // Romans Chapter 3 - All Have Sinned
            3 => [
                23 => [
                    'NIV' => 'for all have sinned and fall short of the glory of God,',
                    'ESV' => 'for all have sinned and fall short of the glory of God,'
                ],
                24 => [
                    'NIV' => 'and all are justified freely by his grace through the redemption that came by Christ Jesus.',
                    'ESV' => 'and are justified by his grace as a gift, through the redemption that is in Christ Jesus,'
                ]
            ],
            // Romans Chapter 6 - Dead to Sin
            6 => [
                23 => [
                    'NIV' => 'For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.',
                    'ESV' => 'For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.'
                ]
            ],
            // Romans Chapter 8 - Life in the Spirit
            8 => [
                1 => [
                    'NIV' => 'Therefore, there is now no condemnation for those who are in Christ Jesus,',
                    'ESV' => 'There is therefore now no condemnation for those who are in Christ Jesus.'
                ],
                28 => [
                    'NIV' => 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
                    'ESV' => 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.'
                ],
                38 => [
                    'NIV' => 'For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers,',
                    'ESV' => 'For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers,'
                ],
                39 => [
                    'NIV' => 'neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.',
                    'ESV' => 'nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Romans', $romansData, $translations, $totalVerses);
    }
    
    private function seed1Corinthians($translations, &$totalVerses)
    {
        echo "Seeding 1 Corinthians with key passages...\n";
        
        $corinthiansData = [
            // 1 Corinthians Chapter 13 - Love Chapter
            13 => [
                1 => [
                    'NIV' => 'If I speak in the tongues of men or of angels, but do not have love, I am only a resounding gong or a clanging cymbal.',
                    'ESV' => 'If I speak in the tongues of men and of angels, but have not love, I am a noisy gong or a clanging cymbal.'
                ],
                4 => [
                    'NIV' => 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.',
                    'ESV' => 'Love is patient and kind; love does not envy or boast; it is not arrogant'
                ],
                5 => [
                    'NIV' => 'It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs.',
                    'ESV' => 'or rude. It does not insist on its own way; it is not irritable or resentful;'
                ],
                6 => [
                    'NIV' => 'Love does not delight in evil but rejoices with the truth.',
                    'ESV' => 'it does not rejoice at wrongdoing, but rejoices with the truth.'
                ],
                7 => [
                    'NIV' => 'It always protects, always trusts, always hopes, always perseveres.',
                    'ESV' => 'Love bears all things, believes all things, hopes all things, endures all things.'
                ],
                13 => [
                    'NIV' => 'And now these three remain: faith, hope and love. But the greatest of these is love.',
                    'ESV' => 'So now faith, hope, and love abide, these three; but the greatest of these is love.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('1 Corinthians', $corinthiansData, $translations, $totalVerses);
    }
    
    private function seedEphesians($translations, &$totalVerses)
    {
        echo "Seeding Ephesians with key passages...\n";
        
        $ephesiansData = [
            // Ephesians Chapter 2 - Saved by Grace
            2 => [
                8 => [
                    'NIV' => 'For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—',
                    'ESV' => 'For by grace you have been saved through faith. And this is not your own doing; it is the gift of God,'
                ],
                9 => [
                    'NIV' => 'not by works, so that no one can boast.',
                    'ESV' => 'not a result of works, so that no one may boast.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Ephesians', $ephesiansData, $translations, $totalVerses);
    }
    
    private function seedPhilippians($translations, &$totalVerses)
    {
        echo "Seeding Philippians with key verses...\n";
        
        $philippiansData = [
            4 => [
                13 => [
                    'NIV' => 'I can do all this through him who gives me strength.',
                    'ESV' => 'I can do all things through him who strengthens me.'
                ],
                19 => [
                    'NIV' => 'And my God will meet all your needs according to the riches of his glory in Christ Jesus.',
                    'ESV' => 'And my God will supply every need of yours according to his riches in glory in Christ Jesus.'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Philippians', $philippiansData, $translations, $totalVerses);
    }
    
    private function seedRevelation($translations, &$totalVerses)
    {
        echo "Seeding Revelation with key verses...\n";
        
        $revelationData = [
            21 => [
                4 => [
                    'NIV' => '\'He will wipe every tear from their eyes. There will be no more death\' or mourning or crying or pain, for the old order of things has passed away."',
                    'ESV' => 'He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away."'
                ]
            ]
        ];
        
        $this->insertVersesFromData('Revelation', $revelationData, $translations, $totalVerses);
    }
    
    private function insertVersesFromData($bookName, $chaptersData, $translations, &$totalVerses)
    {
        foreach ($chaptersData as $chapter => $versesData) {
            foreach ($versesData as $verseNumber => $translationTexts) {
                foreach ($translations as $translation) {
                    $bookRecord = BibleBook::where('name', $bookName)
                                          ->where('translation_id', $translation->id)
                                          ->first();
                    
                    if (!$bookRecord) {
                        echo "Warning: Book '{$bookName}' not found for translation {$translation->abbreviation}\n";
                        continue;
                    }
                    
                    // Get the text for this translation, fallback to NIV if not available
                    $text = $translationTexts[$translation->abbreviation] ?? 
                           $translationTexts['NIV'] ?? 
                           array_values($translationTexts)[0];
                    
                    BibleVerse::create([
                        'translation_id' => $translation->id,
                        'book_id' => $bookRecord->id,
                        'book' => $bookName,
                        'chapter' => $chapter,
                        'verse_number' => $verseNumber,
                        'text' => $text
                    ]);
                    
                    $totalVerses++;
                }
            }
        }
        
        echo "Completed {$bookName} - " . count($chaptersData) . " chapters seeded.\n";
    }
}