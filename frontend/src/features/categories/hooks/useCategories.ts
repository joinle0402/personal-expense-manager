import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import { toFilterParams } from '@/features/categories/utils/category.util.ts';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import type { CategoryFilterParams } from '@/features/categories/types/category.type.ts';
import { categoryApi } from '@/features/categories/api/category.api.ts';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue.ts';

const SEARCH_DEBOUNCE_MS = 400;

export function useCategories() {
    const filters = useCategoryStore((state: CategoryStoreState) => state.filters);
    const debouncedSearchValue = useDebouncedValue(filters.search || '', SEARCH_DEBOUNCE_MS);
    const debouncedSearch = filters.search ? debouncedSearchValue : '';
    const params: CategoryFilterParams = { ...toFilterParams({ ...filters, search: debouncedSearch }), page: filters.page + 1, limit: filters.limit };
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => categoryApi.list(params),
        placeholderData: keepPreviousData,
    });
}
