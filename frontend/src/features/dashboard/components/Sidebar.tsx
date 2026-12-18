import { MENU_ITEMS } from '@/features/dashboard/constants/menu';
import { type LayoutState, useLayoutStore } from '@/features/dashboard/stores/useLayoutStore.ts';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import { Link, useLocation } from 'react-router';

export function Sidebar() {
    const { pathname } = useLocation();
    const sidebarOpen = useLayoutStore((state: LayoutState) => state.sidebarOpen);
    console.log(pathname);

    return (
        <Box
            sx={{
                width: sidebarOpen ? 240 : 73,
                flexShrink: 0,
                bgcolor: '#fff',
                borderRight: '1px solid #e5e7eb',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                p: 1,
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: sidebarOpen ? 'flex-start' : 'center', alignItems: 'center', gap: sidebarOpen ? 2 : 0, px: 1 }}>
                <Box
                    sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 1.5, // bo góc
                        bgcolor: 'primary.main', // màu xanh
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                    }}
                >
                    <SavingsRoundedIcon sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                    {sidebarOpen && 'Sổ Chi Tiêu'}
                </Typography>
            </Box>

            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.key} to={item.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <ListItemButton selected={pathname === item.path} sx={{ borderRadius: 2 }}>
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    <Icon />
                                </ListItemIcon>
                                {sidebarOpen && <ListItemText primary={item.label} />}
                            </ListItemButton>
                        </Link>
                    );
                })}
            </List>

            <Box sx={{ mt: 'auto' }}>
                <ListItemButton sx={{ borderRadius: 2 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        <SettingsOutlinedIcon />
                    </ListItemIcon>
                    {sidebarOpen && <ListItemText primary="Cài đặt" />}
                </ListItemButton>
            </Box>
        </Box>
    );
}
