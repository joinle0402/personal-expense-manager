import { IconButton, Paper, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Category } from '@/features/categories/types/category.type.ts';
import { useCategories } from '@/features/categories/hooks/useCategories.ts';
import { CategoryTypeChip } from '@/features/categories/components/CategoryTypeChip.tsx';
import { useUpdateCategory } from '@/features/categories/hooks/useUpdateCategory.ts';

export function CategoryTable() {
    const { data: pagination } = useCategories();
    const { mutate: update, isPending: isUpdating } = useUpdateCategory();
    const items: Category[] = pagination?.data || [];

    const handleDelete = (category: Category) => {
        if (window.confirm(`Xóa danh mục "${category.name}"?`)) {
            // setCategories((prev) => prev.filter((c) => c.id !== category.id));
        }
    };

    return (
        <TableContainer component={Paper}>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Tên danh mục</TableCell>
                        <TableCell>Loại thu chi</TableCell>
                        <TableCell>Trạng thái</TableCell>
                        <TableCell align="right">Thao tác</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map((item: Category) => (
                        <TableRow key={item.id} hover>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>
                                <CategoryTypeChip type={item.type} />
                            </TableCell>
                            <TableCell>
                                <Switch size="small" checked={item.active} disabled={isUpdating} onChange={(_, checked) => update({ id: item.id, payload: { active: checked } })} />
                                <Typography component="span" variant="caption" color={item.active ? 'text.primary' : 'text.secondary'}>
                                    {item.active ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                                </Typography>
                            </TableCell>
                            <TableCell align="right">
                                <IconButton color="info">
                                    <EditIcon />
                                </IconButton>
                                <IconButton color="error" onClick={() => handleDelete(item)}>
                                    <DeleteIcon />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                    {items.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={4} align="center">
                                Chưa có danh mục nào
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
