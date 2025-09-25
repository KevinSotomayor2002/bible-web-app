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
        Schema::create('bible_books', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('translation_id');
            $table->string('name'); // Genesis, Exodus, etc.
            $table->integer('order'); // 1 = Genesis, 66 = Revelation
            $table->string('testament'); // Old/New
            $table->integer('chapters'); // Number of chapters
            $table->timestamps();
            
            $table->foreign('translation_id')->references('id')->on('translations')->onDelete('cascade');
            $table->unique(['translation_id', 'order']); // Each translation has unique book order
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bible_books');
    }
};
