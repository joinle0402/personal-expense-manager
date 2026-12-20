import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import Typography from '@mui/material/Typography';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description?: string;
    action: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <Box sx={{ py: 6, px: 2, textAlign: 'center', color: 'text.secondary' }}>
            {icon && <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>{icon}</Box>}
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
                {title}
            </Typography>
            {description && (
                <Typography variant="body2" sx={{ mb: action ? 2 : 0 }}>
                    {description}
                </Typography>
            )}
            {action}
        </Box>
    );
}
