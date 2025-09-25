<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bible_verses', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('translation_id');
            $table->unsignedBigInteger('book_id');
            $table->string('book'); // Genesis, Exodus, etc.
            $table->integer('chapter');
            $table->integer('verse_number');
            $table->text('text'); // The actual verse text
            $table->timestamps();
            
            $table->foreign('translation_id')->references('id')->on('translations')->onDelete('cascade');
            $table->foreign('book_id')->references('id')->on('bible_books')->onDelete('cascade');
            $table->index(['translation_id', 'book', 'chapter']); // For fast chapter lookups
            $table->index(['translation_id', 'book_id']); // For book-based queries
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bible_verses');
    }
};
