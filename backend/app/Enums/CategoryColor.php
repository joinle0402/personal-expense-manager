<?php

namespace App\Enums;

enum CategoryColor: string
{
    case RED = '#EF4444';
    case ORANGE = '#F97316';
    case AMBER = '#F59E0B';
    case LIME = '#84CC16';
    case GREEN = '#22C55E';
    case TEAL = '#14B8A6';
    case CYAN = '#06B6D4';
    case BLUE = '#3B82F6';
    case INDIGO = '#6366F1';
    case PURPLE = '#A855F7';
    case PINK = '#EC4899';
    case SLATE = '#64748B';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
