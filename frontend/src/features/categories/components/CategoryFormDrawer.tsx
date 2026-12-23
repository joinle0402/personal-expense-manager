import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import Drawer from '@mui/material/Drawer';
import { useCreateCategory } from '@/features/categories/hooks/useCreateCategory.ts';
import { useUpdateCategory } from '@/features/categories/hooks/useUpdateCategory.ts';
import CategoryForm from '@/features/categories/components/CategoryForm.tsx';

export function CategoryFormDrawer() {
    const isOpenForm = useCategoryStore((state: CategoryStoreState) => state.isOpenForm);
    const formTarget = useCategoryStore((state: CategoryStoreState) => state.formTarget);
    const hideForm = useCategoryStore((state: CategoryStoreState) => state.hideForm);
    const { mutateAsync: onCreate, isPending: isCreating } = useCreateCategory();
    const { mutateAsync: onUpdate, isPending: isUpdating } = useUpdateCategory();
    const isPending = isCreating || isUpdating;

    console.log(isOpenForm, formTarget);

    const handleDrawerClose = () => {
        if (isPending) return;
        hideForm();
    };

    return (
        <Drawer anchor="right" open={isOpenForm} onClose={handleDrawerClose} slotProps={{ paper: { sx: { width: { xs: '100%', sm: 420 } } } }}>
            {formTarget && (
                <CategoryForm
                    key={`${formTarget.mode}-${formTarget.target?.id ?? 'new'}`}
                    mode={formTarget.mode}
                    target={formTarget.target || null}
                    isPending={isPending}
                    onCreate={onCreate}
                    onUpdate={onUpdate}
                    onClose={handleDrawerClose}
                />
            )}
        </Drawer>
    );
}
