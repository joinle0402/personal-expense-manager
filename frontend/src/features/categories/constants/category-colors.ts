export const CATEGORY_COLOR_VALUES = ['#EF4444', '#F97316', '#F59E0B', '#84CC16', '#22C55E', '#14B8A6', '#06B6D4', '#3B82F6', '#6366F1', '#A855F7', '#EC4899', '#64748B'] as const;

export type CategoryColor = (typeof CATEGORY_COLOR_VALUES)[number];

export const CATEGORY_COLOR_LABELS: Record<CategoryColor, string> = {
    '#EF4444': 'Đỏ',
    '#F97316': 'Cam',
    '#F59E0B': 'Vàng hổ phách',
    '#84CC16': 'Xanh chanh',
    '#22C55E': 'Xanh lá',
    '#14B8A6': 'Xanh ngọc',
    '#06B6D4': 'Xanh lơ',
    '#3B82F6': 'Xanh dương',
    '#6366F1': 'Chàm',
    '#A855F7': 'Tím',
    '#EC4899': 'Hồng',
    '#64748B': 'Xám xanh',
};

export const CATEGORY_COLOR_OPTIONS = CATEGORY_COLOR_VALUES.map((value) => ({
    value,
    label: CATEGORY_COLOR_LABELS[value],
}));

export const DEFAULT_CATEGORY_COLOR: CategoryColor = '#64748B';
