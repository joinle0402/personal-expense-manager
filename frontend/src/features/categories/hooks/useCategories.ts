import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import { toFilterParams } from '@/features/categories/utils/category.util.ts';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import type { CategoryFilterParams } from '@/features/categories/types/category.type.ts';
import { categoryApi } from '@/features/categories/api/category.api.ts';

export function useCategories() {
    const filters = useCategoryStore((state: CategoryStoreState) => state.filters);
    const params: CategoryFilterParams = { ...toFilterParams(filters), page: filters.page + 1, limit: filters.limit };
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => categoryApi.list(params),
        placeholderData: keepPreviousData,
    });
}
