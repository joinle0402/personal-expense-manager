import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CategoryFormValues } from '@/features/categories/schemas/category.schema.ts';
import { categoryApi } from '@/features/categories/api/category.api.ts';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';

export function useCreateCategory() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: CategoryFormValues) => categoryApi.create(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}
