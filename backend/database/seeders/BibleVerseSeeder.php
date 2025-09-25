<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\BibleVerse;
use App\Models\Translation;
use App\Models\BibleBook;

class BibleVerseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing verses to avoid duplicates
        BibleVerse::truncate();
        
        // Complete chapters for better navigation testing
        $sampleVerses = [
            // Genesis Chapter 1 - Complete verses 1-10
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'In the beginning God created the heaven and the earth.',
                    'ESV' => 'In the beginning, God created the heavens and the earth.',
                    'NIV' => 'In the beginning God created the heavens and the earth.',
                    'NLT' => 'In the beginning God created the heavens and the earth.',
                    'NKJV' => 'In the beginning God created the heavens and the earth.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 2,
                'translations' => [
                    'KJV' => 'And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.',
                    'ESV' => 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.',
                    'NIV' => 'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.',
                    'NLT' => 'The earth was formless and empty, and darkness covered the deep waters. And the Spirit of God was hovering over the surface of the waters.',
                    'NKJV' => 'The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 3,
                'translations' => [
                    'KJV' => 'And God said, Let there be light: and there was light.',
                    'ESV' => 'And God said, "Let there be light," and there was light.',
                    'NIV' => 'And God said, "Let there be light," and there was light.',
                    'NLT' => 'Then God said, "Let there be light," and there was light.',
                    'NKJV' => 'Then God said, "Let there be light"; and there was light.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 4,
                'translations' => [
                    'KJV' => 'And God saw the light, that it was good: and God divided the light from the darkness.',
                    'ESV' => 'And God saw that the light was good. And God separated the light from the darkness.',
                    'NIV' => 'God saw that the light was good, and he separated the light from the darkness.',
                    'NLT' => 'And God saw that the light was good. Then he separated the light from the darkness.',
                    'NKJV' => 'And God saw the light, that it was good; and God divided the light from the darkness.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 5,
                'translations' => [
                    'KJV' => 'And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.',
                    'ESV' => 'God called the light Day, and the darkness he called Night. And there was evening and there was morning, the first day.',
                    'NIV' => 'God called the light "day," and the darkness he called "night." And there was evening, and there was morning—the first day.',
                    'NLT' => 'God called the light "day" and the darkness "night." And evening passed and morning came, marking the first day.',
                    'NKJV' => 'God called the light Day, and the darkness He called Night. So the evening and the morning were the first day.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 6,
                'translations' => [
                    'KJV' => 'And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.',
                    'ESV' => 'And God said, "Let there be an expanse in the midst of the waters, and let it separate the waters from the waters."',
                    'NIV' => 'And God said, "Let there be a vault between the waters to separate water from water."',
                    'NLT' => 'Then God said, "Let there be a space between the waters, to separate the waters of the heavens from the waters of the earth."',
                    'NKJV' => 'Then God said, "Let there be a firmament in the midst of the waters, and let it divide the waters from the waters."'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 7,
                'translations' => [
                    'KJV' => 'And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.',
                    'ESV' => 'And God made the expanse and separated the waters that were under the expanse from the waters that were above the expanse. And it was so.',
                    'NIV' => 'So God made the vault and separated the water under the vault from the water above it. And it was so.',
                    'NLT' => 'And that is what happened. God made this space to separate the waters of the earth from the waters of the heavens.',
                    'NKJV' => 'Thus God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 8,
                'translations' => [
                    'KJV' => 'And God called the firmament Heaven. And the evening and the morning were the second day.',
                    'ESV' => 'And God called the expanse Heaven. And there was evening and there was morning, the second day.',
                    'NIV' => 'God called the vault "sky." And there was evening, and there was morning—the second day.',
                    'NLT' => 'God called the space "sky." And evening passed and morning came, marking the second day.',
                    'NKJV' => 'And God called the firmament Heaven. So the evening and the morning were the second day.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 9,
                'translations' => [
                    'KJV' => 'And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.',
                    'ESV' => 'And God said, "Let the waters under the heavens be gathered together into one place, and let the dry land appear." And it was so.',
                    'NIV' => 'And God said, "Let the water under the sky be gathered to one place, and let dry ground appear." And it was so.',
                    'NLT' => 'Then God said, "Let the waters beneath the sky flow together into one place, so dry ground may appear." And that is what happened.',
                    'NKJV' => 'Then God said, "Let the waters under the heavens be gathered together into one place, and let the dry land appear"; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 10,
                'translations' => [
                    'KJV' => 'And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.',
                    'ESV' => 'God called the dry land Earth, and the waters that were gathered together he called Seas. And God saw that it was good.',
                    'NIV' => 'God called the dry ground "land," and the gathered waters he called "seas." And God saw that it was good.',
                    'NLT' => 'God called the dry ground "land" and the waters "seas." And God saw that it was good.',
                    'NKJV' => 'And God called the dry land Earth, and the gathering together of the waters He called Seas. And God saw that it was good.'
                ]
            ],
            
            // Genesis Chapter 1 - Complete remaining verses 11-31
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 11,
                'translations' => [
                    'KJV' => 'And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.',
                    'ESV' => 'And God said, "Let the earth sprout vegetation, plants yielding seed, and fruit trees bearing fruit in which is their seed, each according to its kind, on the earth." And it was so.',
                    'NIV' => 'Then God said, "Let the land produce vegetation: seed-bearing plants and trees on the land that bear fruit with seed in it, according to their various kinds." And it was so.',
                    'NLT' => 'Then God said, "Let the land sprout with vegetation—every sort of seed-bearing plant, and trees that grow seed-bearing fruit. These seeds will then produce the kinds of plants and trees from which they came." And that is what happened.',
                    'NKJV' => 'Then God said, "Let the earth bring forth grass, the herb that yields seed, and the fruit tree that yields fruit according to its kind, whose seed is in itself, on the earth"; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 12,
                'translations' => [
                    'KJV' => 'And the earth brought forth grass, and herb yielding seed after his kind, and the tree yielding fruit, whose seed was in itself, after his kind: and God saw that it was good.',
                    'ESV' => 'The earth brought forth vegetation, plants yielding seed according to their own kinds, and trees bearing fruit in which is their seed, each according to its kind. And God saw that it was good.',
                    'NIV' => 'The land produced vegetation: plants bearing seed according to their kinds and trees bearing fruit with seed in it according to their kinds. And God saw that it was good.',
                    'NLT' => 'The land produced vegetation—all sorts of seed-bearing plants, and trees with seed-bearing fruit. Their seeds produced plants and trees of the same kind. And God saw that it was good.',
                    'NKJV' => 'And the earth brought forth grass, the herb that yields seed according to its kind, and the tree that yields fruit, whose seed is in itself according to its kind. And God saw that it was good.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 13,
                'translations' => [
                    'KJV' => 'And the evening and the morning were the third day.',
                    'ESV' => 'And there was evening and there was morning, the third day.',
                    'NIV' => 'And there was evening, and there was morning—the third day.',
                    'NLT' => 'And evening passed and morning came, marking the third day.',
                    'NKJV' => 'So the evening and the morning were the third day.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 14,
                'translations' => [
                    'KJV' => 'And God said, Let there be lights in the firmament of the heaven to divide the day from the night; and let them be for signs, and for seasons, and for days, and years:',
                    'ESV' => 'And God said, "Let there be lights in the expanse of the heavens to separate the day from the night. And let them be for signs and for seasons, and for days and years,',
                    'NIV' => 'And God said, "Let there be lights in the vault of the sky to separate the day from the night, and let them serve as signs to mark sacred times, and days and years,',
                    'NLT' => 'Then God said, "Let lights appear in the sky to separate the day from the night. Let them be signs to mark the seasons, days, and years.',
                    'NKJV' => 'Then God said, "Let there be lights in the firmament of the heavens to divide the day from the night; and let them be for signs and seasons, and for days and years;'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 15,
                'translations' => [
                    'KJV' => 'And let them be for lights in the firmament of the heaven to give light upon the earth: and it was so.',
                    'ESV' => 'and let them be lights in the expanse of the heavens to give light upon the earth." And it was so.',
                    'NIV' => 'and let them be lights in the vault of the sky to give light on the earth." And it was so.',
                    'NLT' => 'Let these lights in the sky shine down on the earth." And that is what happened.',
                    'NKJV' => 'and let them be for lights in the firmament of the heavens to give light on the earth"; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 16,
                'translations' => [
                    'KJV' => 'And God made two great lights; the greater light to rule the day, and the lesser light to rule the night: he made the stars also.',
                    'ESV' => 'And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars.',
                    'NIV' => 'God made two great lights—the greater light to govern the day and the lesser light to govern the night. He also made the stars.',
                    'NLT' => 'God made two great lights—the larger one to govern the day, and the smaller one to govern the night. He also made the stars.',
                    'NKJV' => 'Then God made two great lights: the greater light to rule the day, and the lesser light to rule the night. He made the stars also.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 17,
                'translations' => [
                    'KJV' => 'And God set them in the firmament of the heaven to give light upon the earth,',
                    'ESV' => 'And God set them in the expanse of the heavens to give light on the earth,',
                    'NIV' => 'God set them in the vault of the sky to give light on the earth,',
                    'NLT' => 'God set these lights in the sky to light the earth,',
                    'NKJV' => 'God set them in the firmament of the heavens to give light on the earth,'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 18,
                'translations' => [
                    'KJV' => 'And to rule over the day and over the night, and to divide the light from the darkness: and God saw that it was good.',
                    'ESV' => 'to rule over the day and over the night, and to separate the light from the darkness. And God saw that it was good.',
                    'NIV' => 'to govern the day and the night, and to separate light from darkness. And God saw that it was good.',
                    'NLT' => 'to govern the day and night, and to separate the light from the darkness. And God saw that it was good.',
                    'NKJV' => 'and to rule over the day and over the night, and to divide the light from the darkness. And God saw that it was good.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 19,
                'translations' => [
                    'KJV' => 'And the evening and the morning were the fourth day.',
                    'ESV' => 'And there was evening and there was morning, the fourth day.',
                    'NIV' => 'And there was evening, and there was morning—the fourth day.',
                    'NLT' => 'And evening passed and morning came, marking the fourth day.',
                    'NKJV' => 'So the evening and the morning were the fourth day.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 20,
                'translations' => [
                    'KJV' => 'And God said, Let the waters bring forth abundantly the moving creature that hath life, and fowl that may fly above the earth in the open firmament of heaven.',
                    'ESV' => 'And God said, "Let the waters swarm with swarms of living creatures, and let birds fly above the earth across the expanse of the heavens."',
                    'NIV' => 'And God said, "Let the water teem with living creatures, and let birds fly above the earth across the vault of the sky."',
                    'NLT' => 'Then God said, "Let the waters swarm with fish and other life. Let the skies be filled with birds of every kind."',
                    'NKJV' => 'Then God said, "Let the waters abound with an abundance of living creatures, and let birds fly above the earth across the face of the firmament of the heavens."'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 21,
                'translations' => [
                    'KJV' => 'And God created great whales, and every living creature that moveth, which the waters brought forth abundantly, after their kind, and every winged fowl after his kind: and God saw that it was good.',
                    'ESV' => 'So God created the great sea creatures and every living creature that moves, with which the waters swarm, according to their kinds, and every winged bird according to its kind. And God saw that it was good.',
                    'NIV' => 'So God created the great creatures of the sea and every living thing with which the water teems and that moves about in it, according to their kinds, and every winged bird according to its kind. And God saw that it was good.',
                    'NLT' => 'So God created great sea creatures and every living thing that scurries and swarms in the water, and every sort of bird—each producing offspring of the same kind. And God saw that it was good.',
                    'NKJV' => 'So God created great sea creatures and every living thing that moves, with which the waters abounded, according to their kind, and every winged bird according to its kind. And God saw that it was good.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 22,
                'translations' => [
                    'KJV' => 'And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.',
                    'ESV' => 'And God blessed them, saying, "Be fruitful and multiply and fill the waters in the seas, and let birds multiply on the earth."',
                    'NIV' => 'God blessed them and said, "Be fruitful and increase in number and fill the water in the seas, and let the birds increase on the earth."',
                    'NLT' => 'Then God blessed them, saying, "Be fruitful and multiply. Let the fish fill the seas, and let the birds multiply on the earth."',
                    'NKJV' => 'And God blessed them, saying, "Be fruitful and multiply, and fill the waters in the seas, and let birds multiply on the earth."'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 23,
                'translations' => [
                    'KJV' => 'And the evening and the morning were the fifth day.',
                    'ESV' => 'And there was evening and there was morning, the fifth day.',
                    'NIV' => 'And there was evening, and there was morning—the fifth day.',
                    'NLT' => 'And evening passed and morning came, marking the fifth day.',
                    'NKJV' => 'So the evening and the morning were the fifth day.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 24,
                'translations' => [
                    'KJV' => 'And God said, Let the earth bring forth the living creature after his kind, cattle, and creeping thing, and beast of the earth after his kind: and it was so.',
                    'ESV' => 'And God said, "Let the earth bring forth living creatures according to their kinds—livestock and creeping things and beasts of the earth according to their kinds." And it was so.',
                    'NIV' => 'And God said, "Let the land produce living creatures according to their kinds: the livestock, the creatures that move along the ground, and the wild animals, each according to its kind." And it was so.',
                    'NLT' => 'Then God said, "Let the earth produce every sort of animal, each producing offspring of the same kind—livestock, small animals that scurry along the ground, and wild animals." And that is what happened.',
                    'NKJV' => 'Then God said, "Let the earth bring forth the living creature according to its kind: cattle and creeping thing and beast of the earth, each according to its kind"; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 25,
                'translations' => [
                    'KJV' => 'And God made the beast of the earth after his kind, and cattle after their kind, and every thing that creepeth upon the earth after his kind: and God saw that it was good.',
                    'ESV' => 'And God made the beasts of the earth according to their kinds and the livestock according to their kinds, and everything that creeps on the ground according to its kind. And God saw that it was good.',
                    'NIV' => 'God made the wild animals according to their kinds, the livestock according to their kinds, and all the creatures that move along the ground according to their kinds. And God saw that it was good.',
                    'NLT' => 'God made all sorts of wild animals, livestock, and small animals, each able to produce offspring of the same kind. And God saw that it was good.',
                    'NKJV' => 'And God made the beast of the earth according to its kind, cattle according to their kind, and everything that creeps on the earth according to its kind. And God saw that it was good.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 26,
                'translations' => [
                    'KJV' => 'And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.',
                    'ESV' => 'Then God said, "Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth."',
                    'NIV' => 'Then God said, "Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea and the birds in the sky, over the livestock and all the wild animals, and over all the creatures that move along the ground."',
                    'NLT' => 'Then God said, "Let us make human beings in our image, to be like us. They will reign over the fish in the sea, the birds in the sky, the livestock, all the wild animals on the earth, and the small animals that scurry along the ground."',
                    'NKJV' => 'Then God said, "Let Us make man in Our image, according to Our likeness; let them have dominion over the fish of the sea, over the birds of the air, and over the cattle, over all the earth and over every creeping thing that creeps on the earth."'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 27,
                'translations' => [
                    'KJV' => 'So God created man in his own image, in the image of God created he him; male and female created he them.',
                    'ESV' => 'So God created man in his own image, in the image of God he created him; male and female he created them.',
                    'NIV' => 'So God created mankind in his own image, in the image of God he created them; male and female he created them.',
                    'NLT' => 'So God created human beings in his own image. In the image of God he created them; male and female he created them.',
                    'NKJV' => 'So God created man in His own image; in the image of God He created him; male and female He created them.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 28,
                'translations' => [
                    'KJV' => 'And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.',
                    'ESV' => 'And God blessed them. And God said to them, "Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth."',
                    'NIV' => 'God blessed them and said to them, "Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground."',
                    'NLT' => 'Then God blessed them and said, "Be fruitful and multiply. Fill the earth and govern it. Reign over the fish in the sea, the birds in the sky, and all the animals that scurry along the ground."',
                    'NKJV' => 'Then God blessed them, and God said to them, "Be fruitful and multiply; fill the earth and subdue it; have dominion over the fish of the sea, over the birds of the air, and over every living thing that moves on the earth."'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 29,
                'translations' => [
                    'KJV' => 'And God said, Behold, I have given you every herb bearing seed, which is upon the face of all the earth, and every tree, in the which is the fruit of a tree yielding seed; to you it shall be for meat.',
                    'ESV' => 'And God said, "Behold, I have given you every plant yielding seed that is on the face of all the earth, and every tree with seed in its fruit. You shall have them for food.',
                    'NIV' => 'Then God said, "I give you every seed-bearing plant on the face of the whole earth and every tree that has fruit with seed in it. They will be yours for food.',
                    'NLT' => 'Then God said, "Look! I have given you every seed-bearing plant throughout the earth and every tree that has fruit with seed in it. They will be your food.',
                    'NKJV' => 'And God said, "See, I have given you every herb that yields seed which is on the face of all the earth, and every tree whose fruit yields seed; to you it shall be for food.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 30,
                'translations' => [
                    'KJV' => 'And to every beast of the earth, and to every fowl of the air, and to every thing that creepeth upon the earth, wherein there is life, I have given every green herb for meat: and it was so.',
                    'ESV' => 'And to every beast of the earth and to every bird of the heavens and to everything that creeps on the earth, everything that has the breath of life, I have given every green plant for food." And it was so.',
                    'NIV' => 'And to all the beasts of the earth and all the birds in the sky and all the creatures that move along the ground—everything that has the breath of life in it—I give every green plant for food." And it was so.',
                    'NLT' => 'And I have given every green plant as food for all the wild animals, the birds in the sky, and the small animals that scurry along the ground—everything that has life." And that is what happened.',
                    'NKJV' => 'Also, to every beast of the earth, to every bird of the air, and to everything that creeps on the earth, in which there is life, I have given every green herb for food"; and it was so.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 1,
                'verse_number' => 31,
                'translations' => [
                    'KJV' => 'And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day.',
                    'ESV' => 'And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.',
                    'NIV' => 'God saw all that he had made, and it was very good. And there was evening, and there was morning—the sixth day.',
                    'NLT' => 'Then God looked over all he had made, and he saw that it was very good! And evening passed and morning came, marking the sixth day.',
                    'NKJV' => 'Then God saw everything that He had made, and indeed it was very good. So the evening and the morning were the sixth day.'
                ]
            ],
            
            // Genesis Chapter 2 
            [
                'book' => 'Genesis',
                'chapter' => 2,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'Thus the heavens and the earth were finished, and all the host of them.',
                    'ESV' => 'Thus the heavens and the earth were finished, and all the host of them.',
                    'NIV' => 'Thus the heavens and the earth were completed in all their vast array.'
                ]
            ],
            [
                'book' => 'Genesis',
                'chapter' => 2,
                'verse_number' => 7,
                'translations' => [
                    'KJV' => 'And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.',
                    'ESV' => 'Then the LORD God formed the man of dust from the ground and breathed into his nostrils the breath of life, and the man became a living creature.',
                    'NIV' => 'Then the LORD God formed a man from the dust of the ground and breathed into his nostrils the breath of life, and the man became a living being.'
                ]
            ],
            
            // John Chapter 1
            [
                'book' => 'John',
                'chapter' => 1,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                    'ESV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.',
                    'NIV' => 'In the beginning was the Word, and the Word was with God, and the Word was God.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 1,
                'verse_number' => 14,
                'translations' => [
                    'KJV' => 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.',
                    'ESV' => 'And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.',
                    'NIV' => 'The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth.'
                ]
            ],
            
            // John Chapter 3 - More complete chapter
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'There was a man of the Pharisees, named Nicodemus, a ruler of the Jews:',
                    'ESV' => 'Now there was a man of the Pharisees named Nicodemus, a ruler of the Jews.',
                    'NIV' => 'Now there was a Pharisee, a man named Nicodemus who was a member of the Jewish ruling council.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 2,
                'translations' => [
                    'KJV' => 'The same came to Jesus by night, and said unto him, Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him.',
                    'ESV' => 'This man came to Jesus by night and said to him, "Rabbi, we know that you are a teacher come from God, for no one can do these signs that you do unless God is with him."',
                    'NIV' => 'He came to Jesus at night and said, "Rabbi, we know that you are a teacher who has come from God. For no one could perform the signs you are doing if God were not with him."'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 3,
                'translations' => [
                    'KJV' => 'Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.',
                    'ESV' => 'Jesus answered him, "Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God."',
                    'NIV' => 'Jesus replied, "Very truly I tell you, no one can see the kingdom of God unless they are born again."'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 4,
                'translations' => [
                    'KJV' => 'Nicodemus saith unto him, How can a man be born when he is old? can he enter the second time into his mother\'s womb, and be born?',
                    'ESV' => 'Nicodemus said to him, "How can a man be born when he is old? Can he enter a second time into his mother\'s womb and be born?"',
                    'NIV' => '"How can someone be born when they are old?" Nicodemus asked. "Surely they cannot enter a second time into their mother\'s womb to be born!"'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 5,
                'translations' => [
                    'KJV' => 'Jesus answered, Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.',
                    'ESV' => 'Jesus answered, "Truly, truly, I say to you, unless one is born of water and the Spirit, he cannot enter the kingdom of God.',
                    'NIV' => 'Jesus answered, "Very truly I tell you, no one can enter the kingdom of God unless they are born of water and the Spirit.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 16,
                'translations' => [
                    'KJV' => 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
                    'ESV' => 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.',
                    'NIV' => 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 17,
                'translations' => [
                    'KJV' => 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.',
                    'ESV' => 'For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him.',
                    'NIV' => 'For God did not send his Son into the world to condemn the world, but to save the world through him.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 18,
                'translations' => [
                    'KJV' => 'He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.',
                    'ESV' => 'Whoever believes in him is not condemned, but whoever does not believe is condemned already, because he has not believed in the name of the only Son of God.',
                    'NIV' => 'Whoever believes in him is not condemned, but whoever does not believe stands condemned already because they have not believed in the name of God\'s one and only Son.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 19,
                'translations' => [
                    'KJV' => 'And this is the condemnation, that light is come into the world, and men loved darkness rather than light, because their deeds were evil.',
                    'ESV' => 'And this is the judgment: the light has come into the world, and people loved the darkness rather than the light because their works were evil.',
                    'NIV' => 'This is the verdict: Light has come into the world, but people loved darkness instead of light because their deeds were evil.'
                ]
            ],
            [
                'book' => 'John',
                'chapter' => 3,
                'verse_number' => 20,
                'translations' => [
                    'KJV' => 'For every one that doeth evil hateth the light, neither cometh to the light, lest his deeds should be reproved.',
                    'ESV' => 'For everyone who does wicked things hates the light and does not come to the light, lest his works should be exposed.',
                    'NIV' => 'Everyone who does evil hates the light, and will not come into the light for fear that their deeds will be exposed.'
                ]
            ],
            
            // Matthew Chapter 1
            [
                'book' => 'Matthew',
                'chapter' => 1,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'The book of the generation of Jesus Christ, the son of David, the son of Abraham.',
                    'ESV' => 'The book of the genealogy of Jesus Christ, the son of David, the son of Abraham.',
                    'NIV' => 'This is the genealogy of Jesus the Messiah the son of David, the son of Abraham:'
                ]
            ],
            
            // Matthew Chapter 2
            [
                'book' => 'Matthew',
                'chapter' => 2,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king, behold, there came wise men from the east to Jerusalem,',
                    'ESV' => 'Now after Jesus was born in Bethlehem of Judea in the days of Herod the king, behold, wise men from the east came to Jerusalem,',
                    'NIV' => 'After Jesus was born in Bethlehem in Judea, during the time of King Herod, Magi from the east came to Jerusalem'
                ]
            ],
            
            // Psalms 23
            [
                'book' => 'Psalms',
                'chapter' => 23,
                'verse_number' => 1,
                'translations' => [
                    'KJV' => 'The LORD is my shepherd; I shall not want.',
                    'ESV' => 'The LORD is my shepherd; I shall not want.',
                    'NIV' => 'The LORD is my shepherd, I lack nothing.'
                ]
            ],
            [
                'book' => 'Psalms',
                'chapter' => 23,
                'verse_number' => 4,
                'translations' => [
                    'KJV' => 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.',
                    'ESV' => 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
                    'NIV' => 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.'
                ]
            ],
            
            // Romans 8
            [
                'book' => 'Romans',
                'chapter' => 8,
                'verse_number' => 28,
                'translations' => [
                    'KJV' => 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
                    'ESV' => 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
                    'NIV' => 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.'
                ]
            ]
        ];

        $verseCount = 0;
        foreach ($sampleVerses as $verseData) {
            foreach ($verseData['translations'] as $translationCode => $text) {
                $translation = Translation::where('abbreviation', $translationCode)->first();
                if (!$translation) {
                    continue; // Skip if translation doesn't exist
                }

                $book = BibleBook::where('translation_id', $translation->id)
                    ->where('name', $verseData['book'])
                    ->first();
                
                if (!$book) {
                    continue; // Skip if book doesn't exist for this translation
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
        
        echo "Created {$verseCount} verses across multiple translations.\n";
    }
}
