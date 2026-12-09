import { create } from 'zustand/react';
import { persist } from 'zustand/middleware';
import type { AuthResponse, UserResponse } from '@/features/auth/types/auth.type.ts';

interface AuthState {
    user?: UserResponse | null;
    token: string | null;
    login: (user: AuthResponse) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            login: ({ user, token }: AuthResponse) => set({ user, token }),
            logout: () => set({ user: null, token: null }),
        }),
        {
            name: 'auth-store',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
            }),
        },
    ),
);
