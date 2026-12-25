import { useAccountTypes } from '@/features/account-types/hooks/useAccountTypes.ts';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import { TableSkeleton } from '@/shared/components/table/TableSkeleton.tsx';
import type { AccountType } from '@/features/account-types/types/account-type.type.ts';

export function AccountTypeTable() {
    const { data: pagination, isPending, isError: _isError, refetch: _refetch } = useAccountTypes();
    const items = pagination?.data || [];
    return (
        <Paper variant="outlined" sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <TableContainer sx={{ flex: 1, minHeight: 0 }}>
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell>Loại tài khoản</TableCell>
                            <TableCell>Mã</TableCell>
                            <TableCell>Trạng thái</TableCell>
                            <TableCell align="right">Thao tác</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {isPending && <TableSkeleton rows={5} columns={4} />}
                        {!isPending &&
                            items.map((item: AccountType) => (
                                <TableRow key={item.id} hover>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.code}</TableCell>
                                    <TableCell></TableCell>
                                    <TableCell align="right"></TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
}
