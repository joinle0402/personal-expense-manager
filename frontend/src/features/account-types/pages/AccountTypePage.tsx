import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { AccountTypeTable } from '@/features/account-types/components/AccountTypeTable.tsx';

export function AccountTypePage() {
    const handleButtonCreateClicked = () => {};

    return (
        <Stack spacing={2} sx={{ height: 'calc(100vh - 64px - 48px)', minHeight: 0 }}>
            <Stack direction="row" sx={{ alignItems: 'center' }}>
                <Typography variant="h5" sx={{ flexGrow: 1 }}>
                    Loại tài khoản
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={handleButtonCreateClicked}>
                    Thêm loại tài khoản
                </Button>
            </Stack>

            <Box sx={{ flex: 1, minHeight: 0, display: 'flex' }}>
                <AccountTypeTable />
            </Box>
        </Stack>
    );
}
