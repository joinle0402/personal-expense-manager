import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { Navigate, Outlet, useLocation } from 'react-router';

export function ProtectedRoute() {
    const token = useAuthStore((state: AuthState) => state.token);
    const location = useLocation();
    if (!token) return <Navigate to="/login" replace state={{ location }} />;
    return <Outlet />;
}
