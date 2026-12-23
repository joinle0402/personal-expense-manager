import type { Category } from '@/features/categories/types/category.type.ts';
import { useCategories } from '@/features/categories/hooks/useCategories.ts';
import { CategoryTypeChip } from '@/features/categories/components/CategoryTypeChip.tsx';
import { CategoryActiveSwitch } from '@/features/categories/components/CategoryActiveSwitch.tsx';
import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import { hasActiveCategoryFilters } from '@/features/categories/utils/category.util.ts';
import { EmptyState, ErrorState } from '@/shared/components/feedback';
import { TableSkeleton } from '@/shared/components/table/TableSkeleton.tsx';
import Paper from '@mui/material/Paper';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TablePagination from '@mui/material/TablePagination';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CategoryAvatar } from '@/features/categories/components/CategoryAvatar.tsx';

export function CategoryTable() {
    const openDialog = useCategoryStore((state: CategoryStoreState) => state.openDialog);
    const openDelete = useCategoryStore((state: CategoryStoreState) => state.openDelete);
    const setPage = useCategoryStore((state: CategoryStoreState) => state.setPage);
    const setLimit = useCategoryStore((state: CategoryStoreState) => state.setLimit);
    const { data: pagination, isError, refetch, isPending } = useCategories();
    const items: Category[] = pagination?.data || [];

    const filters = useCategoryStore((state: CategoryStoreState) => state.filters);
    const resetFilters = useCategoryStore((state: CategoryStoreState) => state.resetFilters);
    const isFiltered = hasActiveCategoryFilters(filters);

    if (isError) {
        return <ErrorState title="Không tải được danh mục" description="Kiểm tra kết nối và thử lại." onRetry={() => refetch()} />;
    }

    return (
        <Paper variant="outlined" sx={{ flex: 1, minHeight: 0 }}>
            <TableContainer sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
                <Table size="small">
                    <TableHead
                        sx={{
                            '& .MuiTableCell-head': {
                                position: 'sticky',
                                top: 0,
                                zIndex: 1,
                                bgcolor: 'grey.50',
                                fontWeight: 600,
                                color: 'text.secondary',
                            },
                        }}
                    >
                        <TableRow>
                            <TableCell>Tên danh mục</TableCell>
                            <TableCell>Loại thu chi</TableCell>
                            <TableCell>Trạng thái</TableCell>
                            <TableCell align="right">Thao tác</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {isPending && <TableSkeleton rows={5} columns={4} />}
                        {!isPending && items.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} align="center">
                                    <EmptyState
                                        icon={isFiltered ? <SearchOffOutlinedIcon sx={{ fontSize: 48 }} /> : <InboxOutlinedIcon sx={{ fontSize: 48 }} />}
                                        title={isFiltered ? 'Không tìm thấy danh mục phù hợp' : 'Chưa có danh mục nào'}
                                        description={isFiltered ? 'Thử thay đổi từ khóa hoặc bỏ bộ lọc.' : 'Thêm danh mục đầu tiên để bắt đầu phân loại thu chi.'}
                                        action={
                                            isFiltered ? (
                                                <Button variant="outlined" size="small" onClick={resetFilters}>
                                                    Xóa bộ lọc
                                                </Button>
                                            ) : undefined
                                        }
                                    />
                                </TableCell>
                            </TableRow>
                        )}
                        {!isPending &&
                            items.map((item: Category) => (
                                <TableRow key={item.id} hover>
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                                            <CategoryAvatar name={item.name} color={item.color} size={28} />
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                {item.name}
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <CategoryTypeChip type={item.type} />
                                    </TableCell>
                                    <TableCell>
                                        <CategoryActiveSwitch category={item} />
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton color="info" onClick={() => openDialog('edit', item)}>
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton color="error" onClick={() => openDelete(item)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {!isPending && items.length > 0 && (
                <TablePagination
                    component="div"
                    count={pagination.meta.total}
                    page={filters.page}
                    rowsPerPage={filters.limit}
                    rowsPerPageOptions={[5, 10, 20, 50]}
                    labelRowsPerPage="Số dòng mỗi trang"
                    onPageChange={(_event, newPage: number) => setPage(newPage)}
                    onRowsPerPageChange={(event) => setLimit(Number(event.target.value))}
                />
            )}
        </Paper>
    );
}
