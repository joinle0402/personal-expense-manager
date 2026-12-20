import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Stack from '@mui/material/Stack';
import { CategoryTable } from '@/features/categories/components/CategoryTable.tsx';
import { DeleteCategoryDialog } from '@/features/categories/components/DeleteCategoryDialog.tsx';
import { CategoryFilterBar } from '@/features/categories/components/CategoryFilterBar.tsx';

export function CategoriesPage() {
    return (
        <Stack spacing={2}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ flexGrow: 1 }}>
                    Danh mục thu chi
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Thêm danh mục
                </Button>
            </Box>

            <CategoryFilterBar />

            <CategoryTable />

            <DeleteCategoryDialog />
        </Stack>
    );
}
