import { TextField, type TextFieldProps } from '@mui/material';
import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';
import { useId } from 'react';
import { FormField } from '@/shared/components/form/FormField.tsx';

export type InputFieldProps<T extends FieldValues> = Omit<TextFieldProps, 'name' | 'defaultValue' | 'label' | 'helperText'> & {
    name: Path<T>;
    control: Control<T>;
    label: string;
};

export default function InputField<T extends FieldValues>({ name, control, label, ...props }: InputFieldProps<T>) {
    const id = useId();
    const { field, fieldState } = useController({ name, control });
    return (
        <FormField label={label} htmlFor={id} error={fieldState.error?.message}>
            <TextField id={id} size={props.size || 'small'} {...props} {...field} inputRef={field.ref} error={!!fieldState.error} />
        </FormField>
    );
}
