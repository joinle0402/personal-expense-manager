import { type CategoryColor, DEFAULT_CATEGORY_COLOR } from '@/features/categories/constants/category-colors.ts';
import type { Theme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import { type CategoryIconName, resolveCategoryIcon } from '@/features/categories/constants/category-icons.ts';
import { CategoryIconGlyph } from '@/features/categories/components/CategoryIconGlyph.tsx';

export interface CategoryAvatarProps {
    name: CategoryIconName;
    color?: CategoryColor;
    size?: number;
}

export function CategoryAvatar({ name, color = DEFAULT_CATEGORY_COLOR, size = 32 }: CategoryAvatarProps) {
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
            <CategoryIconGlyph name={resolveCategoryIcon(name)} size={Math.round(size * 0.5)} />
        </Avatar>
    );
}
