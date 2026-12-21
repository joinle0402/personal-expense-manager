import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue.ts';

export function useCategorySearchPending() {
    const search = useCategoryStore((state: CategoryStoreState) => state.filters.search ?? '');
    const debouncedSearch = useDebouncedValue(search, 400);
    return search !== debouncedSearch;
}
