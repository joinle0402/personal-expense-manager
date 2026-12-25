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
import type { Theme } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';

export function Sidebar() {
    const { pathname } = useLocation();
    const sidebarOpen = useLayoutStore((state: LayoutState) => state.sidebarOpen);

    return (
        <Box
            sx={{
                width: sidebarOpen ? 240 : 73,
                transition: (theme: Theme) => theme.transitions.create('width', { duration: theme.transitions.duration.shorter }),
                overflowX: 'hidden',
                flexShrink: 0,
                bgcolor: 'background.paper',
                borderRight: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                px: 1.5,
                py: 1.5,
                mb: 3,
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: sidebarOpen ? 'flex-start' : 'center', alignItems: 'center', gap: sidebarOpen ? 2 : 0, px: 1, mb: 2.5 }}>
                <Box
                    sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 2,
                        bgcolor: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'primary.contrastText',
                        flexShrink: 0,
                    }}
                >
                    <SavingsRoundedIcon sx={{ fontSize: 22 }} />
                </Box>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                    {sidebarOpen && 'Sổ Chi Tiêu'}
                </Typography>
            </Box>

            <Divider sx={{ mx: 1, mb: 2 }} />

            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const selected = pathname === item.path;
                    return (
                        <Tooltip key={item.key} title={sidebarOpen ? '' : item.label} placement="right">
                            <Link to={item.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <ListItemButton
                                    selected={selected}
                                    sx={{ borderRadius: 2, '&.Mui-selected': { bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.dark' } } }}
                                >
                                    <ListItemIcon sx={{ minWidth: 40, color: selected ? 'primary.contrastText' : undefined }}>
                                        <Icon />
                                    </ListItemIcon>
                                    {sidebarOpen && <ListItemText primary={item.label} />}
                                </ListItemButton>
                            </Link>
                        </Tooltip>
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
