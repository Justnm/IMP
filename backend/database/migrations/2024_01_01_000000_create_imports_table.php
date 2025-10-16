<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('imports', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('customer_id')->constrained()->cascadeOnDelete();
            $table->foreignId('vehicle_id')->nullable()->constrained()->nullOnDelete();
            $table->string('status');
            $table->string('incoterm')->default('FOB');
            $table->string('port_depart');
            $table->string('port_arrivee');
            $table->string('transporteur')->nullable();
            $table->date('etd')->nullable();
            $table->date('eta')->nullable();
            $table->string('devise', 3)->default('EUR');
            $table->decimal('montant_estime', 12, 2)->nullable();
            $table->json('commentaires')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status']);
            $table->index(['customer_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('imports');
    }
};
