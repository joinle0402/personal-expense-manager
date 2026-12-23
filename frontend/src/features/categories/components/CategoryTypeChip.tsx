import type { CategoryType } from '@/features/categories/types/category.type.ts';
import Chip from '@mui/material/Chip';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { alpha, type Theme } from '@mui/material/styles';

interface CategoryTypeChipProps {
    type: CategoryType;
}

export function CategoryTypeChip({ type }: CategoryTypeChipProps) {
    const isExpense = type === 'expense';
    const color = isExpense ? 'error' : 'success';
    return (
        <Chip
            size="small"
            icon={isExpense ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
            label={isExpense ? 'Chi tiêu' : 'Thu nhập'}
            sx={(theme: Theme) => ({
                fontWeight: 600,
                color: theme.palette[color].dark,
                bgcolor: alpha(theme.palette[color].main, 0.12),
                '& .MuiChip-icon': {
                    color: 'inherit',
                    fontSize: 14,
                },
            })}
        />
    );
}
