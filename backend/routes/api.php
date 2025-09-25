<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\BibleController;
use App\Http\Controllers\API\PrayerController;

Route::middleware('api')->group(function () {
    // Bible API routes
    Route::prefix('bible')->group(function () {
        Route::get('/verse-of-the-day', [BibleController::class, 'getVerseOfTheDay']);
        Route::get('/translations', [BibleController::class, 'getTranslations']);
        
        // Default translation endpoints (uses KJV or first available)
        Route::get('/books', [BibleController::class, 'getBooks']);
        Route::get('/chapter/{book}/{chapter}', [BibleController::class, 'getChapter'])->where(['chapter' => '[0-9]+']);
        Route::get('/search', [BibleController::class, 'searchVerses']);
        
        // Translation-specific endpoints
        Route::get('/{translation}/books', [BibleController::class, 'getBooks'])->where(['translation' => '[A-Z]+']);
        Route::get('/{translation}/chapter/{book}/{chapter}', [BibleController::class, 'getChapter'])->where(['translation' => '[A-Z]+', 'chapter' => '[0-9]+']);
        Route::get('/{translation}/search', [BibleController::class, 'searchVerses'])->where(['translation' => '[A-Z]+']);
    });

    // Prayer API routes
    Route::prefix('prayers')->group(function () {
        Route::get('/daily', [PrayerController::class, 'getDailyPrayers']);
        Route::get('/orthodox', [PrayerController::class, 'getOrthodoxPrayers']);
    });

    // Test route
    Route::get('/test', function () {
        return response()->json([
            'success' => true,
            'message' => 'Bible Web API is working!',
            'timestamp' => now()
        ]);
    });
});