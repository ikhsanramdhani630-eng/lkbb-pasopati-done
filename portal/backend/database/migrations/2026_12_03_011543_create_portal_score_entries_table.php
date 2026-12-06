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
        Schema::create('portal_score_entries', function (Blueprint $table) {
            $table->id();
            $table->string('school_id', 64);
            $table->string('score_key', 32);
            $table->unsignedSmallInteger('item_no');
            $table->decimal('score', 10, 4);
            $table->foreignId('updated_by')->nullable()->constrained('portal_accounts')->nullOnDelete();
            $table->timestamps();

            $table->unique(['school_id', 'score_key', 'item_no']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('portal_score_entries');
    }
};
