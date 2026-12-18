import type { CategoryFilterParams, CategoryFilters } from '@/features/categories/types/category.type.ts';

export const toFilterParams = (filters: CategoryFilters): Omit<CategoryFilterParams, 'page' | 'limit'> => ({
    search: filters?.search?.trim() || undefined,
    type: filters.type === 'all' ? undefined : filters.type,
    active: filters.active === 'all' ? undefined : filters.active === 'active',
});
