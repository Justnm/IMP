<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Import;
use App\Models\Customer;
use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

class ImportFactory extends Factory
{
    protected $model = Import::class;

    public function definition(): array
    {
        return [
            'customer_id' => Customer::factory(),
            'vehicle_id' => Vehicle::factory(),
            'status' => 'prospect',
            'incoterm' => 'FOB',
            'port_depart' => $this->faker->city(),
            'port_arrivee' => $this->faker->city(),
            'transporteur' => $this->faker->company(),
            'etd' => $this->faker->dateTimeBetween('-1 week', '+1 week'),
            'eta' => $this->faker->dateTimeBetween('+1 week', '+1 month'),
            'devise' => 'EUR',
            'montant_estime' => $this->faker->randomFloat(2, 1000, 50000),
            'commentaires' => ['note' => $this->faker->sentence()],
        ];
    }
}
