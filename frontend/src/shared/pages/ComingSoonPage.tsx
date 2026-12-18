import { useLocation, Link as RouterLink } from 'react-router';
import { Box, Typography, Button } from '@mui/material';

export default function ComingSoonPage() {
    const { pathname } = useLocation();

    return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }} gutterBottom>
                Trang đang phát triển
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Chức năng tại <code>{pathname}</code> chưa được hoàn thiện.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/dashboard">
                Quay về Dashboard
            </Button>
        </Box>
    );
}
