import type { AccountTypeFilterParams } from '@/features/account-types/types/account-type.type.ts';

export const accountTypeKeys = {
    all: ['account-types'] as const,
    list: (params: AccountTypeFilterParams) => [...accountTypeKeys.all, 'list', params] as const,
};
