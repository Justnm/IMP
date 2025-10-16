<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Import extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'customer_id',
        'vehicle_id',
        'status',
        'incoterm',
        'port_depart',
        'port_arrivee',
        'transporteur',
        'etd',
        'eta',
        'devise',
        'montant_estime',
        'commentaires',
    ];

    protected $casts = [
        'etd' => 'date',
        'eta' => 'date',
        'commentaires' => 'array',
    ];
}
