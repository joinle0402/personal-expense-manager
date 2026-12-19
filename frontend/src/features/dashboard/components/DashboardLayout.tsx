import { Outlet } from 'react-router';
import { Box } from '@mui/material';

import { Header } from '@/features/dashboard/components/Header.tsx';
import { Sidebar } from '@/features/dashboard/components/Sidebar.tsx';

export function DashboardLayout() {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <Sidebar />
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <Header />
                <Box component="main" sx={{ px: 3, py: 1 }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
