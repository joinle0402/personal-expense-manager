import { type AuthState, useAuthStore } from '@/features/auth/stores/authStore.ts';
import { useQuery } from '@tanstack/react-query';
import { authKeys } from '@/features/auth/hooks/keys.ts';
import { authApi } from '@/features/auth/api/auth.api.ts';

export function useMe() {
    const token = useAuthStore((state: AuthState) => state.token);
    const hasToken = !!token;
    return useQuery({
        enabled: hasToken,
        queryKey: authKeys.me,
        staleTime: Infinity,
        queryFn: async () => {
            const user = await authApi.me();
            useAuthStore.getState().setUser(user);
            return user;
        },
    });
}
