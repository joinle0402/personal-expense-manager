import { Typography } from '@mui/material';
import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { useMe } from '@/features/auth/hooks/useMe.ts';

export function DashboardPage() {
    const storeUser = useAuthStore((state: AuthState) => state.user);
    const { data: me } = useMe();
    const user = me ?? storeUser;

    return (
        <>
            <Typography variant="h5" gutterBottom>
                Xin chào, {user?.name}!
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Email: {user?.email}
            </Typography>
        </>
    );
}
