import { useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryApi } from '@/features/categories/api/category.api.ts';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import type { CategoryListResponse } from '@/features/categories/types/category.type.ts';
import { handleApiError } from '@/shared/utils/api-error.ts';

interface ToggleCategoryActiveVariables {
    id: string;
    active: boolean;
}

export function useToggleCategoryActive() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, active }: ToggleCategoryActiveVariables) => categoryApi.update(id, { active }),
        onMutate: async ({ id, active }: ToggleCategoryActiveVariables) => {
            await queryClient.cancelQueries({ queryKey: categoryKeys.all });

            const previousList = await queryClient.getQueriesData<CategoryListResponse>({ queryKey: categoryKeys.all });

            queryClient.setQueriesData<CategoryListResponse>({ queryKey: categoryKeys.all }, (oldCache) => {
                if (!oldCache) return;
                return {
                    ...oldCache,
                    data: oldCache.data.map((item) => (item.id === id ? { ...item, active } : item)),
                };
            });

            return { previousList };
        },
        onError: (error, _variables, context) => {
            context?.previousList.forEach(([key, data]) => {
                queryClient.setQueryData(key, data);
            });
            handleApiError(error);
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}
