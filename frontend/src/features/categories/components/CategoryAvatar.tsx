import { type CategoryColor, DEFAULT_CATEGORY_COLOR } from '@/features/categories/constants/category-colors.ts';
import type { Theme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';

export interface CategoryAvatarProps {
    name: string;
    color?: CategoryColor;
    size?: number;
}

export function CategoryAvatar({ name, color = DEFAULT_CATEGORY_COLOR, size = 32 }: CategoryAvatarProps) {
    const initial = name.trim().charAt(0).toUpperCase() || '?';
    console.log(color);
    return (
        <Avatar
            aria-hidden
            sx={(theme: Theme) => ({
                width: size,
                height: size,
                fontSize: size * 0.45,
                fontWeight: 600,
                bgcolor: color || DEFAULT_CATEGORY_COLOR,
                color: theme.palette.getContrastText(color || DEFAULT_CATEGORY_COLOR),
            })}
        >
            {initial}
        </Avatar>
    );
}
