import { http } from '@/lib/axios.ts';
import type { Category, CategoryFilterParams, CategoryListResponse } from '@/features/categories/types/category.type.ts';
import { joinpath } from '@/shared/utils/api-path.ts';
import type { CategoryFormValues } from '@/features/categories/schemas/category.schema.ts';

const rootPath = 'categories';

export const categoryApi = {
    async list(params: CategoryFilterParams): Promise<CategoryListResponse> {
        return http.get<CategoryListResponse>(joinpath(rootPath), { params });
    },
    async create(payload: CategoryFormValues): Promise<Category> {
        return http.post<Category>(joinpath(rootPath), payload);
    },
    async update(id: string, payload: Partial<CategoryFormValues>): Promise<Category> {
        return http.patch<Category>(joinpath(rootPath, id), payload);
    },
    async delete(id: string): Promise<void> {
        await http.delete(joinpath(rootPath, id));
    },
};
