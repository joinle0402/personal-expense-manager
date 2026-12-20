import { useQueryClient } from '@tanstack/react-query';
import { useDeleteCategory } from '@/features/categories/hooks/useDeleteCategory.ts';
import { notify } from '@/features/notification';
import { handleApiError } from '@/shared/utils/api-error.ts';
import { isAxiosError } from 'axios';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import { ConfirmDialog } from '@/shared/components/dialog/ConfirmDialog.tsx';
import { useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';

export function DeleteCategoryDialog() {
    const open = useCategoryStore((state) => state.isDeleteOpen);
    const category = useCategoryStore((state) => state.deleteTarget);
    const closeDelete = useCategoryStore((state) => state.closeDelete);

    const queryClient = useQueryClient();
    const { mutateAsync, isPending: isDeleting, reset: resetDeleteCategoryState } = useDeleteCategory();
    const handleClose = () => {
        resetDeleteCategoryState();
        closeDelete();
    };

    const handleConfirm = async () => {
        if (!category || isDeleting) return;
        try {
            await mutateAsync(category.id);
            notify.success(`Đã xóa danh mục "${category.name}"`);
            closeDelete();
        } catch (error) {
            if (isAxiosError(error) && error.response?.status === 404) {
                notify.info('Danh mục này đã được xóa trước đó');
                await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
                closeDelete();
                return;
            }
            handleApiError(error);
            closeDelete();
        }
    };

    return (
        <ConfirmDialog
            open={open}
            title="Xóa danh mục?"
            message={
                <>
                    Danh mục "<strong>{category?.name}</strong>" sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác.
                </>
            }
            confirmText="Xóa"
            confirmColor="error"
            loading={isDeleting}
            onClose={handleClose}
            onConfirm={handleConfirm}
        />
    );
}
