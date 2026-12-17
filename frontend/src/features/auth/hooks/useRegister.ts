import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api.ts';
import type { AuthResponse } from '@/features/auth/types/auth.type.ts';
import { useAuthStore } from '@/features/auth';
import type { AuthState } from '@/features/auth/stores/authStore.ts';
import { authKeys } from '@/features/auth/hooks/keys.ts';

export function useRegister() {
    const queryClient = useQueryClient();
    const login = useAuthStore((state: AuthState) => state.login);
    return useMutation({
        mutationFn: authApi.register,
        onSuccess: (response: AuthResponse) => {
            login(response);
            queryClient.setQueryData(authKeys.me, response.user);
        },
    });
}
