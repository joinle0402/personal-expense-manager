import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import { type ChangeEvent } from 'react';
import { hasActiveCategoryFilters } from '@/features/categories/utils/category.util.ts';
import type { CategoryActiveFilter, CategoryTypeFilter } from '@/features/categories/types/category.type.ts';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import SearchIcon from '@mui/icons-material/Search';
import { useCategorySearchPending } from '@/features/categories/hooks/useCategorySearchPending.ts';
import CircularProgress from '@mui/material/CircularProgress';

const TYPE_OPTIONS: { value: CategoryTypeFilter; label: string }[] = [
    { value: 'all', label: 'Tất cả' },
    { value: 'expense', label: 'Chi tiêu' },
    { value: 'income', label: 'Thu nhập' },
];

const ACTIVE_OPTIONS: { value: CategoryActiveFilter; label: string }[] = [
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Đang hoạt động' },
    { value: 'inactive', label: 'Tạm dừng' },
];

export function CategoryFilterBar() {
    const filters = useCategoryStore((state: CategoryStoreState) => state.filters);
    const setFilters = useCategoryStore((state: CategoryStoreState) => state.setFilters);
    const resetFilters = useCategoryStore((state: CategoryStoreState) => state.resetFilters);
    const isSearching = useCategorySearchPending();

    const handleInputSearchChanged = (event: ChangeEvent<HTMLInputElement>) => {
        setFilters({ search: event.target.value });
    };

    const handleToggleButtonGroupChanged = (_event: any, value: CategoryTypeFilter) => {
        if (!value) return;
        setFilters({ type: value });
    };

    const handleSelectActiveChanged = (event: ChangeEvent<HTMLInputElement>) => {
        if (ACTIVE_OPTIONS.some((item) => item.value === event.target.value)) {
            setFilters({ active: event.target.value as CategoryActiveFilter });
        }
    };

    const isFiltered = hasActiveCategoryFilters(filters);

    return (
        <Paper variant="outlined" sx={{ p: 2 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'center' } }}>
                <TextField
                    size="small"
                    value={filters.search || ''}
                    onChange={handleInputSearchChanged}
                    placeholder="Tìm theo tên danh mục"
                    sx={{ flex: { md: 1 }, minWidth: { md: 260 } }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: isSearching ? (
                                <InputAdornment position="end">
                                    <CircularProgress size={16} />
                                </InputAdornment>
                            ) : undefined,
                        },
                        htmlInput: { 'aria-label': 'Tìm kiếm danh mục' },
                    }}
                />

                <ToggleButtonGroup exclusive size="small" color="primary" value={filters.type ?? 'all'} onChange={handleToggleButtonGroupChanged}>
                    {TYPE_OPTIONS.map((item) => (
                        <ToggleButton key={item.value} value={item.value} sx={{ textTransform: 'none', px: 2 }}>
                            {item.label}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>

                <TextField select size="small" label="Trạng thái" value={filters.active || undefined} onChange={handleSelectActiveChanged} sx={{ minWidth: 180 }}>
                    {ACTIVE_OPTIONS.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>

                <Button variant="text" startIcon={<FilterListOffIcon />} onClick={resetFilters} disabled={!isFiltered} sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}>
                    Xóa bộ lọc
                </Button>
            </Stack>
        </Paper>
    );
}
