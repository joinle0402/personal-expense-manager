import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { useMe } from '@/features/auth/hooks/useMe.ts';
import { useLogout } from '@/features/auth';

export function DashboardPage() {
    const storeUser = useAuthStore((state: AuthState) => state.user);
    const { data: me } = useMe();
    const { mutate: logout, isPending } = useLogout();
    const user = me ?? storeUser;
    return (
        <Box>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Dashboard
                    </Typography>
                    <Button color="inherit" onClick={() => logout()} loading={isPending}>
                        Đăng xuất
                    </Button>
                </Toolbar>
            </AppBar>

            <Container sx={{ mt: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Xin chào, {user?.name}!
                </Typography>
                <Typography color="text.secondary">Email: {user?.email}</Typography>
            </Container>
        </Box>
    );
}
