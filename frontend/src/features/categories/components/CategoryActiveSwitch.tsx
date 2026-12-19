import type { Category } from '@/features/categories/types/category.type.ts';
import { useToggleCategoryActive } from '@/features/categories/hooks/useToggleCategoryActive.ts';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

interface CategoryActiveSwitchProps {
    category: Category;
}

export function CategoryActiveSwitch({ category }: CategoryActiveSwitchProps) {
    const { mutate, isPending } = useToggleCategoryActive();

    return (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
            <Switch
                checked={category.active}
                disabled={isPending}
                onChange={(_event, checked: boolean) => mutate({ id: category.id, active: checked })}
                slotProps={{
                    input: { 'aria-label': `Kích hoạt danh mục ${category.name}` },
                }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ minWidth: 90 }}>
                {category.active ? 'Đang hoạt động' : 'Tạm dừng'}
            </Typography>
            <Box sx={{ width: 16, height: 16, display: 'grid', placeItems: 'center' }}>{isPending && <CircularProgress size={16} />}</Box>
        </Box>
    );
}
