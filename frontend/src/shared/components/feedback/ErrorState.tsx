import Paper from '@mui/material/Paper';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { AlertTitle } from '@mui/material';

interface ErrorStateProps {
    title?: string;
    description?: string;
    onRetry?: () => void;
}

export function ErrorState({ title = 'Đã xảy ra lỗi', description = 'Kiểm tra kết nối và thử lại.', onRetry }: ErrorStateProps) {
    return (
        <Paper variant="outlined" sx={{ p: 2, flex: 1 }}>
            <Alert
                severity="error"
                action={
                    onRetry ? (
                        <Button color="inherit" size="small" onClick={onRetry}>
                            Thử lại
                        </Button>
                    ) : undefined
                }
            >
                <AlertTitle>{title}</AlertTitle>
                {description}
            </Alert>
        </Paper>
    );
}
