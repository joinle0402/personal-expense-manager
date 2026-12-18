// pages/NotFoundPage.jsx
import { Link as RouterLink } from 'react-router';
import { Box, Typography, Button } from '@mui/material';

export default function NotFoundPage() {
    return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h2" sx={{ fontWeight: 'bold' }} gutterBottom>
                404
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Không tìm thấy trang bạn yêu cầu.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/dashboard">
                Quay về Dashboard
            </Button>
        </Box>
    );
}
