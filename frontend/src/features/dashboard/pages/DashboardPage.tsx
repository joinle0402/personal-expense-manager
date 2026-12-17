import { Box, Card, CardContent, Typography } from '@mui/material';
import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { useMe } from '@/features/auth/hooks/useMe.ts';

// Dữ liệu mẫu, sau này thay bằng API
const STATS = [
    { label: 'Người dùng', value: 1280 },
    { label: 'Đơn hàng', value: 342 },
    { label: 'Doanh thu', value: '45.000.000đ' },
];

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

            <Box
                sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                }}
            >
                {STATS.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent>
                            <Typography color="text.secondary">{stat.label}</Typography>
                            <Typography variant="h4">{stat.value}</Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </>
    );
}
