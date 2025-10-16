<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    use HasFactory;

    protected $fillable = [
        'vin',
        'marque',
        'modele',
        'annee',
        'moteur',
        'couleur',
        'options',
        'valeur_declaree',
    ];

    protected $casts = [
        'options' => 'array',
    ];
}
