import { NavLink, Outlet, useLocation } from 'react-router';
import { AppBar, Box, Button, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';
import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { useMe } from '@/features/auth/hooks/useMe.ts';
import { useLogout } from '@/features/auth';

const DRAWER_WIDTH = 240;

const MENU_ITEMS = [
    { label: 'Tổng quan', path: '/dashboard', icon: <DashboardIcon /> },
    { label: 'Danh mục chi tiêu', path: '/categories', icon: <CategoryIcon /> },
    { label: 'Người dùng', path: '/users', icon: <PeopleIcon /> },
];

export function DashboardLayout() {
    const { pathname } = useLocation();
    const storeUser = useAuthStore((state: AuthState) => state.user);
    const { data: me } = useMe();
    const { mutate: logout, isPending } = useLogout();
    const user = me ?? storeUser;

    return (
        <Box sx={{ display: 'flex' }}>
            {/* Thanh trên cùng */}
            <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Admin
                    </Typography>
                    <Typography sx={{ mr: 2 }}>{user?.name}</Typography>
                    <Button color="inherit" onClick={() => logout()} loading={isPending}>
                        Đăng xuất
                    </Button>
                </Toolbar>
            </AppBar>

            {/* Menu bên trái */}
            <Drawer
                variant="permanent"
                sx={{
                    width: DRAWER_WIDTH,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
                }}
            >
                <Toolbar /> {/* chừa chỗ cho AppBar */}
                <List>
                    {MENU_ITEMS.map((item) => (
                        <ListItemButton key={item.path} component={NavLink} to={item.path} selected={pathname === item.path}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>

            {/* Nội dung các trang con */}
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <Toolbar /> {/* chừa chỗ cho AppBar */}
                <Outlet />
            </Box>
        </Box>
    );
}
