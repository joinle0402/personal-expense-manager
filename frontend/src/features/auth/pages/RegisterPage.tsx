import { Link as RouterLink } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type RegisterFormValues, registerSchema } from '@/features/auth/schemas/auth.schema.ts';
import Stack from '@mui/material/Stack';
import InputField from '@/shared/components/form/InputField.tsx';
import PasswordField from '@/shared/components/form/PasswordField.tsx';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { notify } from '@/features/notification';
import { handleApiError } from '@/shared/utils/api-error.ts';
import { useRegister } from '@/features/auth/hooks/useRegister.ts';

export function RegisterPage() {
    const { control, handleSubmit, setError, formState } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: { name: '', email: '', password: '', password_confirmation: '' },
    });
    const mutation = useRegister();
    const onSubmit = async (formValues: RegisterFormValues) => {
        try {
            await mutation.mutateAsync(formValues);
            notify.success('Đăng ký thành công!');
        } catch (error: unknown) {
            handleApiError(error, setError);
        }
    };

    const loading = mutation.isPending || formState.isSubmitting;

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'grey.100',
                backgroundImage: 'linear-gradient(135deg, #e3f2fd 0%, #f5f5f5 100%)',
                p: 2,
            }}
        >
            <Paper elevation={3} sx={{ width: '100%', maxWidth: 420, p: 4, borderRadius: 3 }}>
                <Typography variant="h5" component="h1" align="center" gutterBottom sx={{ fontWeight: 600 }}>
                    Đăng ký
                </Typography>

                <Stack component="form" spacing={2} noValidate onSubmit={handleSubmit(onSubmit)}>
                    <InputField control={control} name="name" label="Name" type="text" autoFocus fullWidth />
                    <InputField control={control} name="email" label="Email" type="email" autoComplete="email" fullWidth />
                    <PasswordField control={control} name="password" label="Mật khẩu" autoComplete="new-password" fullWidth />
                    <PasswordField control={control} name="password_confirmation" label="Xác nhận mật khẩu" autoComplete="new-password" fullWidth />
                    <Button type="submit" variant="contained" size="medium" loading={loading} fullWidth sx={{ textTransform: 'none', fontWeight: 600 }}>
                        {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                    </Button>
                </Stack>

                <Typography variant="body2" align="center" sx={{ mt: 1 }}>
                    Đã có tài khoản?{' '}
                    <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 600 }}>
                        Đăng nhập
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}
