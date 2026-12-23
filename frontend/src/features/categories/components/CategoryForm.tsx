import type { CategoryFormMode } from '@/features/categories/stores/useCategoryStore.ts';
import type { Category } from '@/features/categories/types/category.type.ts';
import { type CategoryFormValues, categorySchema } from '@/features/categories/schemas/category.schema.ts';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { SelectOption } from '@/shared/components/form/SelectField.tsx';
import { DEFAULT_CATEGORY_COLOR } from '@/features/categories/constants/category-colors.ts';
import { DEFAULT_CATEGORY_ICON, resolveCategoryIcon } from '@/features/categories/constants/category-icons.ts';
import { notify } from '@/features/notification';
import { categoryKeys } from '@/features/categories/hooks/category.key.ts';
import { isAxiosError } from 'axios';
import { handleApiError } from '@/shared/utils/api-error.ts';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import InputField from '@/shared/components/form/InputField.tsx';
import ToggleGroupField from '@/shared/components/form/ToggleGroupField.tsx';
import { CategoryColorField } from '@/features/categories/components/CategoryColorField.tsx';
import { CategoryIconField } from '@/features/categories/components/CategoryIconField.tsx';
import SwitchField from '@/shared/components/form/SwitchField.tsx';

const TYPE_OPTIONS: readonly SelectOption[] = [
    { value: 'expense', label: 'Chi tiêu' },
    { value: 'income', label: 'Thu nhập' },
];

const FORM_TITLE: Record<CategoryFormMode, string> = {
    create: 'Thêm mới danh mục',
    edit: 'Cập nhật danh mục',
    view: 'Xem chi tiết danh mục',
};

const toFormValues = (mode: CategoryFormMode, target: Category | null): CategoryFormValues => {
    if (mode === 'create' || !target) return { name: '', type: 'expense', color: DEFAULT_CATEGORY_COLOR, icon: DEFAULT_CATEGORY_ICON, active: true };
    return { name: target.name, type: target.type, color: target.color, icon: resolveCategoryIcon(target.icon), active: target.active };
};

interface CategoryFormProps {
    mode: CategoryFormMode;
    target: Category | null;
    isPending: boolean;
    onCreate: (formValues: CategoryFormValues) => Promise<unknown>;
    onUpdate: (variables: { id: string; payload: Partial<CategoryFormValues> }) => Promise<unknown>;
    onClose: () => void;
}

export default function CategoryForm({ mode, target, isPending, onCreate, onUpdate, onClose }: CategoryFormProps) {
    const queryClient = useQueryClient();

    const { control, handleSubmit, setError, formState } = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema),
        defaultValues: toFormValues(mode, target),
    });
    const { isDirty } = formState;
    const isCreate = mode === 'create';
    const isEdit = mode === 'edit';
    const isView = mode === 'view';
    const isDisabled = isPending || isView;

    const onSubmit = async (formValues: CategoryFormValues) => {
        try {
            if (isEdit && target && isDirty) {
                await onUpdate({ id: target.id, payload: formValues });
                notify.success(`Đã cập nhật danh mục "${formValues.name}"`);
            } else {
                await onCreate(formValues);
                notify.success(`Đã thêm mới danh mục "${formValues.name}"`);
            }
            onClose();
        } catch (error: unknown) {
            if (isEdit && isAxiosError(error) && error.response?.status === 404) {
                notify.info('Danh mục này không còn tồn tại, danh sách sẽ được làm mới');
                await queryClient.invalidateQueries({ queryKey: categoryKeys.all });
                onClose();
                return;
            }
            handleApiError(error, setError);
        }
    };

    return (
        <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" sx={{ alignItems: 'center', px: 3, py: 2 }}>
                <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
                    {FORM_TITLE[mode]}
                </Typography>
                <IconButton aria-label="Đóng" onClick={onClose} disabled={isPending}>
                    <CloseIcon />
                </IconButton>
            </Stack>

            <Divider />

            <Stack spacing={2.5} sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 3, py: 2.5 }}>
                <InputField control={control} name="name" label="Tên danh mục" autoFocus={!isView} disabled={isDisabled} fullWidth />
                <ToggleGroupField control={control} name="type" label="Loại thu chi" options={TYPE_OPTIONS} disabled={isDisabled} fullWidth />
                <CategoryColorField control={control} disabled={isDisabled} />
                <CategoryIconField control={control} disabled={isDisabled} />
                <SwitchField control={control} name="active" label="Trạng thái hoạt động" disabled={isDisabled} />
            </Stack>

            <Divider />

            <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'flex-end', px: 3, py: 2 }}>
                <Button onClick={onClose} disabled={isPending}>
                    {isView ? 'Đóng' : 'Huỷ'}
                </Button>
                {!isView && (
                    <Button type="submit" variant="contained" loading={isPending}>
                        {isCreate ? 'Thêm mới' : 'Cập nhật'}
                    </Button>
                )}
            </Stack>
        </Box>
    );
}
