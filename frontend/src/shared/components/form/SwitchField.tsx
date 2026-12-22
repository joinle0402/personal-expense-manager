import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import Switch from '@mui/material/Switch';
import { useId } from 'react';
import { FormField } from '@/shared/components/form/FormField.tsx';

export interface SwitchFieldProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    disabled?: boolean;
}

export default function SwitchField<T extends FieldValues>({ control, name, label, disabled }: SwitchFieldProps<T>) {
    const id = useId();
    const { field, fieldState } = useController({ control, name });
    return (
        <FormField label={label} htmlFor={id} error={fieldState.error?.message}>
            <Switch id={id} name={field.name} checked={!!field.value} onChange={(_, checked) => field.onChange(checked)} onBlur={field.onBlur} disabled={disabled} sx={{ ml: -1 }} />
        </FormField>
    );
}
