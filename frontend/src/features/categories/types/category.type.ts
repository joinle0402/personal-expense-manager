import type { PaginationResponse } from '@/shared/types/api.ts';
import type { CategoryColor } from '@/features/categories/constants/category-colors.ts';
import type { CategoryIconName } from '@/features/categories/constants/category-icons.ts';

export type CategoryType = 'expense' | 'income';

export interface Category {
    id: string;
    name: string;
    type: CategoryType;
    icon: CategoryIconName;
    color: CategoryColor;
    active: boolean;
}

export type CategoryTypeFilter = 'all' | CategoryType;
export type CategoryActiveFilter = 'all' | 'active' | 'inactive';

export interface CategoryFilters {
    search?: string;
    type?: CategoryTypeFilter;
    active: CategoryActiveFilter;
    page: number;
    limit: number;
}

export interface CategoryFilterParams {
    search?: string;
    type?: CategoryType;
    active?: boolean;
    page: number;
    limit: number;
}

export type CategoryListResponse = PaginationResponse<Category>;
