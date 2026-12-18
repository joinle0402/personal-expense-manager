import type { CategoryFilterParams } from '@/features/categories/types/category.type.ts';

export const categoryKeys = {
    all: ['categories'] as const,
    list: (params: CategoryFilterParams) => [...categoryKeys.all, 'list', params] as const,
};
