import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CategoryFormValues } from '@/features/categories/schemas/category.schema.ts';
import { categoryApi } from '@/features/categories/api/category.api.ts';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';

export function useUpdateCategory() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: Partial<CategoryFormValues> }) => categoryApi.update(id, payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}
