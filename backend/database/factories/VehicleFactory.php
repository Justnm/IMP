<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

class VehicleFactory extends Factory
{
    protected $model = Vehicle::class;

    public function definition(): array
    {
        return [
            'vin' => strtoupper($this->faker->bothify('1HGCM82633A#####')),
            'marque' => $this->faker->company(),
            'modele' => $this->faker->word(),
            'annee' => $this->faker->year(),
            'moteur' => $this->faker->word(),
            'couleur' => $this->faker->safeColorName(),
            'options' => ['gps', 'cuir'],
            'valeur_declaree' => $this->faker->randomFloat(2, 10000, 80000),
        ];
    }
}
