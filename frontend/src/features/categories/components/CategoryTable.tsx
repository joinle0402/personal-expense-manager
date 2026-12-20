import Paper from '@mui/material/Paper';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Category } from '@/features/categories/types/category.type.ts';
import { useCategories } from '@/features/categories/hooks/useCategories.ts';
import { CategoryTypeChip } from '@/features/categories/components/CategoryTypeChip.tsx';
import { CategoryActiveSwitch } from '@/features/categories/components/CategoryActiveSwitch.tsx';
import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';

export function CategoryTable() {
    const openDelete = useCategoryStore((state: CategoryStoreState) => state.openDelete);
    const { data: pagination } = useCategories();
    const items: Category[] = pagination?.data || [];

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
                                <CategoryActiveSwitch category={item} />
                            </TableCell>
                            <TableCell align="right">
                                <IconButton color="info">
                                    <EditIcon />
                                </IconButton>
                                <IconButton color="error" onClick={() => openDelete(item)}>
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
