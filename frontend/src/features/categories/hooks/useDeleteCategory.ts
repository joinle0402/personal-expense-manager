import { useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryApi } from '@/features/categories/api/category.api.ts';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';

export function useDeleteCategory() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => categoryApi.delete(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}
