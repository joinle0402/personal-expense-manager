import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { type AccountTypeStoreState, useAccountTypeStore } from '@/features/account-types/stores/useAccountTypeStore.ts';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue.ts';
import type { AccountTypeFilterParams } from '@/features/account-types/types/account-type.type.ts';
import { accountTypeKeys } from '@/features/account-types/hooks/account-type.keys.ts';
import { accountTypeApi } from '@/features/account-types/api/account-type.api.ts';

export function useAccountTypes() {
    const filters = useAccountTypeStore((state: AccountTypeStoreState) => state.filters);
    const debouncedSearch = useDebouncedValue(filters.search, 400);
    const params: AccountTypeFilterParams = {
        search: debouncedSearch?.trim(),
        active: filters.active === 'all' ? undefined : filters.active === 'active',
        page: filters.page + 1,
        limit: filters.limit,
    };
    return useQuery({
        queryKey: accountTypeKeys.list(params),
        queryFn: () => accountTypeApi.list(params),
        placeholderData: keepPreviousData,
    });
}
