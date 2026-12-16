import { joinpath } from '@/shared/utils/api-path.ts';
import { http } from '@/lib/axios.ts';
import type { AuthResponse, User } from '@/features/auth/types/auth.type.ts';
import type { LoginFormValues, RegisterFormValues } from '@/features/auth/schemas/auth.schema.ts';
import type { MessageResponse } from '@/shared/types/api.ts';

const rootPath = 'auth';

export const authApi = {
    async login(request: LoginFormValues): Promise<AuthResponse> {
        return http.post<AuthResponse>(joinpath(rootPath, 'login'), request);
    },
    async register(request: RegisterFormValues): Promise<AuthResponse> {
        return http.post<AuthResponse>(joinpath(rootPath, 'register'), request);
    },
    async logout(): Promise<MessageResponse> {
        return http.post<MessageResponse>(joinpath(rootPath, 'logout'));
    },
    async me(): Promise<User> {
        return http.get<User>(joinpath(rootPath, 'me'));
    },
};
