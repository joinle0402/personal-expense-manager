import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { authApi } from '@/features/auth/api/auth.api.ts';

export function useLogout() {
    const queryClient = useQueryClient();
    const logout = useAuthStore((state: AuthState) => state.logout);
    return useMutation({
        mutationFn: authApi.logout,
        onSettled: () => {
            logout();
            queryClient.clear();
        },
    });
}
