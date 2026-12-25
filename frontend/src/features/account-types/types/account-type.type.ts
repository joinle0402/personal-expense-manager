import type { PaginationResponse } from '@/shared/types/api.ts';
import type { AccountTypeFormValues } from '@/features/account-types/schemas/account-type.schema.ts.ts';

export interface AccountType {
    id: number;
    code: string;
    name: string;
    icon: string | null;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AccountTypeFilterParams {
    search?: string;
    active?: boolean;
    page: number;
    limit: number;
}

export interface AccountTypeFilters {
    active: 'all' | 'active' | 'inactive';
    page?: number;
    limit?: number;
    search?: string;
}

export type AccountTypeListResponse = PaginationResponse<AccountType>;
export type AccountTypeCreatePayload = AccountTypeFormValues;
export type AccountTypeUpdatePayload = Partial<AccountTypeFormValues>;
