<?php

declare(strict_types=1);

use App\Models\Import;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

it('lists imports with pagination meta', function (): void {
    $user = User::factory()->create();
    Sanctum::actingAs($user, ['*']);

    Import::factory()->count(3)->create();

    $response = $this->getJson('/api/v1/imports');

    $response->assertOk()
        ->assertJsonStructure([
            'data',
            'meta' => ['current_page', 'last_page', 'per_page', 'total'],
        ]);
});

it('transitions import when authorised', function (): void {
    $user = User::factory()->create(['role' => 'Agent']);
    Sanctum::actingAs($user, ['*']);

    $import = Import::factory()->create(['status' => 'prospect']);

    $payload = ['next_status' => 'devis', 'note' => 'Client confirmé'];

    $response = $this->postJson("/api/v1/imports/{$import->id}/transition", $payload);

    $response->assertOk()
        ->assertJsonPath('data.status', 'devis');
});

it('rejects transition without note', function (): void {
    $user = User::factory()->create(['role' => 'Agent']);
    Sanctum::actingAs($user, ['*']);

    $import = Import::factory()->create(['status' => 'prospect']);

    $response = $this->postJson("/api/v1/imports/{$import->id}/transition", ['next_status' => 'devis']);

    $response->assertStatus(422);
});
