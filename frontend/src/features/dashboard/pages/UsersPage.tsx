import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';

// Dữ liệu mẫu, sau này thay bằng useQuery gọi API
const USERS = [
    { id: 1, name: 'John Smith', email: 'johnsmith2001it@gmail.com' },
    { id: 2, name: 'Nguyễn Văn A', email: 'a@example.com' },
    { id: 3, name: 'Trần Thị B', email: 'b@example.com' },
];

export function UsersPage() {
    return (
        <>
            <Typography variant="h5" gutterBottom>
                Người dùng
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Tên</TableCell>
                            <TableCell>Email</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {USERS.map((u) => (
                            <TableRow key={u.id}>
                                <TableCell>{u.id}</TableCell>
                                <TableCell>{u.name}</TableCell>
                                <TableCell>{u.email}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}
