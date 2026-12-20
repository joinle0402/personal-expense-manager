import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import type { ReactNode } from 'react';

export interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: string | ReactNode;
    confirmText?: string;
    cancelText?: string;
    loading?: boolean;
    confirmColor: 'error' | 'primary';
    onConfirm: () => void;
    onClose: () => void;
}

export function ConfirmDialog({ open, title, message, confirmText = 'Xác nhận', confirmColor = 'primary', cancelText = 'Huỷ', loading = false, onConfirm, onClose }: ConfirmDialogProps) {
    const handleClose = () => {
        if (loading) return;
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText component="div">{message}</DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} disabled={loading}>
                    {cancelText}
                </Button>
                <Button color={confirmColor} variant="contained" onClick={onConfirm} loading={loading}>
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
