import { useState } from 'react';
import { Box, Button, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Category {
    id: number;
    name: string;
    description: string;
}

// Dữ liệu mẫu, sau này thay bằng useQuery / useMutation gọi API
const INITIAL_DATA = [
    { id: 1, name: 'Ăn uống', description: 'Bữa ăn, cà phê, đồ uống' },
    { id: 2, name: 'Di chuyển', description: 'Xăng xe, gửi xe, taxi' },
    { id: 3, name: 'Nhà ở', description: 'Tiền thuê nhà, điện, nước, internet' },
    { id: 4, name: 'Giải trí', description: 'Xem phim, game, du lịch' },
];

export function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>(INITIAL_DATA);

    const handleDelete = (category: Category) => {
        if (window.confirm(`Xóa danh mục "${category.name}"?`)) {
            setCategories((prev) => prev.filter((c) => c.id !== category.id));
        }
    };

    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ flexGrow: 1 }}>
                    Danh mục chi tiêu
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Thêm danh mục
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Tên danh mục</TableCell>
                            <TableCell>Mô tả</TableCell>
                            <TableCell align="right">Thao tác</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {categories.map((c) => (
                            <TableRow key={c.id} hover>
                                <TableCell>{c.name}</TableCell>
                                <TableCell>{c.description}</TableCell>
                                <TableCell align="right">
                                    <IconButton>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(c)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                        {categories.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} align="center">
                                    Chưa có danh mục nào
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}
