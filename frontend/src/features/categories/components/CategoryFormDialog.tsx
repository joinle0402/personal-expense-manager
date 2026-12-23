import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { useForm } from 'react-hook-form';
import { type CategoryFormValues, categorySchema } from '@/features/categories/schemas/category.schema.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { handleApiError } from '@/shared/utils/api-error.ts';
import InputField from '@/shared/components/form/InputField.tsx';
import { type SelectOption } from '@/shared/components/form/SelectField';
import SwitchField from '@/shared/components/form/SwitchField.tsx';
import ToggleGroupField from '@/shared/components/form/ToggleGroupField.tsx';
import { useCreateCategory } from '@/features/categories/hooks/useCreateCategory.ts';
import { useUpdateCategory } from '@/features/categories/hooks/useUpdateCategory.ts';
import { notify } from '@/features/notification';
import { useEffect } from 'react';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { isAxiosError } from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import { CategoryColorField } from '@/features/categories/components/CategoryColorField.tsx';
import { DEFAULT_CATEGORY_COLOR } from '@/features/categories/constants/category-colors.ts';
import { CategoryIconField } from '@/features/categories/components/CategoryIconField.tsx';
import { DEFAULT_CATEGORY_ICON, resolveCategoryIcon } from '@/features/categories/constants/category-icons.ts';

const TYPE_OPTIONS: readonly SelectOption[] = [
    { value: 'expense', label: 'Chi tiêu' },
    { value: 'income', label: 'Thu nhập' },
];

const toFormValues = (dialog?: CategoryStoreState['dialog']): CategoryFormValues => {
    if (!dialog || dialog.mode === 'create' || !dialog.target) return { name: '', type: 'expense', color: DEFAULT_CATEGORY_COLOR, icon: DEFAULT_CATEGORY_ICON, active: true };
    return { name: dialog.target.name, type: dialog.target.type, color: dialog.target.color, icon: resolveCategoryIcon(dialog.target.icon), active: dialog.target.active };
};

export function CategoryFormDialog() {
    const queryClient = useQueryClient();
    const dialog = useCategoryStore((state: CategoryStoreState) => state.dialog);
    const hideDialog = useCategoryStore((state: CategoryStoreState) => state.hideDialog);
    const { mutateAsync: create, isPending: isCreating } = useCreateCategory();
    const { mutateAsync: update, isPending: isUpdating } = useUpdateCategory();

    const mode = dialog?.mode;
    const target = dialog?.target;
    const isCreate = mode === 'create';
    const isEdit = mode === 'edit';
    const isView = mode === 'view';
    const isPending = isCreating || isUpdating;
    const isDisabled = isView || isPending;

    const { control, handleSubmit, setError, reset, formState } = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema),
        defaultValues: toFormValues(dialog),
    });
    const { isDirty } = formState;

    useEffect(() => {
        if (!dialog) return;
        reset(toFormValues(dialog));
    }, [dialog, reset]);

    const handleClose = () => {
        if (isPending) return;
        hideDialog();
    };

    const onSubmit = async (formValues: CategoryFormValues) => {
        try {
            if (isEdit && target && isDirty) {
                await update({ id: target.id, payload: formValues });
                notify.success(`Đã cập nhật danh mục "${formValues.name}"`);
            } else if (isCreate) {
                await create(formValues);
                notify.success(`Đã thêm mới danh mục "${formValues.name}"`);
            }
            hideDialog();
        } catch (error) {
            if (isEdit && isAxiosError(error) && error.response?.status === 404) {
                notify.info('Danh mục này không còn tồn tại, danh sách sẽ được làm mới');
                await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
                hideDialog();
                return;
            }

            handleApiError(error, setError);
        }
    };

    if (!dialog) return null;

    return (
        <Dialog open onClose={handleClose} maxWidth="xs" fullWidth>
            <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                <DialogTitle>{isCreate ? 'Thêm mới danh mục' : isEdit ? 'Cập nhật danh mục' : 'Xem chi tiết danh mục'}</DialogTitle>
                <DialogContent sx={{ pt: 2, overflow: 'visible', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <InputField control={control} name="name" label="Tên danh mục" autoFocus={!isView} disabled={isDisabled} fullWidth />
                    <ToggleGroupField control={control} name="type" label="Loại thu chi" options={TYPE_OPTIONS} disabled={isDisabled} fullWidth />{' '}
                    <CategoryColorField control={control} disabled={isDisabled} />
                    <CategoryIconField control={control} disabled={isDisabled} />
                    <SwitchField control={control} name="active" label="Trạng thái hoạt động" disabled={isDisabled} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} disabled={isPending}>
                        {isView ? 'Đóng' : 'Huỷ'}
                    </Button>

                    {!isView && (
                        <Button type="submit" variant="contained" loading={isPending}>
                            {isCreate ? 'Thêm mới' : 'Cập nhật'}
                        </Button>
                    )}
                </DialogActions>
            </Box>
        </Dialog>
    );
}
