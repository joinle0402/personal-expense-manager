import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import { FormField } from '@/shared/components/form/FormField.tsx';
import { IconPicker } from '@/shared/components/icon-picker/IconPicker.tsx';
import type { LucideIconName } from '@/shared/icons/lucide-icons.ts';

export interface IconPickerFieldProps<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    label: string;
    disabled?: boolean;
}

export function IconPickerField<T extends FieldValues>({ control, name, label, disabled = false }: IconPickerFieldProps<T>) {
    const { field, fieldState } = useController({ control, name });
    return (
        <FormField label={label} error={fieldState.error?.message} disabled={disabled}>
            <IconPicker value={(field.value ?? null) as LucideIconName | null} onChange={(icon: LucideIconName) => field.onChange(icon)} disabled={disabled} />
        </FormField>
    );
}
