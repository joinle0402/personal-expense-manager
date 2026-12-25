import type { AccountType, AccountTypeCreatePayload, AccountTypeFilterParams, AccountTypeListResponse, AccountTypeUpdatePayload } from '@/features/account-types/types/account-type.type.ts';
import { http } from '@/lib/axios.ts';
import { joinpath } from '@/shared/utils/api-path.ts';

const rootPath = 'account-types';

export const accountTypeApi = {
    async list(params: AccountTypeFilterParams): Promise<AccountTypeListResponse> {
        return http.get(joinpath(rootPath), { params });
    },
    async create(payload: AccountTypeCreatePayload): Promise<AccountType> {
        return http.post(joinpath(rootPath), payload);
    },
    async update(id: string, payload: AccountTypeUpdatePayload): Promise<AccountType> {
        return http.patch(joinpath(rootPath, id), payload);
    },
    async delete(id: string): Promise<void> {
        await http.delete(joinpath(rootPath, id));
    },
};
