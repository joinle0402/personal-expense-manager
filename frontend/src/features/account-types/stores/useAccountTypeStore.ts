import type { AccountType, AccountTypeFilters } from '@/features/account-types/types/account-type.type.ts';
import { createListFilterSlice, type ListFilterSlice } from '@/shared/stores/slices/listFilterSlice.ts';
import { createFormSlice, type FormSlice } from '@/shared/stores/slices/formSlice.ts';
import { create } from 'zustand';

export type AccountTypeFormMode = 'create' | 'edit' | 'view' | 'delete';

export type AccountTypeStoreState = ListFilterSlice<AccountTypeFilters> & FormSlice<AccountTypeFormMode, AccountType>;

const DEFAULT_ACCOUNT_TYPE_FILTERS: AccountTypeFilters = { search: '', active: 'all' };

export const useAccountTypeStore = create<AccountTypeStoreState>()((...args) => ({
    ...createListFilterSlice(DEFAULT_ACCOUNT_TYPE_FILTERS)(...args),
    ...createFormSlice<AccountTypeFormMode, AccountType>()(...args),
}));
