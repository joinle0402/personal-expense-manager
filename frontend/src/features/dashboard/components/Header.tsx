import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import { type LayoutState, useLayoutStore } from '@/features/dashboard/stores/useLayoutStore.ts';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { useLogout, useMe } from '@/features/auth';
import { useState } from 'react';
import { getInitials, stringToColor } from '@/shared/utils/avatar.ts';
import Menu from '@mui/material/Menu';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';

export function Header() {
    const toggleSidebar = useLayoutStore((state: LayoutState) => state.toggleSidebar);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const { data: user } = useMe();
    const { mutate: logout } = useLogout();

    const handleLogout = () => {
        setAnchorEl(null);
        logout();
    };

    return (
        <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e5e7eb' }}>
            <Toolbar sx={{ gap: 1, py: 1 }}>
                <IconButton onClick={toggleSidebar}>
                    <MenuIcon />
                </IconButton>

                <Box sx={{ flex: 1 }} />

                <IconButton onClick={(event) => setAnchorEl(event.currentTarget)} sx={{ p: 0.5 }}>
                    <Avatar sx={{ bgcolor: stringToColor(user?.name), width: 40, height: 40 }}>{getInitials(user?.name)}</Avatar>
                </IconButton>

                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                    <Box sx={{ px: 2, py: 1 }}>
                        <Typography sx={{ fontWeight: 600 }}>{user?.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                            {user?.email}
                        </Typography>
                    </Box>
                    <Divider />
                    <MenuItem onClick={handleLogout}>
                        <ListItemIcon>
                            <LogoutIcon fontSize="small" />
                        </ListItemIcon>
                        Đăng xuất
                    </MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    );
}
