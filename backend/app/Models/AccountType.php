<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['code', 'name', 'icon', 'active'])]
class AccountType extends Model
{
    use HasFactory;

    protected $attributes = [
        'icon' => 'wallet',
        'active' => true,
    ];

    protected function casts(): array
    {
        return [
            'active' => 'boolean',
        ];
    }

    public function code(): Attribute
    {
        return Attribute::make(
            set: fn($value) => strtoupper(trim($value)),
        );
    }
}
