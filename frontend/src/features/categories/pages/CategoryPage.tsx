import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Stack from '@mui/material/Stack';
import { CategoryTable } from '@/features/categories/components/CategoryTable.tsx';
import { DeleteCategoryDialog } from '@/features/categories/components/DeleteCategoryDialog.tsx';
import { CategoryFilterBar } from '@/features/categories/components/CategoryFilterBar.tsx';
import { CategoryFormDialog } from '@/features/categories/components/CategoryFormDialog.tsx';
import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';

export function CategoryPage() {
    const openDialog = useCategoryStore((state: CategoryStoreState) => state.openDialog);
    return (
        <Stack spacing={2} sx={{ height: 'calc(100vh - 64px - 48px)', minHeight: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ flexGrow: 1 }}>
                    Danh mục thu chi
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => openDialog('create')}>
                    Thêm danh mục
                </Button>
            </Box>

            <Box sx={{ flexShrink: 0 }}>
                <CategoryFilterBar />
            </Box>

            <Box sx={{ flex: 1, minHeight: 0, display: 'flex' }}>
                <CategoryTable />
            </Box>

            <CategoryFormDialog />
            <DeleteCategoryDialog />
        </Stack>
    );
}
