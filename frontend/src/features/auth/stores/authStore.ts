import { create } from 'zustand/react';
import { persist } from 'zustand/middleware';
import type { AuthResponse, User } from '@/features/auth/types/auth.type.ts';

export interface AuthState {
    user?: User | null;
    token: string | null;
    login: (user: AuthResponse) => void;
    setUser: (user: User) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            login: ({ user, token }: AuthResponse) => set({ user, token }),
            logout: () => set({ user: null, token: null }),
            setUser: (user: User) => set({ user }),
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
