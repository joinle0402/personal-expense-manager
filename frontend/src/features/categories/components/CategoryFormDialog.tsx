import { type CategoryStoreState, useCategoryStore } from '@/features/categories/stores/useCategoryStore.ts';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { useForm } from 'react-hook-form';
import { type CategoryFormValues, categorySchema } from '@/features/categories/schemas/category.schema.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import InputField from '@/shared/components/form/InputField.tsx';
import { handleApiError } from '@/shared/utils/api-error.ts';
import { type SelectOption } from '@/shared/components/form/SelectField';
import SwitchField from '@/shared/components/form/SwitchField.tsx';
import ToggleGroupField from '@/shared/components/form/ToggleGroupField.tsx';
import { useCreateCategory } from '@/features/categories/hooks/useCreateCategory.ts';
import { useUpdateCategory } from '@/features/categories/hooks/useUpdateCategory.ts';
import { notify } from '@/features/notification';
import { useEffect } from 'react';

const TYPE_OPTIONS: readonly SelectOption[] = [
    { value: 'expense', label: 'Chi tiêu' },
    { value: 'income', label: 'Thu nhập' },
];

const toFormValues = (dialog?: CategoryStoreState['dialog']): CategoryFormValues => {
    if (!dialog || dialog.mode === 'create' || !dialog.target) return { name: '', type: 'expense', active: true };
    return { name: dialog.target.name, type: dialog.target.type, active: dialog.target.active };
};

export function CategoryFormDialog() {
    const dialog = useCategoryStore((state: CategoryStoreState) => state.dialog);
    const hideDialog = useCategoryStore((state: CategoryStoreState) => state.hideDialog);

    const mode = dialog?.mode;
    const target = dialog?.target;
    const isCreate = mode === 'create';
    const isEdit = mode === 'edit';
    const isView = mode === 'view';

    const { mutateAsync: create, isPending: isCreating } = useCreateCategory();
    const { mutateAsync: update, isPending: isUpdating } = useUpdateCategory();
    const isPending = isCreating || isUpdating;

    const { control, handleSubmit, setError, reset } = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema),
        defaultValues: toFormValues(dialog),
    });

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
            if (isEdit && target) {
                await update({ id: target.id, payload: formValues });
                notify.success(`Đã cập nhật danh mục "${formValues.name}"`);
            } else if (isCreate) {
                await create(formValues);
                notify.success(`Đã thêm mới danh mục "${formValues.name}"`);
            }
            hideDialog();
        } catch (error) {
            handleApiError(error, setError);
        }
    };

    if (!dialog) return null;

    return (
        <Dialog open onClose={hideDialog} maxWidth="xs" component="form" onSubmit={handleSubmit(onSubmit)} fullWidth>
            <DialogTitle>{isCreate ? 'Thêm mới danh mục' : isEdit ? 'Cập nhật danh mục' : 'Xem chi tiết danh mục'}</DialogTitle>
            <DialogContent sx={{ pt: 2, overflow: 'visible', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <InputField control={control} name="name" label="Tên danh mục" autoFocus={!isView} disabled={isView} fullWidth />
                <ToggleGroupField control={control} name="type" label="Loại thu chi" options={TYPE_OPTIONS} disabled={isView} fullWidth />{' '}
                <SwitchField control={control} name="active" label="Trạng thái hoạt động" disabled={isView} />
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} disabled={isPending}>
                    Huỷ
                </Button>

                <Button type="submit" variant="contained" loading={isPending}>
                    {isCreate ? 'Thêm mới' : 'Cập nhật'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
