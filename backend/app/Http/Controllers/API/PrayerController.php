<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class PrayerController extends Controller
{
    public function getDailyPrayers()
    {
        $prayers = [
            [
                'title' => 'Morning Prayer',
                'text' => 'Lord, thank you for this new day. Guide my steps and bless my actions.',
                'type' => 'morning'
            ],
            [
                'title' => 'Evening Prayer',
                'text' => 'Heavenly Father, thank you for your protection today. Grant me peaceful rest.',
                'type' => 'evening'
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $prayers
        ]);
    }

    public function getOrthodoxPrayers()
    {
        $prayers = [
            [
                'title' => 'Jesus Prayer',
                'text' => 'Lord Jesus Christ, Son of God, have mercy on me, a sinner.',
                'tradition' => 'orthodox'
            ],
            [
                'title' => 'Trisagion',
                'text' => 'Holy God, Holy Mighty, Holy Immortal, have mercy on us.',
                'tradition' => 'orthodox'
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $prayers
        ]);
    }
}
