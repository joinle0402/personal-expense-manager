<?php

namespace App\Models;

use App\Enums\CategoryColor;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Category extends Model
{
    protected $fillable = ['user_id', 'name', 'type', 'icon', 'color', 'active'];

    protected function casts(): array
    {
        return [
            'active' => 'boolean',
            'color' => CategoryColor::class
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
