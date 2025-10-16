<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ImportEvent extends Model
{
    use HasFactory;

    protected $fillable = [
        'import_id',
        'status',
        'actor_id',
        'note',
        'attachments',
    ];

    protected $casts = [
        'attachments' => 'array',
    ];
}
