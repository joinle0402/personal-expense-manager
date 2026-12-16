import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { Navigate, Outlet, useLocation } from 'react-router';

export function GuestRoute() {
    const token = useAuthStore((state: AuthState) => state.token);
    const location = useLocation();
    if (token) {
        const from = location?.state?.from?.pathname ?? '/';
        return <Navigate to={from} replace />;
    }
    return <Outlet />;
}
